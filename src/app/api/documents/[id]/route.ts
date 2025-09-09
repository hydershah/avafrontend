import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

// This would come from a shared module in production
const getMockDocuments = () => [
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
  // ... other documents would be here
];

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    const documents = getMockDocuments();
    const document = documents.find(doc => doc.id === id);

    if (!document) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // In production, check if user owns this document
    // if (document.uploadedBy !== session.user.email && !isAdmin) {
    //   return NextResponse.json({ error: "Access denied" }, { status: 403 });
    // }

    return NextResponse.json({ document });

  } catch (error) {
    console.error("Error fetching document:", error);
    return NextResponse.json(
      { error: "Failed to fetch document" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    const updateData = await request.json();

    // In production, this would update Firestore
    console.log(`Updating document ${id} with:`, updateData);

    // Mock response
    return NextResponse.json({
      success: true,
      message: "Document updated successfully"
    });

  } catch (error) {
    console.error("Error updating document:", error);
    return NextResponse.json(
      { error: "Failed to update document" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    // In production, this would:
    // 1. Delete from Firestore
    // 2. Delete from Cloud Storage
    // 3. Clean up any related data (embeddings, etc.)

    console.log(`Deleting document ${id}`);

    return NextResponse.json({
      success: true,
      message: "Document deleted successfully"
    });

  } catch (error) {
    console.error("Error deleting document:", error);
    return NextResponse.json(
      { error: "Failed to delete document" },
      { status: 500 }
    );
  }
}
