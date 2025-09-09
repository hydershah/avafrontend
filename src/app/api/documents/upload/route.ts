import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { Storage } from "@google-cloud/storage";
import { v4 as uuidv4 } from "uuid";

// Initialize Google Cloud Storage
const storage = new Storage({
  projectId: process.env.GCP_PROJECT_ID,
});

const bucketName = process.env.GCS_BUCKET_USER_CONTENT || 'ava-user-content';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Parse form data
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const jurisdiction = formData.get("jurisdiction") as string;
    const category = formData.get("category") as string;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ 
        error: "Invalid file type. Only PDF and Word documents are allowed." 
      }, { status: 400 });
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json({ 
        error: "File too large. Maximum size is 10MB." 
      }, { status: 400 });
    }

    // Generate unique filename
    const fileExtension = file.name.split('.').pop();
    const uniqueFileName = `${uuidv4()}.${fileExtension}`;
    const filePath = `users/${session.user.email}/${uniqueFileName}`;

    // Upload to Google Cloud Storage
    const bucket = storage.bucket(bucketName);
    const fileUpload = bucket.file(filePath);

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload file
    await fileUpload.save(buffer, {
      metadata: {
        contentType: file.type,
        metadata: {
          originalName: file.name,
          uploadedBy: session.user.email,
          jurisdiction: jurisdiction || '',
          category: category || '',
          uploadedAt: new Date().toISOString(),
        }
      }
    });

    // Generate signed URL for access
    const [signedUrl] = await fileUpload.getSignedUrl({
      action: 'read',
      expires: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    });

    // Create document record (in a real app, this would go to Firestore)
    const documentRecord = {
      id: uniqueFileName.split('.')[0], // Use UUID as ID
      name: file.name,
      originalName: file.name,
      type: file.type.includes('pdf') ? 'pdf' : 'docx',
      size: file.size,
      category: category || 'General',
      jurisdiction: jurisdiction || 'General',
      uploadedAt: new Date(),
      uploadedBy: session.user.email,
      status: 'processing' as const,
      url: signedUrl,
      filePath: filePath,
      metadata: {
        pages: null, // Will be populated by processing function
        language: 'en',
        keywords: [],
      }
    };

    // TODO: In production, save to Firestore
    // await saveDocumentToFirestore(documentRecord);

    // TODO: Trigger document processing (PDF parsing, embedding generation)
    // await triggerDocumentProcessing(documentRecord.id);

    // For now, simulate processing completion after a delay
    setTimeout(async () => {
      // In production, this would update Firestore
      console.log(`Document ${documentRecord.id} processing completed`);
    }, 2000);

    return NextResponse.json({
      success: true,
      document: {
        ...documentRecord,
        status: 'processing', // Will be updated by background process
      }
    });

  } catch (error) {
    console.error("Document upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload document" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // Get upload status or list documents
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Implement document listing from Firestore
  return NextResponse.json({
    documents: [], // Would come from Firestore query
    message: "Document listing not yet implemented"
  });
}
