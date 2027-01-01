const ALLORIGINS = 'https://api.allorigins.win/raw?url=';
const JINA = 'https://r.jina.ai/';

export function assertHttpUrl(url: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error('Enter a full http or https URL');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only http and https URLs can be scraped');
  }
  return parsed;
}

function looksLikePage(text: string): boolean {
  return /<!doctype html|<html|<body|<title|<main|<article/i.test(text) || text.trim().length > 80;
}

async function fetchWithTimeout(url: string, init: RequestInit = {}, ms = 6000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function readResponse(response: Response, fallbackUrl: string): Promise<{ html: string; status: number; finalUrl: string }> {
  const html = await response.text();
  if (!response.ok || !looksLikePage(html)) {
    throw new Error(`HTTP ${response.status}`);
  }
  return { html, status: response.status, finalUrl: response.url || fallbackUrl };
}

export async function fetchPage(url: string, proxyUrl?: string): Promise<{ html: string; status: number; finalUrl: string }> {
  const target = assertHttpUrl(url).toString();
  const errors: string[] = [];

  try {
    const response = await fetchWithTimeout(target, {
      headers: { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }
    });
    return await readResponse(response, target);
  } catch (error) {
    errors.push(error instanceof Error ? error.message : 'Direct fetch failed');
  }

  const proxies = proxyUrl
    ? [proxyUrl]
    : [ALLORIGINS];

  for (const proxy of proxies) {
    try {
      const href = proxy.includes('{url}') ? proxy.replace('{url}', encodeURIComponent(target)) : `${proxy}${encodeURIComponent(target)}`;
      const response = await fetchWithTimeout(href);
      const page = await readResponse(response, target);
      return { ...page, finalUrl: target };
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'Proxy fetch failed');
    }
  }

  if (!proxyUrl) {
    try {
      const response = await fetchWithTimeout(`${JINA}${target}`, {
        headers: { Accept: 'text/html', 'X-Return-Format': 'html' }
      }, 12000);
      const page = await readResponse(response, target);
      return { ...page, finalUrl: target };
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'Reader fetch failed');
    }
  }

  throw new Error(`Could not read ${target}. ${errors[errors.length - 1] || 'Fetch failed'}`);
}
