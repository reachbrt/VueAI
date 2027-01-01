// Database integration and storage solutions for @aivue/chatbot
import { App } from 'vue';
import { Message } from '@aivue/chatbot';

// Storage providers will be implemented in future versions
// export * from './providers/supabase';
// export * from './providers/firebase';
// export * from './providers/mongodb';
// export * from './providers/postgresql';
// export * from './providers/localStorage';

// Storage interfaces
export interface StorageProvider {
  // Conversation management
  saveConversation(conversation: Conversation): Promise<string>;
  getConversation(id: string): Promise<Conversation | null>;
  listConversations(userId: string, options?: ListOptions): Promise<Conversation[]>;
  deleteConversation(id: string): Promise<void>;
  updateConversation(id: string, updates: Partial<Conversation>): Promise<void>;

  // Message management
  saveMessage(conversationId: string, message: Message): Promise<string>;
  getMessages(conversationId: string, options?: MessageOptions): Promise<Message[]>;
  deleteMessage(messageId: string): Promise<void>;
  updateMessage(messageId: string, updates: Partial<Message>): Promise<void>;

  // Search and analytics
  searchConversations(userId: string, query: string): Promise<Conversation[]>;
  getConversationStats(userId: string): Promise<ConversationStats>;
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  threadId?: string;
  tags: string[];
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  messageCount: number;
  isArchived: boolean;
  isShared: boolean;
  sharedWith?: string[];
}

export interface ListOptions {
  limit?: number;
  offset?: number;
  sortBy?: 'createdAt' | 'updatedAt' | 'title';
  sortOrder?: 'asc' | 'desc';
  includeArchived?: boolean;
  tags?: string[];
}

export interface MessageOptions {
  limit?: number;
  offset?: number;
  fromDate?: Date;
  toDate?: Date;
}

export interface ConversationStats {
  totalConversations: number;
  totalMessages: number;
  averageMessagesPerConversation: number;
  mostUsedTags: Array<{ tag: string; count: number }>;
  conversationsByDate: Array<{ date: string; count: number }>;
}

// Storage configuration
export interface StorageConfig {
  provider: 'supabase' | 'firebase' | 'mongodb' | 'postgresql' | 'localStorage';
  connectionString?: string;
  apiKey?: string;
  projectId?: string;
  options?: Record<string, any>;
}

// Storage manager class
export class StorageManager {
  private provider: StorageProvider;

  constructor(config: StorageConfig) {
    this.provider = this.createProvider(config);
  }

  private createProvider(config: StorageConfig): StorageProvider {
    if (config.provider === 'localStorage') {
      return new LocalStorageProvider(config);
    }
    // Other providers remain available for a later implementation
    throw new Error(`Storage providers are not yet implemented. Provider requested: ${config.provider}`);

    // switch (config.provider) {
    //   case 'supabase':
    //     const { SupabaseProvider } = require('./providers/supabase');
    //     return new SupabaseProvider(config);
    //   case 'firebase':
    //     const { FirebaseProvider } = require('./providers/firebase');
    //     return new FirebaseProvider(config);
    //   case 'mongodb':
    //     const { MongoDBProvider } = require('./providers/mongodb');
    //     return new MongoDBProvider(config);
    //   case 'postgresql':
    //     const { PostgreSQLProvider } = require('./providers/postgresql');
    //     return new PostgreSQLProvider(config);
    //   case 'localStorage':
    //     const { LocalStorageProvider } = require('./providers/localStorage');
    //     return new LocalStorageProvider(config);
    //   default:
    //     throw new Error(`Unsupported storage provider: ${config.provider}`);
    // }
  }

  // Delegate all methods to the provider
  async saveConversation(conversation: Conversation): Promise<string> {
    return this.provider.saveConversation(conversation);
  }

  async getConversation(id: string): Promise<Conversation | null> {
    return this.provider.getConversation(id);
  }

  async listConversations(userId: string, options?: ListOptions): Promise<Conversation[]> {
    return this.provider.listConversations(userId, options);
  }

