// RAG (Retrieval-Augmented Generation) utilities
// Provides document processing, chunking, and retrieval functionality

export interface DocumentChunk {
  id: string;
  documentId: string;
  documentName: string;
  content: string;
  index: number;
  metadata?: Record<string, any>;
}

export interface RAGDocument {
  id: string;
  name: string;
  type: 'pdf' | 'url' | 'text';
  url?: string;
  content: string;
  chunks: DocumentChunk[];
  createdAt: Date;
  metadata?: Record<string, any>;
}

export interface RetrievalResult {
  chunks: DocumentChunk[];
  scores: number[];
  context: string;
}

export interface ChunkingOptions {
  chunkSize?: number; // Number of words per chunk
  overlap?: number; // Number of overlapping words between chunks
  preserveParagraphs?: boolean; // Try to keep paragraphs intact
}

/**
 * Split text into chunks for RAG processing
 */
export function chunkText(
  text: string,
  documentId: string,
  documentName: string,
  options: ChunkingOptions = {}
): DocumentChunk[] {
  const {
    chunkSize = 500,
    overlap = 50,
    preserveParagraphs = true
  } = options;

  const chunks: DocumentChunk[] = [];
  
  // Clean and normalize text
  const cleanText = text.replace(/\s+/g, ' ').trim();
  
  if (preserveParagraphs) {
    // Split by paragraphs first
    const paragraphs = cleanText.split(/\n\n+/);
    let currentChunk = '';
    let chunkIndex = 0;
    
    for (const paragraph of paragraphs) {
      const words = paragraph.split(' ');
      
      if (currentChunk.split(' ').length + words.length > chunkSize) {
        // Save current chunk
        if (currentChunk.trim()) {
          chunks.push({
            id: `${documentId}-chunk-${chunkIndex}`,
            documentId,
            documentName,
            content: currentChunk.trim(),
            index: chunkIndex
          });
          chunkIndex++;
        }
        
        // Start new chunk with overlap
        const overlapWords = currentChunk.split(' ').slice(-overlap);
        currentChunk = overlapWords.join(' ') + ' ' + paragraph;
      } else {
        currentChunk += (currentChunk ? ' ' : '') + paragraph;
      }
    }
    
    // Add final chunk
    if (currentChunk.trim()) {
      chunks.push({
        id: `${documentId}-chunk-${chunkIndex}`,
        documentId,
        documentName,
        content: currentChunk.trim(),
        index: chunkIndex
      });
    }
  } else {
    // Simple word-based chunking
    const words = cleanText.split(' ');
    
    for (let i = 0; i < words.length; i += chunkSize - overlap) {
      const chunkWords = words.slice(i, i + chunkSize);
      const chunkIndex = Math.floor(i / (chunkSize - overlap));
      
      chunks.push({
        id: `${documentId}-chunk-${chunkIndex}`,
        documentId,
        documentName,
        content: chunkWords.join(' '),
        index: chunkIndex
      });
    }
  }
  
  return chunks;
}

/**
 * Calculate TF-IDF score for keyword-based retrieval
 */
function calculateTFIDF(query: string, chunk: string, allChunks: DocumentChunk[]): number {
  const queryWords = query.toLowerCase().split(/\s+/);
  const chunkWords = chunk.toLowerCase().split(/\s+/);
  const chunkWordSet = new Set(chunkWords);
  
  let score = 0;
  
  for (const word of queryWords) {
    if (word.length < 3) continue; // Skip very short words
    
    // Term Frequency (TF)
    const tf = chunkWords.filter(w => w === word).length / chunkWords.length;
    
    // Inverse Document Frequency (IDF)
    const docsWithTerm = allChunks.filter(c => 
      c.content.toLowerCase().includes(word)
    ).length;
    const idf = Math.log(allChunks.length / (docsWithTerm + 1));
    
    // TF-IDF score
    score += tf * idf;
    
    // Bonus for exact word match
    if (chunkWordSet.has(word)) {
      score += 0.5;
    }
  }
  
  return score;
}

/**
 * Retrieve relevant chunks based on query
 */
export function retrieveRelevantChunks(
  query: string,
  documents: RAGDocument[],
  topK: number = 3
): RetrievalResult {
  // Collect all chunks
  const allChunks: DocumentChunk[] = [];
  documents.forEach(doc => {
    allChunks.push(...doc.chunks);
  });
  
  if (allChunks.length === 0) {
    return { chunks: [], scores: [], context: '' };
  }

  // Score each chunk
  const scoredChunks = allChunks.map(chunk => ({
    chunk,
    score: calculateTFIDF(query, chunk.content, allChunks)
  }));

  // Sort by score and take top K
  const topChunks = scoredChunks
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  // Build context string
  const context = topChunks
    .map(({ chunk }) => `[From ${chunk.documentName}]:\n${chunk.content}`)
    .join('\n\n');

  return {
    chunks: topChunks.map(c => c.chunk),
    scores: topChunks.map(c => c.score),
    context
  };
}

/**
 * Build RAG context for AI prompt
 */
