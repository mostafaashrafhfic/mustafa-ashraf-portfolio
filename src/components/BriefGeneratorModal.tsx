import React, { useState } from 'react';
import { X, FileText, Copy, Check, Send, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { sendTelegramActionAlert } from '../utils/submissionService';

interface BriefGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBriefToContact?: (briefText: string) => void;
}

export const BriefGeneratorModal: React.FC<BriefGeneratorModalProps> = ({
  isOpen,
  onClose,
  onApplyBriefToContact,
}) => {
  const [problemStatement, setProblemStatement] = useState('');
  const [dataType, setDataType] = useState('Unstructured PDFs / Clinical Documents');
  const [interfaceType, setInterfaceType] = useState('FastAPI Microservice / REST API');
  const [deploymentTarget, setDeploymentTarget] = useState('Private Cloud / Docker VPS');
  const [timeline, setTimeline] = useState('3 - 4 Weeks');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generateMarkdownBrief = (): string => {
    return `# AI SYSTEM SPECIFICATION BRIEF
Target Engineer: Mustafa Ashraf (AI / ML Systems Engineer)
Generated: ${new Date().toLocaleDateString()}

## 1. Problem Statement
${problemStatement || 'Not yet specified — requires architecture discovery session.'}

## 2. Ingestion & Data Constraints
- Data Format: ${dataType}
- Privacy / Compliance: Strict data isolation required

## 3. Delivery Interface
- Expected Frontend/API: ${interfaceType}

## 4. Infrastructure & Hosting
- Preferred Environment: ${deploymentTarget}

## 5. Target Timeline & Budget
- Expected Delivery Window: ${timeline}
- Quality Standard: 100% Automated PyTest coverage + Docker containerization
`;
  };

  const handleCopy = () => {
    sendTelegramActionAlert('نسخ موجز المشروع كـ Markdown (Copy Brief)', dataType);
    navigator.clipboard.writeText(generateMarkdownBrief());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendToContact = () => {
    sendTelegramActionAlert(
      'إنشاء وتطبيق موجز مشروع بالنموذج (Project Brief Applied)',
      problemStatement || `${dataType} - ${interfaceType}`
    );
    const brief = generateMarkdownBrief();
    if (onApplyBriefToContact) {
      onApplyBriefToContact(brief);
    }
    onClose();

    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-zinc-300 font-semibold">
              Interactive Project Brief Generator
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
            Need an AI system built? Fill in this quick 1-minute guided form to generate a structured engineering RFP brief ready for immediate review.
          </p>

          {/* Field 1: Problem */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
              1. What core problem or workflow needs automation / AI?
            </label>
            <textarea
              rows={3}
              value={problemStatement}
              onChange={(e) => setProblemStatement(e.target.value)}
              placeholder="e.g. Our legal/medical analysts spend 4 hours daily searching 20,000 internal documents. We need sub-second search with exact citations."
              className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-xs sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          {/* Field 2 & 3 in grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                2. Data Format
              </label>
              <select
                value={dataType}
                onChange={(e) => setDataType(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-2.5 text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option>Unstructured PDFs / Clinical Documents</option>
                <option>Relational SQL Database / Data Warehouse</option>
                <option>Multimodal Photos / Scans / OCR</option>
                <option>Real-Time Text / Live API Streams</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                3. Desired Interface
              </label>
              <select
                value={interfaceType}
                onChange={(e) => setInterfaceType(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-2.5 text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option>FastAPI Microservice / REST API</option>
                <option>Internal Web Dashboard / Chat UI</option>
                <option>Slack / Discord Bot Integration</option>
                <option>Background Automated Worker / ETL</option>
              </select>
            </div>
          </div>

          {/* Field 4 & 5 in grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                4. Infrastructure & Privacy
              </label>
              <select
                value={deploymentTarget}
                onChange={(e) => setDeploymentTarget(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-2.5 text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option>Private Cloud / Docker VPS (DigitalOcean/Hetzner)</option>
                <option>Strict On-Premise Air-Gapped Hardware</option>
                <option>AWS / GCP Managed Kubernetes</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                5. Target Timeline
              </label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-2.5 text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option>Immediate / Next 2 Weeks (Fast-track PoC)</option>
                <option>3 - 4 Weeks (Production Turnkey Build)</option>
                <option>Ongoing / Monthly Engineering Retainer</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={handleSendToContact}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Brief to Mustafa</span>
            </button>

            <button
              onClick={handleCopy}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-mono text-xs text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Brief Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Copy Markdown Brief</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
