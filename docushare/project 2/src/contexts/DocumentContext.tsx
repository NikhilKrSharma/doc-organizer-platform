import React, { createContext, useContext, useState, useEffect } from 'react';
import { Document, ShareSettings } from '../types';

interface DocumentContextType {
  documents: Document[];
  addDocument: (document: Omit<Document, 'id' | 'uploadedAt' | 'isPublic'>) => void;
  deleteDocument: (id: string) => void;
  restoreDocument: (id: string) => void;
  permanentlyDeleteDocument: (id: string) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  shareDocument: (documentId: string, settings: Omit<ShareSettings, 'id' | 'createdAt' | 'currentViews' | 'shareUrl'>) => string;
  getSharedDocument: (shareId: string) => Document | null;
  isLoading: boolean;
}

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

export const useDocuments = () => {
  const context = useContext(DocumentContext);
  if (context === undefined) {
    throw new Error('useDocuments must be used within a DocumentProvider');
  }
  return context;
};

export const DocumentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock initial documents with 20 sample documents
  useEffect(() => {
    const mockDocuments: Document[] = [
      {
        id: '1',
        name: 'Annual Report 2024.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 2048576,
        url: 'https://images.pexels.com/photos/6663250/pexels-photo-6663250.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/6663250/pexels-photo-6663250.jpeg?w=200&h=200&fit=crop',
        tags: ['business', 'annual', 'report'],
        extractedText: 'Annual Report 2024 - Executive Summary\nRevenue: $2.5M\nGrowth: 45%\nEmployees: 150',
        uploadedAt: new Date(Date.now() - 86400000 * 2), // 2 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '2',
        name: 'Invoice_Q4_2024.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 1024000,
        url: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?w=200&h=200&fit=crop',
        tags: ['finance', 'invoice', 'q4'],
        extractedText: 'Invoice #2024-Q4-001\nDate: December 15, 2024\nAmount: $15,750.00\nDue: January 15, 2025',
        uploadedAt: new Date(Date.now() - 172800000), // 2 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '3',
        name: 'Marketing Strategy 2025.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 3456789,
        url: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?w=200&h=200&fit=crop',
        tags: ['marketing', 'strategy', 'planning'],
        extractedText: 'Marketing Strategy 2025\n1. Digital Transformation\n2. Customer Acquisition\n3. Brand Awareness',
        uploadedAt: new Date(Date.now() - 259200000), // 3 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '4',
        name: 'Product Roadmap.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 2789456,
        url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=200&h=200&fit=crop',
        tags: ['product', 'roadmap', 'development'],
        extractedText: 'Product Roadmap Q1-Q4 2025\nFeature releases, milestones, and development priorities',
        uploadedAt: new Date(Date.now() - 345600000), // 4 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '5',
        name: 'Team Photo 2024.jpg',
        type: 'image',
        mimeType: 'image/jpeg',
        size: 1567890,
        url: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?w=200&h=200&fit=crop',
        tags: ['team', 'photo', 'company'],
        extractedText: 'Company team photo taken at annual retreat 2024',
        uploadedAt: new Date(Date.now() - 432000000), // 5 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '6',
        name: 'Financial Statement Q3.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 1890456,
        url: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?w=200&h=200&fit=crop',
        tags: ['finance', 'statement', 'q3'],
        extractedText: 'Q3 Financial Statement\nRevenue: $1.8M\nExpenses: $1.2M\nNet Profit: $600K',
        uploadedAt: new Date(Date.now() - 518400000), // 6 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '7',
        name: 'Contract_ABC_Corp.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 987654,
        url: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?w=200&h=200&fit=crop',
        tags: ['contract', 'legal', 'abc'],
        extractedText: 'Service Agreement between DocuShare and ABC Corp\nTerm: 12 months\nValue: $50,000',
        uploadedAt: new Date(Date.now() - 604800000), // 7 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '8',
        name: 'Office Layout Design.jpg',
        type: 'image',
        mimeType: 'image/jpeg',
        size: 2345678,
        url: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?w=200&h=200&fit=crop',
        tags: ['office', 'design', 'layout'],
        extractedText: 'New office layout design with open workspace and collaboration areas',
        uploadedAt: new Date(Date.now() - 691200000), // 8 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '9',
        name: 'Employee Handbook 2025.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 4567890,
        url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?w=200&h=200&fit=crop',
        tags: ['hr', 'handbook', 'policies'],
        extractedText: 'Employee Handbook 2025\nPolicies, procedures, benefits, and company culture guidelines',
        uploadedAt: new Date(Date.now() - 777600000), // 9 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '10',
        name: 'Project Timeline.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 1234567,
        url: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?w=200&h=200&fit=crop',
        tags: ['project', 'timeline', 'planning'],
        extractedText: 'Project Alpha Timeline\nPhase 1: Jan-Mar\nPhase 2: Apr-Jun\nPhase 3: Jul-Sep',
        uploadedAt: new Date(Date.now() - 864000000), // 10 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '11',
        name: 'Brand Guidelines.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 3789012,
        url: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?w=200&h=200&fit=crop',
        tags: ['brand', 'guidelines', 'design'],
        extractedText: 'Brand Guidelines 2025\nLogo usage, color palette, typography, and brand voice',
        uploadedAt: new Date(Date.now() - 950400000), // 11 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '12',
        name: 'Security Audit Report.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 2456789,
        url: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?w=200&h=200&fit=crop',
        tags: ['security', 'audit', 'compliance'],
        extractedText: 'Security Audit Report 2024\nVulnerabilities assessed, recommendations provided',
        uploadedAt: new Date(Date.now() - 1036800000), // 12 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '13',
        name: 'Training Materials.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 5678901,
        url: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?w=200&h=200&fit=crop',
        tags: ['training', 'education', 'materials'],
        extractedText: 'Employee Training Materials\nOnboarding, skills development, and certification programs',
        uploadedAt: new Date(Date.now() - 1123200000), // 13 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '14',
        name: 'Conference Presentation.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 8901234,
        url: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?w=200&h=200&fit=crop',
        tags: ['presentation', 'conference', 'public'],
        extractedText: 'Tech Conference 2024 Presentation\nInnovation in Document Management',
        uploadedAt: new Date(Date.now() - 1209600000), // 14 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '15',
        name: 'Product Catalog.jpg',
        type: 'image',
        mimeType: 'image/jpeg',
        size: 3456789,
        url: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?w=200&h=200&fit=crop',
        tags: ['product', 'catalog', 'marketing'],
        extractedText: '2025 Product Catalog featuring our latest document management solutions',
        uploadedAt: new Date(Date.now() - 1296000000), // 15 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '16',
        name: 'Budget Proposal 2025.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 1789012,
        url: 'https://images.pexels.com/photos/6801647/pexels-photo-6801647.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/6801647/pexels-photo-6801647.jpeg?w=200&h=200&fit=crop',
        tags: ['budget', 'proposal', 'finance'],
        extractedText: 'Budget Proposal 2025\nOperational expenses, capital investments, and growth initiatives',
        uploadedAt: new Date(Date.now() - 1382400000), // 16 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '17',
        name: 'Client Testimonials.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 2123456,
        url: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?w=200&h=200&fit=crop',
        tags: ['client', 'testimonials', 'feedback'],
        extractedText: 'Client Testimonials Collection\nPositive feedback from satisfied customers',
        uploadedAt: new Date(Date.now() - 1468800000), // 17 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '18',
        name: 'System Architecture.jpg',
        type: 'image',
        mimeType: 'image/jpeg',
        size: 4567890,
        url: 'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?w=200&h=200&fit=crop',
        tags: ['system', 'architecture', 'technical'],
        extractedText: 'System Architecture Diagram\nCloud infrastructure and security layers',
        uploadedAt: new Date(Date.now() - 1555200000), // 18 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '19',
        name: 'Legal Compliance Guide.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 3234567,
        url: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?w=200&h=200&fit=crop',
        tags: ['legal', 'compliance', 'regulations'],
        extractedText: 'Legal Compliance Guide\nGDPR, HIPAA, and industry-specific regulations',
        uploadedAt: new Date(Date.now() - 1641600000), // 19 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      {
        id: '20',
        name: 'Company Logo Variations.jpg',
        type: 'image',
        mimeType: 'image/jpeg',
        size: 1890123,
        url: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?w=200&h=200&fit=crop',
        tags: ['logo', 'branding', 'design'],
        extractedText: 'Company logo variations for different use cases and backgrounds',
        uploadedAt: new Date(Date.now() - 1728000000), // 20 days ago
        uploadedBy: '1',
        isPublic: false,
        isDeleted: false,
      },
      // Add a deleted document for demo
      {
        id: '21',
        name: 'Old Report.pdf',
        type: 'pdf',
        mimeType: 'application/pdf',
        size: 1536000,
        url: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?w=200&h=200&fit=crop',
        tags: ['report', 'archived'],
        extractedText: 'This is an old report that was deleted...',
        uploadedAt: new Date(Date.now() - 259200000),
        uploadedBy: '1',
        isPublic: false,
        isDeleted: true,
        deletedAt: new Date(Date.now() - 86400000 * 5), // Deleted 5 days ago
      },
    ];
    setDocuments(mockDocuments);
  }, []);

  // Auto-delete documents after 30 days
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setDocuments(prev => prev.filter(doc => {
        if (doc.isDeleted && doc.deletedAt) {
          const daysSinceDeleted = (now.getTime() - doc.deletedAt.getTime()) / (1000 * 60 * 60 * 24);
          return daysSinceDeleted < 30;
        }
        return true;
      }));
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const addDocument = (document: Omit<Document, 'id' | 'uploadedAt' | 'isPublic'>) => {
    const newDocument: Document = {
      ...document,
      id: Math.random().toString(36).substr(2, 9),
      uploadedAt: new Date(),
      isPublic: false,
      isDeleted: false,
    };
    setDocuments(prev => [newDocument, ...prev]);
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === id 
        ? { ...doc, isDeleted: true, deletedAt: new Date() }
        : doc
    ));
  };

  const restoreDocument = (id: string) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === id 
        ? { ...doc, isDeleted: false, deletedAt: undefined }
        : doc
    ));
  };

  const permanentlyDeleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  const updateDocument = (id: string, updates: Partial<Document>) => {
    setDocuments(prev => prev.map(doc => doc.id === id ? { ...doc, ...updates } : doc));
  };

  const shareDocument = (documentId: string, settings: Omit<ShareSettings, 'id' | 'createdAt' | 'currentViews' | 'shareUrl'>): string => {
    const shareId = Math.random().toString(36).substr(2, 12);
    const shareUrl = `${window.location.origin}/shared/${shareId}`;
    
    const shareSettings: ShareSettings = {
      ...settings,
      id: shareId,
      shareUrl,
      currentViews: 0,
      createdAt: new Date(),
    };

    updateDocument(documentId, { shareSettings });
    return shareUrl;
  };

  const getSharedDocument = (shareId: string): Document | null => {
    return documents.find(doc => doc.shareSettings?.id === shareId) || null;
  };

  const value: DocumentContextType = {
    documents,
    addDocument,
    deleteDocument,
    restoreDocument,
    permanentlyDeleteDocument,
    updateDocument,
    shareDocument,
    getSharedDocument,
    isLoading,
  };

  return <DocumentContext.Provider value={value}>{children}</DocumentContext.Provider>;
};