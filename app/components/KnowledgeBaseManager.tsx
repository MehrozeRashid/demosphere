'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getKnowledgeBase, KnowledgeDocument } from '../lib/knowledgeBase';

interface KnowledgeBaseManagerProps {
  onUpdate?: () => void;
}

export default function KnowledgeBaseManager({ onUpdate }: KnowledgeBaseManagerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const knowledgeBase = getKnowledgeBase();

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = () => {
    const docs = knowledgeBase.getAllDocuments();
    setDocuments(docs);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      for (const file of Array.from(files)) {
        await knowledgeBase.uploadFile(file);
      }
      loadDocuments();
      onUpdate?.();
      console.log('✅ Files uploaded successfully');
    } catch (error: any) {
      console.error('❌ Upload error:', error);
      setUploadError(error.message || 'Failed to upload file');
    } finally {
      setIsUploading(false);
      // Reset input
      event.target.value = '';
    }
  };

  const handleRemoveDocument = (id: string) => {
    knowledgeBase.removeDocument(id);
    loadDocuments();
    onUpdate?.();
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to remove all documents?')) {
      knowledgeBase.clearAll();
      loadDocuments();
      onUpdate?.();
    }
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full glass p-4 rounded-xl flex items-center justify-between hover:bg-white/20 cursor-pointer transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center">
            <span className="text-xl">📚</span>
          </div>
          <div className="text-left">
            <div className="font-semibold">Knowledge Base</div>
            <div className="text-xs text-white/60">
              {documents.length} document{documents.length !== 1 ? 's' : ''} loaded
            </div>
          </div>
        </div>
        <span className="text-white/60">
          {isOpen ? '▲' : '▼'}
        </span>
      </button>

      {/* Management Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 glass-solid rounded-xl p-4 z-50 max-h-96 overflow-y-auto custom-scrollbar shadow-2xl"
          >
            {/* Upload Section */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Upload Documents</label>
              <input
                type="file"
                accept=".txt,.pdf,.json,.md"
                multiple
                onChange={handleFileUpload}
                disabled={isUploading}
                className="w-full text-sm text-white/70 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-500 file:text-white hover:file:bg-purple-600 file:cursor-pointer cursor-pointer"
              />
              <p className="text-xs text-white/50 mt-2">
                Supported: .txt, .pdf, .json, .md
              </p>
              {isUploading && (
                <p className="text-xs text-blue-400 mt-2">Uploading...</p>
              )}
              {uploadError && (
                <p className="text-xs text-red-400 mt-2">{uploadError}</p>
              )}
            </div>

            {/* Documents List */}
            {documents.length > 0 ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">Loaded Documents</label>
                  <button
                    onClick={handleClearAll}
                    className="text-xs text-red-400 hover:text-red-300 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{doc.name}</div>
                      <div className="text-xs text-white/50">
                        {doc.type.toUpperCase()} • {new Date(doc.uploadedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveDocument(doc.id)}
                      className="ml-2 text-red-400 hover:text-red-300 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-white/50 text-sm">
                No documents uploaded yet
              </div>
            )}

            {/* Info */}
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-xs text-white/50">
                Upload reference documents to train the AI. The AI will learn from these documents and use its intelligence to answer questions naturally and comprehensively.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
