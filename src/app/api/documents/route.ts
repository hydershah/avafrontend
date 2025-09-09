import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

// Mock database - in production, this would be Firestore
let mockDocuments = [
  {
    id: '1',
    name: 'VARA Rulebook - Digital Assets.pdf',
    originalName: 'VARA Rulebook - Digital Assets.pdf',
    type: 'pdf',
    size: 2500000,
    category: 'Regulatory',
    jurisdiction: 'VARA',
    uploadedAt: new Date('2024-01-15'),
    uploadedBy: 'co@example.com',
    status: 'ready' as const,
    url: '/mock-documents/vara-rulebook.pdf',
    filePath: 'users/co@example.com/vara-rulebook.pdf',
    metadata: { 
      pages: 125, 
      language: 'en', 
      keywords: ['digital assets', 'compliance', 'UAE'] 
    }
  },
  {
    id: '2',
    name: 'ADGM Guidance - AML Requirements.pdf',
    originalName: 'ADGM Guidance - AML Requirements.pdf',
    type: 'pdf',
    size: 1800000,
    category: 'Guidance',
    jurisdiction: 'ADGM',
    uploadedAt: new Date('2024-01-14'),
    uploadedBy: 'co@example.com',
    status: 'ready' as const,
    url: '/mock-documents/adgm-aml.pdf',
    filePath: 'users/co@example.com/adgm-aml.pdf',
    metadata: { 
      pages: 89, 
      language: 'en', 
      keywords: ['AML', 'KYC', 'compliance'] 
    }
  },
  {
    id: '3',
    name: 'Risk Management Policy Template.docx',
    originalName: 'Risk Management Policy Template.docx',
    type: 'docx',
    size: 450000,
    category: 'Template',
    jurisdiction: 'General',
    uploadedAt: new Date('2024-01-13'),
    uploadedBy: 'co@example.com',
    status: 'ready' as const,
    url: '/mock-documents/risk-policy.docx',
    filePath: 'users/co@example.com/risk-policy.docx',
    metadata: { 
      pages: 25, 
      language: 'en', 
      keywords: ['risk', 'policy', 'template'] 
    }
  },
  {
    id: '4',
    name: 'EU DORA Technical Standards.pdf',
    originalName: 'EU DORA Technical Standards.pdf',
    type: 'pdf',
    size: 3200000,
    category: 'Regulatory',
    jurisdiction: 'EU-DORA',
    uploadedAt: new Date('2024-01-12'),
    uploadedBy: 'co@example.com',
    status: 'processing' as const,
    url: '/mock-documents/eu-dora.pdf',
    filePath: 'users/co@example.com/eu-dora.pdf',
    metadata: { 
      pages: 156, 
      language: 'en', 
      keywords: ['DORA', 'operational resilience', 'EU'] 
    }
  },
  {
    id: '5',
    name: 'Compliance Framework - AI Governance.pdf',
    originalName: 'Compliance Framework - AI Governance.pdf',
    type: 'pdf',
    size: 1950000,
    category: 'Framework',
    jurisdiction: 'AI-Governance',
    uploadedAt: new Date('2024-01-11'),
    uploadedBy: 'co@example.com',
    status: 'ready' as const,
    url: '/mock-documents/ai-governance.pdf',
    filePath: 'users/co@example.com/ai-governance.pdf',
    metadata: { 
      pages: 78, 
      language: 'en', 
      keywords: ['AI', 'governance', 'compliance'] 
    }
  }
];

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const jurisdiction = searchParams.get('jurisdiction') || '';
    const status = searchParams.get('status') || '';

    // Filter documents based on query parameters
    let filteredDocuments = mockDocuments.filter(doc => {
      // In production, filter by user ownership
      // For demo, show all documents
      
      const matchesSearch = !search || 
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.metadata.keywords.some(keyword => 
          keyword.toLowerCase().includes(search.toLowerCase())
        );
      
      const matchesCategory = !category || doc.category === category;
      const matchesJurisdiction = !jurisdiction || doc.jurisdiction === jurisdiction;
      const matchesStatus = !status || doc.status === status;

      return matchesSearch && matchesCategory && matchesJurisdiction && matchesStatus;
    });

    // Sort by upload date (newest first)
    filteredDocuments.sort((a, b) => {
      const dateA = typeof a.uploadedAt === 'string' ? new Date(a.uploadedAt) : a.uploadedAt;
      const dateB = typeof b.uploadedAt === 'string' ? new Date(b.uploadedAt) : b.uploadedAt;
      return dateB.getTime() - dateA.getTime();
    });

    // Convert Date objects to ISO strings for proper JSON serialization
    const serializedDocuments = filteredDocuments.map(doc => ({
      ...doc,
      uploadedAt: doc.uploadedAt instanceof Date ? doc.uploadedAt.toISOString() : doc.uploadedAt
    }));

    return NextResponse.json({
      documents: serializedDocuments,
      total: filteredDocuments.length
    });

  } catch (error) {
    console.error("Error fetching documents:", error);
    return NextResponse.json(
      { error: "Failed to fetch documents" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  // Create new document record (called by upload API)
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const documentData = await request.json();
    
    // Add to mock database
    const newDocument = {
      ...documentData,
      id: documentData.id || Date.now().toString(),
      uploadedAt: new Date(documentData.uploadedAt),
    };
    
    mockDocuments.push(newDocument);
    
    // Serialize the date for JSON response
    const serializedDocument = {
      ...newDocument,
      uploadedAt: newDocument.uploadedAt instanceof Date ? newDocument.uploadedAt.toISOString() : newDocument.uploadedAt
    };

    return NextResponse.json({
      success: true,
      document: serializedDocument
    });
    
  } catch (error) {
    console.error("Error creating document:", error);
    return NextResponse.json(
      { error: "Failed to create document" },
      { status: 500 }
    );
  }
}
