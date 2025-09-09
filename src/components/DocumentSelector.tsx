"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

interface Document {
  id: string;
  name: string;
  type: string;
  category: string;
  jurisdiction: string;
  status: 'processing' | 'ready' | 'error';
}

interface DocumentSelectorProps {
  selectedDocuments: string[];
  onSelectionChange: (documentIds: string[]) => void;
  jurisdiction?: string;
  maxSelection?: number;
}

// Documents now come from API

export default function DocumentSelector({ 
  selectedDocuments, 
  onSelectionChange, 
  jurisdiction,
  maxSelection = 5 
}: DocumentSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const { data: documentsResponse } = useQuery({
    queryKey: ['documents-selector', jurisdiction],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append('status', 'ready'); // Only show ready documents
      if (jurisdiction) {
        params.append('jurisdiction', jurisdiction);
      }

      const response = await fetch(`/api/documents?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch documents');
      }
      return response.json();
    },
  });

  const allDocuments = documentsResponse?.documents || [];
  
  // Filter documents for selector (ready status + jurisdiction match or General)
  const documents = allDocuments.filter((doc: Document) => 
    doc.status === 'ready' && 
    (!jurisdiction || doc.jurisdiction === jurisdiction || doc.jurisdiction === 'General')
  );

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedDocs = documents.filter(doc => selectedDocuments.includes(doc.id));

  const handleToggleDocument = (documentId: string) => {
    if (selectedDocuments.includes(documentId)) {
      onSelectionChange(selectedDocuments.filter(id => id !== documentId));
    } else if (selectedDocuments.length < maxSelection) {
      onSelectionChange([...selectedDocuments, documentId]);
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return (
          <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
        );
      case 'docx':
        return (
          <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4 text-[color:var(--muted)]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
        );
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
        Document Context
      </label>
      
      {/* Selected Documents Display */}
      {selectedDocs.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {selectedDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center gap-2 px-3 py-1 bg-[color:var(--accent)]/10 text-[color:var(--accent)] rounded-full text-sm"
            >
              {getFileIcon(doc.type)}
              <span className="truncate max-w-[150px]">{doc.name}</span>
              <button
                onClick={() => handleToggleDocument(doc.id)}
                className="hover:text-red-500 transition-colors"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Document Selector Button */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full input p-3 rounded-lg text-sm text-left flex items-center justify-between"
        >
          <span className="text-[color:var(--muted)] opacity-60">
            {selectedDocuments.length === 0 
              ? 'Select documents for context...' 
              : `${selectedDocuments.length} document${selectedDocuments.length > 1 ? 's' : ''} selected`
            }
          </span>
          <svg 
            className={`w-4 h-4 text-[color:var(--muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 glass rounded-lg border border-[color:var(--glass-border)] shadow-lg z-50 max-h-80 overflow-hidden">
            {/* Search */}
            <div className="p-3 border-b border-[color:var(--glass-border)]">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input pl-10 pr-4 py-2 w-full text-sm"
                />
              </div>
            </div>

            {/* Document List */}
            <div className="max-h-60 overflow-y-auto">
              {filteredDocuments.length === 0 ? (
                <div className="p-4 text-center text-sm text-[color:var(--muted)]">
                  {searchTerm ? 'No documents match your search' : 'No documents available'}
                </div>
              ) : (
                <div className="p-2">
                  {filteredDocuments.map((doc) => {
                    const isSelected = selectedDocuments.includes(doc.id);
                    const isDisabled = !isSelected && selectedDocuments.length >= maxSelection;
                    
                    return (
                      <button
                        key={doc.id}
                        onClick={() => !isDisabled && handleToggleDocument(doc.id)}
                        disabled={isDisabled}
                        className={`w-full p-2 rounded-lg text-left hover:bg-[color:var(--glass-border)]/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                          isSelected ? 'bg-[color:var(--accent)]/10 border border-[color:var(--accent)]/20' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3 flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => {}} // Handled by button click
                                className="w-4 h-4 text-[color:var(--accent)] rounded border-[color:var(--glass-border)] focus:ring-[color:var(--accent)] focus:ring-2"
                              />
                              {getFileIcon(doc.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm truncate">
                                {doc.name}
                              </div>
                              <div className="text-xs text-[color:var(--muted)] flex items-center space-x-2">
                                <span>{doc.category}</span>
                                <span>•</span>
                                <span>{doc.jurisdiction}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {selectedDocuments.length > 0 && (
              <div className="p-3 border-t border-[color:var(--glass-border)] bg-[color:var(--glass-border)]/20">
                <div className="flex items-center justify-between text-xs text-[color:var(--muted)]">
                  <span>{selectedDocuments.length}/{maxSelection} documents selected</span>
                  <button
                    onClick={() => {
                      onSelectionChange([]);
                      setIsOpen(false);
                    }}
                    className="text-[color:var(--accent)] hover:underline"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Click outside to close */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
