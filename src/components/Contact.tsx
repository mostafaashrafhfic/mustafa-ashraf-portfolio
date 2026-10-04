import React, { useState } from 'react';
import { Mail, Linkedin, Github, FileText, Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-8 sm:p-12 border border-zinc-800/80 text-center relative overflow-hidden">
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-xs font-mono mb-6">
            <span>GET IN TOUCH</span>
            <span className="text-zinc-600">•</span>
            <span>OPEN TO AI / ML ROLES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-100 tracking-tight mb-4">
            Let's Engineer Scalable Intelligence Together
          </h2>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-400 mb-10 leading-relaxed">
            Whether you are evaluating clinical RAG solutions, architecting autonomous multi-agent pipelines, or looking for an AI/ML engineer to scale intelligent systems, I am ready to collaborate.
          </p>

          {/* Action Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10 text-left">
            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/50 transition-colors flex flex-col justify-between">
              <div>
                <div className="p-2.5 rounded-xl bg-zinc-800/60 text-cyan-400 w-fit mb-3">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-200 mb-1">Direct Email</h3>
                <p className="text-xs font-mono text-zinc-400 break-all mb-4">{PERSONAL_INFO.email}</p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-zinc-800">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-cyan-300 bg-cyan-950/50 hover:bg-cyan-900/60 transition-colors"
                >
                  <Send className="w-3 h-3" />
                  <span>Send Mail</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
                  aria-label="Copy Email Address"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/50 transition-colors flex flex-col justify-between">
              <div>
                <div className="p-2.5 rounded-xl bg-zinc-800/60 text-cyan-400 w-fit mb-3">
                  <Linkedin className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-200 mb-1">LinkedIn Network</h3>
                <p className="text-xs text-zinc-400 mb-4">Connect and message directly for professional opportunities.</p>
              </div>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-200 bg-zinc-800 hover:bg-zinc-700 transition-colors"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* GitHub Card */}
            <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/50 transition-colors flex flex-col justify-between sm:col-span-2 md:col-span-1">
              <div>
                <div className="p-2.5 rounded-xl bg-zinc-800/60 text-cyan-400 w-fit mb-3">
                  <Github className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-200 mb-1">GitHub Repositories</h3>
                <p className="text-xs text-zinc-400 mb-4">Review full commit histories, automated tests, and issues.</p>
              </div>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-200 bg-zinc-800 hover:bg-zinc-700 transition-colors"
              >
                <span>Browse Code</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Quick Resume Download Bar */}
          <div className="pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
            <span>Location: Cairo, Egypt • Remote Friendly</span>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Mustafa-Ashraf-Resume.pdf"
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
            >
              <FileText className="w-4 h-4" />
              <span>Download Official Resume PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
