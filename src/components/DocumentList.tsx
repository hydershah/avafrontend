"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  category: string;
  jurisdiction: string;
  uploadedAt: Date | string;
  status: 'processing' | 'ready' | 'error';
  url?: string;
  metadata?: {
    pages?: number;
    language?: string;
    keywords?: string[];
  };
}

interface DocumentListProps {
  onDocumentSelect?: (document: Document) => void;
  selectedDocuments?: string[];
  showActions?: boolean;
}

// Documents now come from API

export default function DocumentList({ onDocumentSelect, selectedDocuments = [], showActions = true }: DocumentListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterJurisdiction, setFilterJurisdiction] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'size'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Real API call to fetch documents
  const { data: documentsResponse, isLoading, error } = useQuery({
    queryKey: ['documents', searchTerm, filterCategory, filterJurisdiction, filterStatus],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (filterCategory) params.append('category', filterCategory);
      if (filterJurisdiction) params.append('jurisdiction', filterJurisdiction);
      if (filterStatus) params.append('status', filterStatus);

      const response = await fetch(`/api/documents?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch documents');
      }
      return response.json();
    },
    staleTime: 30 * 1000, // 30 seconds
  });

  const documents = documentsResponse?.documents || [];

  const filteredAndSortedDocuments = useMemo(() => {
    let filtered = documents.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           doc.metadata?.keywords?.some(keyword => 
                             keyword.toLowerCase().includes(searchTerm.toLowerCase())
                           );
      const matchesCategory = !filterCategory || doc.category === filterCategory;
      const matchesJurisdiction = !filterJurisdiction || doc.jurisdiction === filterJurisdiction;
      const matchesStatus = !filterStatus || doc.status === filterStatus;

      return matchesSearch && matchesCategory && matchesJurisdiction && matchesStatus;
    });

    // Sort documents
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'date':
          const dateA = typeof a.uploadedAt === 'string' ? new Date(a.uploadedAt) : a.uploadedAt;
          const dateB = typeof b.uploadedAt === 'string' ? new Date(b.uploadedAt) : b.uploadedAt;
          comparison = dateA.getTime() - dateB.getTime();
          break;
        case 'size':
          comparison = a.size - b.size;
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [documents, searchTerm, filterCategory, filterJurisdiction, filterStatus, sortBy, sortOrder]);

  const categories = [...new Set(documents.map(doc => doc.category))];
  const jurisdictions = [...new Set(documents.map(doc => doc.jurisdiction))];

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: Document['status']) => {
    switch (status) {
      case 'ready': return 'text-green-500';
      case 'processing': return 'text-yellow-500';
      case 'error': return 'text-red-500';
      default: return 'text-[color:var(--muted)]';
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return (
          <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
        );
      case 'docx':
        return (
          <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
        );
      default:
        return (
          <svg className="w-8 h-8 text-[color:var(--muted)]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 border-2 border-[color:var(--accent)] border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-[color:var(--muted)]">Loading documents...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-3">
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="font-medium text-[color:var(--foreground)] mb-1">Error loading documents</h3>
        <p className="text-sm text-[color:var(--muted)]">Please try again later</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="glass rounded-xl p-4 border border-[color:var(--glass-border)]">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search documents, keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 pr-4 py-2 w-full text-sm"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-3">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="input px-3 py-2 text-sm min-w-[120px]"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={filterJurisdiction}
              onChange={(e) => setFilterJurisdiction(e.target.value)}
              className="input px-3 py-2 text-sm min-w-[120px]"
            >
              <option value="">All Jurisdictions</option>
              {jurisdictions.map(jurisdiction => (
                <option key={jurisdiction} value={jurisdiction}>{jurisdiction}</option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input px-3 py-2 text-sm min-w-[100px]"
            >
              <option value="">All Status</option>
              <option value="ready">Ready</option>
              <option value="processing">Processing</option>
              <option value="error">Error</option>
            </select>
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-2">
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field as 'name' | 'date' | 'size');
                setSortOrder(order as 'asc' | 'desc');
              }}
              className="input px-3 py-2 text-sm min-w-[120px]"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="name-asc">Name A-Z</option>
              <option value="name-desc">Name Z-A</option>
              <option value="size-desc">Largest First</option>
              <option value="size-asc">Smallest First</option>
            </select>

            <div className="flex rounded-lg border border-[color:var(--glass-border)] overflow-hidden">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 text-sm ${viewMode === 'list' ? 'bg-[color:var(--accent)] text-white' : 'hover:bg-[color:var(--glass-border)]'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 text-sm ${viewMode === 'grid' ? 'bg-[color:var(--accent)] text-white' : 'hover:bg-[color:var(--glass-border)]'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-4 pt-3 border-t border-[color:var(--glass-border)] flex items-center justify-between text-sm text-[color:var(--muted)]">
          <span>{filteredAndSortedDocuments.length} documents found</span>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="text-[color:var(--accent)] hover:underline"
            >
              Clear search
            </button>
          )}
        </div>
      </div>

      {/* Document List/Grid */}
      {filteredAndSortedDocuments.length === 0 ? (
        <div className="glass rounded-xl p-8 border border-[color:var(--glass-border)] text-center">
          <div className="w-16 h-16 rounded-full glass-subtle flex items-center justify-center mx-auto mb-3">
            <svg className="w-8 h-8 text-[color:var(--muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="font-medium text-[color:var(--foreground)] mb-1">No documents found</h3>
          <p className="text-sm text-[color:var(--muted)] opacity-80">
            {searchTerm ? 'Try adjusting your search or filters' : 'Upload your first document to get started'}
          </p>
        </div>
      ) : viewMode === 'list' ? (
        <div className="glass rounded-xl border border-[color:var(--glass-border)] overflow-hidden">
          <div className="divide-y divide-[color:var(--glass-border)]">
            {filteredAndSortedDocuments.map((document) => (
              <div
                key={document.id}
                className={`p-4 hover:bg-[color:var(--glass-border)]/50 transition-colors cursor-pointer ${
                  selectedDocuments.includes(document.id) ? 'bg-[color:var(--accent)]/10' : ''
                }`}
                onClick={() => onDocumentSelect?.(document)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1 min-w-0">
                    <div className="flex-shrink-0">
                      {getFileIcon(document.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-medium text-[color:var(--foreground)] truncate">
                          {document.name}
                        </h3>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(document.status)} bg-current/10`}>
                          {document.status}
                        </span>
                      </div>
                      
                      <div className="mt-1 flex items-center space-x-4 text-sm text-[color:var(--muted)]">
                        <span>{document.category}</span>
                        <span>•</span>
                        <span>{document.jurisdiction}</span>
                        <span>•</span>
                        <span>{formatFileSize(document.size)}</span>
                        <span>•</span>
                        <span>{formatDate(document.uploadedAt)}</span>
                        {document.metadata?.pages && (
                          <>
                            <span>•</span>
                            <span>{document.metadata.pages} pages</span>
                          </>
                        )}
                      </div>
                      
                      {document.metadata?.keywords && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {document.metadata.keywords.slice(0, 3).map((keyword, index) => (
                            <span
                              key={index}
                              className="text-xs px-2 py-1 rounded-full bg-[color:var(--accent)]/10 text-[color:var(--accent)]"
                            >
                              {keyword}
                            </span>
                          ))}
                          {document.metadata.keywords.length > 3 && (
                            <span className="text-xs text-[color:var(--muted)]">
                              +{document.metadata.keywords.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {showActions && (
                    <div className="flex items-center space-x-2 ml-4">
                      <button className="p-2 text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </button>
                      <button className="p-2 text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAndSortedDocuments.map((document) => (
            <div
              key={document.id}
              className={`glass rounded-xl p-4 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)]/50 transition-colors cursor-pointer ${
                selectedDocuments.includes(document.id) ? 'border-[color:var(--accent)]' : ''
              }`}
              onClick={() => onDocumentSelect?.(document)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-shrink-0">
                  {getFileIcon(document.type)}
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(document.status)} bg-current/10`}>
                  {document.status}
                </span>
              </div>
              
              <h3 className="font-medium text-[color:var(--foreground)] mb-2 line-clamp-2">
                {document.name}
              </h3>
              
              <div className="space-y-2 text-sm text-[color:var(--muted)]">
                <div className="flex justify-between">
                  <span>{document.category}</span>
                  <span>{document.jurisdiction}</span>
                </div>
                <div className="flex justify-between">
                  <span>{formatFileSize(document.size)}</span>
                  <span>{formatDate(document.uploadedAt)}</span>
                </div>
                {document.metadata?.pages && (
                  <div className="text-center">
                    <span>{document.metadata.pages} pages</span>
                  </div>
                )}
              </div>
              
              {document.metadata?.keywords && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {document.metadata.keywords.slice(0, 2).map((keyword, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 rounded-full bg-[color:var(--accent)]/10 text-[color:var(--accent)]"
                    >
                      {keyword}
                    </span>
                  ))}
                  {document.metadata.keywords.length > 2 && (
                    <span className="text-xs text-[color:var(--muted)]">
                      +{document.metadata.keywords.length - 2}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