  async deleteConversation(id: string): Promise<void> {
    return this.provider.deleteConversation(id);
  }

  async updateConversation(id: string, updates: Partial<Conversation>): Promise<void> {
    return this.provider.updateConversation(id, updates);
  }

  async saveMessage(conversationId: string, message: Message): Promise<string> {
    return this.provider.saveMessage(conversationId, message);
  }

  async getMessages(conversationId: string, options?: MessageOptions): Promise<Message[]> {
    return this.provider.getMessages(conversationId, options);
  }

  async deleteMessage(messageId: string): Promise<void> {
    return this.provider.deleteMessage(messageId);
  }

  async updateMessage(messageId: string, updates: Partial<Message>): Promise<void> {
    return this.provider.updateMessage(messageId, updates);
  }

  async searchConversations(userId: string, query: string): Promise<Conversation[]> {
    return this.provider.searchConversations(userId, query);
  }

  async getConversationStats(userId: string): Promise<ConversationStats> {
    return this.provider.getConversationStats(userId);
  }
}

// Vue plugin
export const ChatbotStoragePlugin = {
  install(app: App, config: StorageConfig) {
    const storageManager = new StorageManager(config);
    app.provide('chatbotStorage', storageManager);
    app.config.globalProperties.$chatbotStorage = storageManager;
  }
};

// Composable for using storage in components
export function useChatbotStorage(): StorageManager {
  const { inject } = require('vue');
  const storage = inject('chatbotStorage');
  if (!storage) {
    throw new Error('ChatbotStoragePlugin must be installed before using useChatbotStorage');
  }
  return storage;
}

interface StoredConversation extends Omit<Conversation, 'createdAt' | 'updatedAt'> {
  createdAt: string;
  updatedAt: string;
}

interface StoredMessage extends Omit<Message, 'timestamp'> {
  timestamp?: string;
}

export class LocalStorageProvider implements StorageProvider {
  private prefix: string;

  constructor(config: StorageConfig) {
    this.prefix = String(config.options?.prefix || 'aivue-chatbot-storage');
  }

