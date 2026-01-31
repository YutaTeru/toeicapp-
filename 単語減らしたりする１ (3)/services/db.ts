
import { GrammarPage, MistakeLog } from '../types';

const DB_NAME = 'vocab_master_db';
const STORE_NAME_PAGES = 'grammar_pages';
const STORE_NAME_MISTAKES = 'mistake_logs';
const DB_VERSION = 2; // Bump version for schema change

// Open the database
export const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      
      // Store 1: Grammar Notebook
      if (!db.objectStoreNames.contains(STORE_NAME_PAGES)) {
        db.createObjectStore(STORE_NAME_PAGES, { keyPath: 'id' });
      }

      // Store 2: Mistake Logs (New)
      if (!db.objectStoreNames.contains(STORE_NAME_MISTAKES)) {
        const mistakeStore = db.createObjectStore(STORE_NAME_MISTAKES, { keyPath: 'id' });
        mistakeStore.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
  });
};

// --- Grammar Pages Operations ---

export const getAllPages = async (): Promise<GrammarPage[]> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME_PAGES, 'readonly');
    const store = transaction.objectStore(STORE_NAME_PAGES);
    const request = store.getAll();

    request.onsuccess = () => {
        const results = request.result || [];
        resolve(results);
    };
    request.onerror = () => reject(request.error);
  });
};

export const savePage = async (page: GrammarPage): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME_PAGES, 'readwrite');
    const store = transaction.objectStore(STORE_NAME_PAGES);
    const request = store.put(page);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const deletePage = async (id: string): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME_PAGES, 'readwrite');
    const store = transaction.objectStore(STORE_NAME_PAGES);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

// --- Mistake Logs Operations ---

export const getAllMistakes = async (): Promise<MistakeLog[]> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME_MISTAKES, 'readonly');
    const store = transaction.objectStore(STORE_NAME_MISTAKES);
    const index = store.index('createdAt');
    // Get all (could be optimized with cursor for large datasets)
    // Retrieving in reverse chronological order usually requires cursor logic,
    // but for simplicity we'll reverse in JS.
    const request = index.getAll(); 

    request.onsuccess = () => {
        const results = request.result || [];
        resolve(results.reverse()); // Newest first
    };
    request.onerror = () => reject(request.error);
  });
};

export const saveMistake = async (log: MistakeLog): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME_MISTAKES, 'readwrite');
    const store = transaction.objectStore(STORE_NAME_MISTAKES);
    const request = store.put(log);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const deleteMistake = async (id: string): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME_MISTAKES, 'readwrite');
    const store = transaction.objectStore(STORE_NAME_MISTAKES);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};
