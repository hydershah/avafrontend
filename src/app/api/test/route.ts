import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    
    return NextResponse.json({
      message: "AVA AJAX Platform API Test",
      timestamp: new Date().toISOString(),
      authentication: {
        isAuthenticated: !!session,
        user: session?.user ? {
          email: session.user.email,
          role: session.user.role,
          specialization: session.user.specialization,
        } : null
      },
      availableEndpoints: {
        documents: {
          upload: "POST /api/documents/upload",
          list: "GET /api/documents",
          get: "GET /api/documents/[id]",
          update: "PUT /api/documents/[id]",
          delete: "DELETE /api/documents/[id]"
        },
        chat: {
          vertex: "POST /api/vertex/chat"
        }
      },
      environment: {
        hasGCPProject: !!process.env.GCP_PROJECT_ID,
        hasVertexConfig: !!(process.env.GCP_PROJECT_ID && process.env.VERTEX_LOCATION),
        hasStorageBucket: !!process.env.GCS_BUCKET_USER_CONTENT,
        nodeEnv: process.env.NODE_ENV
      }
    });
  } catch (error) {
    return NextResponse.json({
      error: "Test endpoint failed",
      details: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 });
  }
}