export function buildRAGContext(retrievalResult: RetrievalResult): string {
  if (retrievalResult.chunks.length === 0) {
    return '';
  }

  return `Context from knowledge base:\n\n${retrievalResult.context}\n\nIMPORTANT: You must ONLY answer questions based on the context provided above. If the context does not contain information to answer the question, respond with: "I can only answer from the context of knowledge base data."`;
}

/**
 * Fetch content from URL
 */
export async function fetchUrlContent(url: string): Promise<string> {
  try {
    console.log(`🔗 Fetching URL: ${url}`);

    // Try direct fetch first (works for CORS-enabled sites)
    let html: string;
    let fetchError: Error | null = null;

    try {
      console.log('📡 Attempting direct fetch...');
      const response = await fetch(url, {
        mode: 'cors',
        headers: {
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      html = await response.text();
      console.log(`✅ Direct fetch successful! Content length: ${html.length} characters`);
    } catch (directFetchError) {
      fetchError = directFetchError as Error;
      console.log(`⚠️ Direct fetch failed: ${fetchError.message}`);

      // If direct fetch fails (likely CORS), try using a CORS proxy
      try {
        console.log('🔄 Trying CORS proxy...');
        // Use allorigins.win as a CORS proxy - it's free and reliable
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
        const proxyResponse = await fetch(proxyUrl);

        if (!proxyResponse.ok) {
          throw new Error(`Proxy fetch failed with status: ${proxyResponse.status}`);
        }

        html = await proxyResponse.text();
        console.log(`✅ Proxy fetch successful! Content length: ${html.length} characters`);
      } catch (proxyError) {
        console.error(`❌ Proxy fetch also failed: ${(proxyError as Error).message}`);
        // If both methods fail, throw a comprehensive error
        throw new Error(
          `Failed to fetch URL. Direct fetch error: ${fetchError.message}. ` +
          `Proxy fetch error: ${(proxyError as Error).message}. ` +
          `This may be due to CORS restrictions or network issues.`
        );
      }
    }

    // Convert HTML to text
    console.log('📝 Converting HTML to text...');
    const text = htmlToText(html);

    if (!text || text.trim().length === 0) {
      throw new Error('No text content could be extracted from the URL');
    }

    console.log(`✅ Text extracted successfully! Length: ${text.length} characters, Words: ~${text.split(/\s+/).length}`);
    return text;
  } catch (error) {
    console.error('❌ fetchUrlContent failed:', error);
    throw new Error(`Failed to fetch URL content: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Convert HTML to plain text
 */
function htmlToText(html: string): string {
  const title = decodeHtml(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  const description = decodeHtml(
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1]
    || html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)?.[1]
    || ''
  );

  // Remove script and style tags with their content
  let text = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  text = text.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '');

  // Remove comments
  text = text.replace(/<!--[\s\S]*?-->/g, '');

  // Remove head tag and its content
  text = text.replace(/<head\b[^<]*(?:(?!<\/head>)<[^<]*)*<\/head>/gi, '');

  // Convert common block elements to newlines
  text = text.replace(/<\/?(div|p|br|h[1-6]|li|tr|section|article|header|footer|nav|aside)[^>]*>/gi, '\n');

  // Remove all other HTML tags
  text = text.replace(/<[^>]+>/g, ' ');

  // Decode common HTML entities
  const entities: Record<string, string> = {
    '&nbsp;': ' ',
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&cent;': '¢',
    '&pound;': '£',
    '&yen;': '¥',
    '&euro;': '€',
    '&copy;': '©',
    '&reg;': '®',
    '&trade;': '™',
    '&mdash;': '—',
    '&ndash;': '–',
    '&hellip;': '…',
    '&bull;': '•'
  };

  for (const [entity, char] of Object.entries(entities)) {
    text = text.replace(new RegExp(entity, 'g'), char);
  }

  // Decode numeric entities
  text = text.replace(/&#(\d+);/g, (match, dec) => String.fromCharCode(dec));
  text = text.replace(/&#x([0-9a-f]+);/gi, (match, hex) => String.fromCharCode(parseInt(hex, 16)));

  // Clean up whitespace
  text = text.replace(/\n\s*\n\s*\n/g, '\n\n'); // Multiple newlines to double newline
  text = text.replace(/[ \t]+/g, ' '); // Multiple spaces to single space
  text = text.replace(/^\s+|\s+$/gm, ''); // Trim lines
  text = text.trim();

  const head = [title, description].filter(Boolean).join('\n');
  if (head && text && !text.includes(title) && title) {
    return `${head}\n\n${text}`.trim();
  }
  if (head && !text) {
    return head;
  }
  return text || head;
}

function decodeHtml(value: string): string {
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract text from text file
 */
export async function extractTextFromFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target?.result as string;
      resolve(text);
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsText(file);
  });
}

/**
 * Generate unique document ID
 */
export function generateDocumentId(): string {
  return `doc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Estimate token count (rough approximation)
 */
export function estimateTokenCount(text: string): number {
  // Rough estimate: 1 token ≈ 4 characters
  return Math.ceil(text.length / 4);
}

/**
 * Validate document size
 */
export function validateDocumentSize(text: string, maxTokens: number = 100000): boolean {
  const tokens = estimateTokenCount(text);
  return tokens <= maxTokens;
}

