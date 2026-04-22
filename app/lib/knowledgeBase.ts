// Knowledge Base Management System
// Handles document uploads and knowledge retrieval

export interface KnowledgeDocument {
  id: string;
  name: string;
  content: string;
  uploadedAt: Date;
  type: 'text' | 'pdf' | 'json' | 'docx';
}

class KnowledgeBaseManager {
  private documents: KnowledgeDocument[] = [];
  private storageKey = 'ai_knowledge_base';

  constructor() {
    this.loadFromStorage();
  }

  // Load knowledge base from localStorage
  private loadFromStorage(): void {
    if (typeof window === 'undefined') return;
    
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        this.documents = parsed.map((doc: any) => ({
          ...doc,
          uploadedAt: new Date(doc.uploadedAt)
        }));
        console.log('📚 Loaded', this.documents.length, 'documents from storage');
      }
    } catch (error) {
      console.error('Error loading knowledge base:', error);
    }
  }

  // Save knowledge base to localStorage
  private saveToStorage(): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.documents));
      console.log('💾 Saved knowledge base to storage');
    } catch (error) {
      console.error('Error saving knowledge base:', error);
    }
  }

  // Add a document to the knowledge base
  addDocument(name: string, content: string, type: 'text' | 'pdf' | 'json' | 'docx' = 'text'): string {
    const doc: KnowledgeDocument = {
      id: Date.now().toString(),
      name,
      content,
      uploadedAt: new Date(),
      type
    };

    this.documents.push(doc);
    this.saveToStorage();
    console.log('✅ Added document:', name);
    return doc.id;
  }

  // Remove a document
  removeDocument(id: string): boolean {
    const index = this.documents.findIndex(doc => doc.id === id);
    if (index !== -1) {
      const doc = this.documents[index];
      this.documents.splice(index, 1);
      this.saveToStorage();
      console.log('🗑️ Removed document:', doc.name);
      return true;
    }
    return false;
  }

  // Get all documents
  getAllDocuments(): KnowledgeDocument[] {
    return [...this.documents];
  }

  // Get combined knowledge base content
  getKnowledgeBaseContent(): string {
    if (this.documents.length === 0) {
      return '';
    }

    return this.documents
      .map(doc => `=== ${doc.name} ===\n${doc.content}`)
      .join('\n\n');
  }

  // Get optimized knowledge base (truncated if too large)
  getOptimizedKnowledgeBase(maxLength: number = 8000): string {
    const fullContent = this.getKnowledgeBaseContent();
    
    if (fullContent.length <= maxLength) {
      return fullContent;
    }

    console.log(`⚠️ Knowledge base too large (${fullContent.length} chars), truncating to ${maxLength}`);
    
    // Truncate but try to keep complete documents
    let optimized = '';
    for (const doc of this.documents) {
      const docContent = `=== ${doc.name} ===\n${doc.content}\n\n`;
      if (optimized.length + docContent.length <= maxLength) {
        optimized += docContent;
      } else {
        // Add partial content if space available
        const remaining = maxLength - optimized.length;
        if (remaining > 200) {
          optimized += `=== ${doc.name} (truncated) ===\n${doc.content.substring(0, remaining - 100)}...\n\n`;
        }
        break;
      }
    }

    return optimized;
  }

  // Clear all documents
  clearAll(): void {
    this.documents = [];
    this.saveToStorage();
    console.log('🗑️ Cleared all documents');
  }

  // Get document count
  getDocumentCount(): number {
    return this.documents.length;
  }

  // Parse text file
  async parseTextFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        resolve(content);
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }

  // Parse PDF file (basic text extraction)
  async parsePDFFile(file: File): Promise<string> {
    // For PDF parsing, we'll use a simple approach
    // In production, you'd want to use a library like pdf.js
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer;
          // Simple text extraction - in production use pdf.js
          const text = new TextDecoder().decode(arrayBuffer);
          // Extract readable text (this is very basic)
          const cleanText = text.replace(/[^\x20-\x7E\n]/g, ' ').trim();
          resolve(cleanText);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  }

  // Parse DOCX file
  async parseDOCXFile(file: File): Promise<string> {
    return new Promise(async (resolve, reject) => {
      try {
        const arrayBuffer = await file.arrayBuffer();
        // Dynamic import to avoid SSR issues
        const mammoth = await import('mammoth');
        const result = await mammoth.extractRawText({ arrayBuffer });
        resolve(result.value);
      } catch (error) {
        console.error('Error parsing DOCX:', error);
        reject(new Error('Failed to parse DOCX file. Please ensure it\'s a valid Word document.'));
      }
    });
  }

  // Upload and process file
  async uploadFile(file: File): Promise<string> {
    console.log('📤 Uploading file:', file.name, 'Type:', file.type);

    let content = '';
    let type: 'text' | 'pdf' | 'json' | 'docx' = 'text';

    if (file.type === 'application/pdf') {
      content = await this.parsePDFFile(file);
      type = 'pdf';
    } else if (file.type === 'application/json') {
      content = await this.parseTextFile(file);
      type = 'json';
    } else if (
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.name.endsWith('.docx')
    ) {
      content = await this.parseDOCXFile(file);
      type = 'docx';
    } else {
      // Text files
      content = await this.parseTextFile(file);
      type = 'text';
    }

    if (!content || content.trim().length === 0) {
      throw new Error('File is empty or could not be parsed');
    }

    return this.addDocument(file.name, content, type);
  }
}

// Singleton instance
let knowledgeBaseInstance: KnowledgeBaseManager | null = null;

export function getKnowledgeBase(): KnowledgeBaseManager {
  if (!knowledgeBaseInstance) {
    knowledgeBaseInstance = new KnowledgeBaseManager();
  }
  return knowledgeBaseInstance;
}
