"use client";

import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import DocumentSelector from "./DocumentSelector";
import Editor from "./Editor";

interface DocumentGeneratorProps {
  documentType: 'structure' | 'policy' | 'procedure' | 'process' | 'custom';
  title: string;
  description: string;
  templates: Array<{
    id: string;
    name: string;
    description: string;
    example?: string;
  }>;
  icon: React.ReactNode;
  color: string;
}

interface GenerationConfig {
  template: string;
  jurisdiction: string;
  sector: string;
  organization: string;
  specificRequirements: string;
  selectedDocuments: string[];
  customPrompt?: string;
}

export default function DocumentGenerator({
  documentType,
  title,
  description,
  templates,
  icon,
  color
}: DocumentGeneratorProps) {
  const [step, setStep] = useState<'configure' | 'generating' | 'edit' | 'complete'>('configure');
  const [config, setConfig] = useState<GenerationConfig>({
    template: '',
    jurisdiction: '',
    sector: '',
    organization: '',
    specificRequirements: '',
    selectedDocuments: [],
    customPrompt: ''
  });
  const [generatedContent, setGeneratedContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  const editorRef = useRef<any>(null);

  const generateMutation = useMutation({
    mutationFn: async (config: GenerationConfig) => {
      const response = await fetch('/api/vertex/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [
            {
              role: 'user',
              content: buildGenerationPrompt(config)
            }
          ],
          jurisdiction: config.jurisdiction,
          sector: config.sector,
          agentInstruction: 'compliance_officer',
          corpora: config.selectedDocuments
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate document');
      }

      return response.json();
    },
    onSuccess: (data) => {
      setGeneratedContent(data.text);
      setStep('edit');
      setError(null);
    },
    onError: (error) => {
      setError(error.message);
      setStep('configure');
    }
  });

  const buildGenerationPrompt = (config: GenerationConfig) => {
    const selectedTemplate = templates.find(t => t.id === config.template);
    
    let prompt = `Generate a professional ${documentType} document with the following specifications:

DOCUMENT TYPE: ${title}
TEMPLATE: ${selectedTemplate?.name || 'Standard Template'}
JURISDICTION: ${config.jurisdiction || 'General'}
SECTOR: ${config.sector || 'General'}
ORGANIZATION: ${config.organization || 'Your Organization'}

REQUIREMENTS:
${config.specificRequirements || 'Standard compliance requirements'}

INSTRUCTIONS:
- Create a comprehensive, professional document
- Include all necessary sections and subsections
- Use proper formatting with headers, bullet points, and numbered lists
- Ensure compliance with regulatory requirements
- Include implementation guidance where appropriate
- Make it specific to the organization and jurisdiction
- Use formal business language appropriate for compliance documentation

${config.customPrompt ? `ADDITIONAL REQUIREMENTS:\n${config.customPrompt}` : ''}

Please generate a complete, ready-to-use document that meets professional compliance standards.`;

    return prompt;
  };

  const handleGenerate = () => {
    if (!config.template || !config.organization) {
      setError('Please fill in all required fields');
      return;
    }
    
    setError(null);
    setStep('generating');
    generateMutation.mutate(config);
  };

  const handleSave = async () => {
    // In production, this would save to database
    console.log('Saving document:', {
      type: documentType,
      config,
      content: generatedContent
    });
    
    setStep('complete');
  };

  const handleExport = (format: 'docx' | 'pdf') => {
    // Export functionality would be implemented here
    console.log(`Exporting as ${format}`);
  };

  if (step === 'generating') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center text-white mx-auto animate-pulse`}>
            {icon}
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Generating Your Document</h3>
            <p className="text-sm text-[color:var(--muted)] opacity-80">
              AI is creating your {title.toLowerCase()} based on your specifications...
            </p>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'edit') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center text-white`}>
              {icon}
            </div>
            <div>
              <h1 className="text-xl font-semibold">Edit Your {title}</h1>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                Review and customize your generated document
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setStep('configure')}
              className="btn px-4 py-2 text-sm"
            >
              Back to Config
            </button>
            <button
              onClick={handleSave}
              className="btn-primary px-4 py-2 text-sm"
            >
              Save Document
            </button>
          </div>
        </div>

        <div className="glass rounded-xl border border-[color:var(--glass-border)]">
          <Editor
            ref={editorRef}
            initialContent={generatedContent}
            onChange={setGeneratedContent}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-[color:var(--muted)] opacity-80">
            Document generated • Ready for review and export
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleExport('docx')}
              className="btn px-4 py-2 text-sm"
            >
              Export DOCX
            </button>
            <button
              onClick={() => handleExport('pdf')}
              className="btn px-4 py-2 text-sm"
            >
              Export PDF
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'complete') {
    return (
      <div className="text-center space-y-6 py-12">
        <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Document Saved Successfully!</h2>
          <p className="text-sm text-[color:var(--muted)] opacity-80">
            Your {title.toLowerCase()} has been saved to your document library
          </p>
        </div>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => {
              setStep('configure');
              setConfig({
                template: '',
                jurisdiction: '',
                sector: '',
                organization: '',
                specificRequirements: '',
                selectedDocuments: [],
                customPrompt: ''
              });
              setGeneratedContent('');
            }}
            className="btn px-6 py-2"
          >
            Generate Another
          </button>
          <button
            onClick={() => window.location.href = '/dashboard/documents'}
            className="btn-primary px-6 py-2"
          >
            View in Library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center text-white`}>
          {icon}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{title} Generator</h1>
          <p className="text-sm text-[color:var(--muted)] opacity-80">{description}</p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
          <p className="text-sm text-red-500">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Template Selection */}
          <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
            <h2 className="text-lg font-semibold mb-4">Select Template</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {templates.map((template) => (
                <label
                  key={template.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    config.template === template.id
                      ? 'border-[color:var(--accent)] bg-[color:var(--accent)]/5'
                      : 'border-[color:var(--glass-border)] hover:border-[color:var(--accent)]/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="template"
                    value={template.id}
                    checked={config.template === template.id}
                    onChange={(e) => setConfig(prev => ({ ...prev, template: e.target.value }))}
                    className="sr-only"
                  />
                  <div className="space-y-2">
                    <div className="font-medium text-sm">{template.name}</div>
                    <div className="text-xs text-[color:var(--muted)] opacity-80">
                      {template.description}
                    </div>
                    {template.example && (
                      <div className="text-xs text-[color:var(--accent)]">
                        Example: {template.example}
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Basic Configuration */}
          <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
            <h2 className="text-lg font-semibold mb-4">Basic Configuration</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
                  Jurisdiction *
                </label>
                <select
                  value={config.jurisdiction}
                  onChange={(e) => setConfig(prev => ({ ...prev, jurisdiction: e.target.value }))}
                  className="input p-3 rounded-lg w-full text-sm"
                >
                  <option value="">Select Jurisdiction</option>
                  <option value="VARA">VARA (UAE)</option>
                  <option value="ADGM">ADGM (UAE)</option>
                  <option value="EU-DORA">EU DORA</option>
                  <option value="AI-Governance">AI Governance</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
                  Sector
                </label>
                <select
                  value={config.sector}
                  onChange={(e) => setConfig(prev => ({ ...prev, sector: e.target.value }))}
                  className="input p-3 rounded-lg w-full text-sm"
                >
                  <option value="">Select Sector</option>
                  <option value="Digital Assets">Digital Assets</option>
                  <option value="AI">AI & Machine Learning</option>
                  <option value="Financial Services">Financial Services</option>
                  <option value="Technology">Technology</option>
                </select>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
                  Organization Name *
                </label>
                <input
                  type="text"
                  value={config.organization}
                  onChange={(e) => setConfig(prev => ({ ...prev, organization: e.target.value }))}
                  className="input p-3 rounded-lg w-full text-sm"
                  placeholder="Enter your organization name"
                />
              </div>
            </div>
          </div>

          {/* Document Context */}
          <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
            <h2 className="text-lg font-semibold mb-4">Document Context</h2>
            <DocumentSelector
              selectedDocuments={config.selectedDocuments}
              onSelectionChange={(documentIds) => 
                setConfig(prev => ({ ...prev, selectedDocuments: documentIds }))
              }
              jurisdiction={config.jurisdiction}
            />
          </div>

          {/* Specific Requirements */}
          <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
            <h2 className="text-lg font-semibold mb-4">Specific Requirements</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
                  Requirements & Objectives
                </label>
                <textarea
                  value={config.specificRequirements}
                  onChange={(e) => setConfig(prev => ({ ...prev, specificRequirements: e.target.value }))}
                  className="input p-3 rounded-lg w-full text-sm"
                  rows={4}
                  placeholder="Describe the specific requirements, objectives, or focus areas for this document..."
                />
              </div>

              {documentType === 'custom' && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
                    Custom Instructions
                  </label>
                  <textarea
                    value={config.customPrompt}
                    onChange={(e) => setConfig(prev => ({ ...prev, customPrompt: e.target.value }))}
                    className="input p-3 rounded-lg w-full text-sm"
                    rows={3}
                    placeholder="Any specific instructions or custom requirements for the AI..."
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-6">
          <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
            <h2 className="text-lg font-semibold mb-4">Generation Preview</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="text-sm font-medium">Document Type:</div>
                <div className="text-sm text-[color:var(--muted)] opacity-80">{title}</div>
              </div>

              {config.template && (
                <div className="space-y-2">
                  <div className="text-sm font-medium">Template:</div>
                  <div className="text-sm text-[color:var(--muted)] opacity-80">
                    {templates.find(t => t.id === config.template)?.name}
                  </div>
                </div>
              )}

              {config.jurisdiction && (
                <div className="space-y-2">
                  <div className="text-sm font-medium">Jurisdiction:</div>
                  <div className="text-sm text-[color:var(--muted)] opacity-80">{config.jurisdiction}</div>
                </div>
              )}

              {config.organization && (
                <div className="space-y-2">
                  <div className="text-sm font-medium">Organization:</div>
                  <div className="text-sm text-[color:var(--muted)] opacity-80">{config.organization}</div>
                </div>
              )}

              {config.selectedDocuments.length > 0 && (
                <div className="space-y-2">
                  <div className="text-sm font-medium">Reference Documents:</div>
                  <div className="text-sm text-[color:var(--muted)] opacity-80">
                    {config.selectedDocuments.length} document{config.selectedDocuments.length > 1 ? 's' : ''} selected
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleGenerate}
              disabled={!config.template || !config.organization || generateMutation.isPending}
              className="w-full btn-primary mt-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {generateMutation.isPending ? 'Generating...' : `Generate ${title}`}
            </button>
          </div>

          <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
            <h2 className="text-lg font-semibold mb-4">What You'll Get</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Professional document structure</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Regulatory compliance alignment</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Customizable content</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Export to DOCX/PDF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
