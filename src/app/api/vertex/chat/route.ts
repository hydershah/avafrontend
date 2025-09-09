import { NextRequest } from "next/server";
import { VertexAI } from "@google-cloud/vertexai";

// Mock document content for RAG (in production, this would come from vector search)
const getDocumentContent = async (documentIds: string[]): Promise<Array<{id: string, title: string, content: string, jurisdiction: string}>> => {
  const mockDocuments = {
    '1': {
      id: '1',
      title: 'VARA Rulebook - Digital Assets.pdf',
      jurisdiction: 'VARA',
      content: `VARA Digital Assets Regulatory Framework:

1. LICENSING REQUIREMENTS
Virtual Asset Service Providers (VASPs) must obtain appropriate licenses from VARA before conducting any virtual asset activities in the UAE.

2. CUSTODY REQUIREMENTS
- Segregation of client assets from firm assets
- Cold storage requirements for digital assets
- Multi-signature wallet implementations
- Regular reconciliation procedures

3. AML/CFT OBLIGATIONS
- Customer Due Diligence (CDD) procedures
- Enhanced Due Diligence (EDD) for high-risk customers
- Suspicious transaction reporting
- Record keeping requirements

4. RISK MANAGEMENT
- Comprehensive risk management framework
- Operational risk controls
- Technology risk management
- Business continuity planning`
    },
    '2': {
      id: '2',
      title: 'ADGM Guidance - AML Requirements.pdf',
      jurisdiction: 'ADGM',
      content: `ADGM Anti-Money Laundering Requirements:

1. CUSTOMER DUE DILIGENCE
- Identity verification procedures
- Beneficial ownership identification
- Source of funds verification
- Ongoing monitoring requirements

2. RISK ASSESSMENT
- Business risk assessment
- Customer risk profiling
- Transaction monitoring systems
- Regular risk assessment updates

3. REPORTING OBLIGATIONS
- Suspicious Activity Reports (SARs)
- Currency Transaction Reports (CTRs)
- Regulatory reporting requirements
- Internal reporting procedures`
    },
    '3': {
      id: '3',
      title: 'Risk Management Policy Template.docx',
      jurisdiction: 'General',
      content: `Risk Management Policy Framework:

1. GOVERNANCE STRUCTURE
- Board oversight responsibilities
- Risk committee establishment
- Risk management organization
- Reporting lines and accountability

2. RISK IDENTIFICATION
- Risk taxonomy and categories
- Risk identification procedures
- Risk assessment methodologies
- Risk monitoring and measurement

3. RISK MITIGATION
- Risk tolerance and appetite
- Risk mitigation strategies
- Control framework implementation
- Contingency planning procedures`
    }
  };

  return documentIds
    .map(id => mockDocuments[id as keyof typeof mockDocuments])
    .filter(Boolean);
};

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    messages,
    jurisdiction,
    sector,
    freeform,
    agentInstruction,
    corpora,
  } = body as {
    messages: Array<{ role: string; content: string }>;
    jurisdiction?: string;
    sector?: string;
    freeform?: string;
    agentInstruction?: string;
    corpora?: string[];
  };

  const project = process.env.GCP_PROJECT_ID;
  const location = process.env.VERTEX_LOCATION || "us-central1";
  const model = process.env.VERTEX_MODEL || "gemini-1.5-pro";

  if (!project) {
    return new Response(JSON.stringify({ error: "Missing GCP_PROJECT_ID" }), {
      status: 500,
    });
  }

  const vertexAI = new VertexAI({ project, location });
  const generativeModel = vertexAI.getGenerativeModel({ model });

  // Retrieve relevant documents for RAG
  let documentContext = "";
  let sources: Array<{title: string, jurisdiction: string}> = [];
  
  if (corpora && corpora.length > 0) {
    const relevantDocuments = await getDocumentContent(corpora);
    
    if (relevantDocuments.length > 0) {
      documentContext = "\n\nRELEVANT REGULATORY DOCUMENTS:\n" + 
        relevantDocuments.map(doc => 
          `--- ${doc.title} (${doc.jurisdiction}) ---\n${doc.content}`
        ).join("\n\n");
      
      sources = relevantDocuments.map(doc => ({
        title: doc.title,
        jurisdiction: doc.jurisdiction
      }));
    }
  }

  const sys = [
    "You are a compliance assistant for regulated firms specializing in digital assets, risk management, and regulatory compliance.",
    "Always provide accurate, actionable advice based on the regulatory documents provided.",
    "If referencing specific requirements, cite the relevant document.",
    "Be precise and professional in your responses.",
    jurisdiction && `Primary Jurisdiction: ${jurisdiction}`,
    sector && `Primary Sector: ${sector}`,
    agentInstruction && `Role Context: ${agentInstruction}`,
    corpora?.length ? `Using documents: ${corpora.join(", ")} for context` : undefined,
    documentContext,
  ]
    .filter(Boolean)
    .join("\n");

  type ContentPart = { text: string };
  type Content = { role: string; parts: ContentPart[] };
  const contents: Content[] = [
    { role: "user", parts: [{ text: sys }] },
    ...messages.map((m) => ({ role: m.role, parts: [{ text: m.content }] })),
    ...(freeform ? [{ role: "user", parts: [{ text: freeform }] }] : []),
  ];

  const result = await generativeModel.generateContent({ contents });
  const response = result.response as unknown as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  const text = (response.candidates || [])
    .map((c) =>
      (c.content?.parts || [])
        .map((p) => (typeof p.text === "string" ? p.text : ""))
        .join("")
    )
    .join("\n")
    .trim();

  return new Response(JSON.stringify({ 
    text,
    sources: sources.length > 0 ? sources : undefined
  }), {
    headers: { "content-type": "application/json" },
  });
}