  private read<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(`${this.prefix}:${key}`);
      return raw ? JSON.parse(raw) as T : fallback;
    } catch {
      return fallback;
    }
  }

  private write(key: string, value: unknown): void {
    localStorage.setItem(`${this.prefix}:${key}`, JSON.stringify(value));
  }

  private conversations(): StoredConversation[] {
    return this.read('conversations', []);
  }

  private messages(): Record<string, StoredMessage[]> {
    return this.read('messages', {});
  }

  private reviveConversation(item: StoredConversation): Conversation {
    return { ...item, createdAt: new Date(item.createdAt), updatedAt: new Date(item.updatedAt) };
  }

  private reviveMessage(item: StoredMessage): Message {
    return { ...item, timestamp: item.timestamp ? new Date(item.timestamp) : undefined };
  }

  async saveConversation(conversation: Conversation): Promise<string> {
    const id = conversation.id || `conv-${Date.now()}`;
    const stored = this.conversations().filter((item) => item.id !== id);
    stored.push({
      ...conversation,
      id,
      createdAt: conversation.createdAt.toISOString(),
      updatedAt: conversation.updatedAt.toISOString()
    });
    this.write('conversations', stored);
    return id;
  }

  async getConversation(id: string): Promise<Conversation | null> {
    const found = this.conversations().find((item) => item.id === id);
    return found ? this.reviveConversation(found) : null;
  }

  async listConversations(userId: string, options?: ListOptions): Promise<Conversation[]> {
    let items = this.conversations().filter((item) => item.userId === userId);
    if (!options?.includeArchived) items = items.filter((item) => !item.isArchived);
    if (options?.tags?.length) items = items.filter((item) => options.tags!.some((tag) => item.tags.includes(tag)));
    const sortBy = options?.sortBy || 'updatedAt';
    const direction = options?.sortOrder === 'asc' ? 1 : -1;
    items.sort((a, b) => String(a[sortBy]).localeCompare(String(b[sortBy])) * direction);
    const offset = options?.offset || 0;
    const limit = options?.limit ?? items.length;
    return items.slice(offset, offset + limit).map((item) => this.reviveConversation(item));
  }

  async deleteConversation(id: string): Promise<void> {
    this.write('conversations', this.conversations().filter((item) => item.id !== id));
    const messages = this.messages();
    delete messages[id];
    this.write('messages', messages);
  }

  async updateConversation(id: string, updates: Partial<Conversation>): Promise<void> {
    const current = await this.getConversation(id);
    if (!current) return;
    await this.saveConversation({ ...current, ...updates, id, updatedAt: new Date() });
  }

  async saveMessage(conversationId: string, message: Message): Promise<string> {
    const id = message.id || `msg-${Date.now()}`;
    const all = this.messages();
    const list = (all[conversationId] || []).filter((item) => item.id !== id);
    list.push({ ...message, id, timestamp: (message.timestamp || new Date()).toISOString() });
    all[conversationId] = list;
    this.write('messages', all);
    const conversation = await this.getConversation(conversationId);
    if (conversation) {
      await this.updateConversation(conversationId, { messageCount: list.length });
    }
    return id;
  }

  async getMessages(conversationId: string, options?: MessageOptions): Promise<Message[]> {
    let items = (this.messages()[conversationId] || []).map((item) => this.reviveMessage(item));
    if (options?.fromDate) items = items.filter((item) => !item.timestamp || item.timestamp >= options.fromDate!);
    if (options?.toDate) items = items.filter((item) => !item.timestamp || item.timestamp <= options.toDate!);
    const offset = options?.offset || 0;
    const limit = options?.limit ?? items.length;
    return items.slice(offset, offset + limit);
  }

  async deleteMessage(messageId: string): Promise<void> {
    const all = this.messages();
    for (const conversationId of Object.keys(all)) {
      all[conversationId] = all[conversationId].filter((item) => item.id !== messageId);
    }
    this.write('messages', all);
  }

  async updateMessage(messageId: string, updates: Partial<Message>): Promise<void> {
    const all = this.messages();
    for (const conversationId of Object.keys(all)) {
      all[conversationId] = all[conversationId].map((item) => {
        if (item.id !== messageId) return item;
        return {
          ...item,
          ...updates,
          timestamp: updates.timestamp ? updates.timestamp.toISOString() : item.timestamp
        };
      });
    }
    this.write('messages', all);
  }

  async searchConversations(userId: string, query: string): Promise<Conversation[]> {
    const needle = query.trim().toLowerCase();
    const conversations = await this.listConversations(userId, { includeArchived: true });
    if (!needle) return conversations;
    const matches: Conversation[] = [];
    for (const conversation of conversations) {
      const messages = await this.getMessages(conversation.id);
      const haystack = `${conversation.title} ${messages.map((message) => message.content).join(' ')}`.toLowerCase();
      if (haystack.includes(needle)) matches.push(conversation);
    }
    return matches;
  }

  async getConversationStats(userId: string): Promise<ConversationStats> {
    const conversations = await this.listConversations(userId, { includeArchived: true });
    let totalMessages = 0;
    const tagCounts = new Map<string, number>();
    const byDate = new Map<string, number>();
    for (const conversation of conversations) {
      const messages = await this.getMessages(conversation.id);
      totalMessages += messages.length;
      for (const tag of conversation.tags) tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      const date = conversation.createdAt.toISOString().slice(0, 10);
      byDate.set(date, (byDate.get(date) || 0) + 1);
    }
    return {
      totalConversations: conversations.length,
      totalMessages,
      averageMessagesPerConversation: conversations.length ? totalMessages / conversations.length : 0,
      mostUsedTags: [...tagCounts.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count),
      conversationsByDate: [...byDate.entries()].map(([date, count]) => ({ date, count }))
    };
  }
}

// Export default
export default {
  StorageManager,
  ChatbotStoragePlugin,
  useChatbotStorage,
  LocalStorageProvider
};
