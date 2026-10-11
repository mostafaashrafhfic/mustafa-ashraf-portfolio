import React from 'react';
import { ExternalLink, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO } from '../data/personal';
import { sendTelegramActionAlert } from '../utils/submissionService';

export const hackathons = [
    {
      title: 'Information Technology Institute (ITI)',
      track: 'Intensive 3-Month AI & ML Track',
      desc: 'Selected for intensive competitive fellowship focused on deep learning, transformer architectures, and production ML pipelines.',
      badge: 'Certified Graduate',
    },
    {
      title: 'DEPI — Digital Egypt Pioneers Initiative',
      track: 'AI & Machine Learning Trainer',
      desc: 'Delivered AI/ML training sessions to cohorts of software engineers and developers as part of Egypt\'s national digital transformation initiative.',
      badge: 'Trainer',
    },
    {
      title: 'NTI — National Telecommunications Institute',
      track: 'AI & Machine Learning Trainer',
      desc: 'Conducted structured AI & ML workshops for engineers and professionals, covering practical deep learning, NLP, and production deployment.',
      badge: 'Trainer',
    },
    {
      title: 'CREATIVA Innovation Hub',
      track: 'AI Trainer & Applied AI Program',
      desc: 'Delivered AI training and advanced sessions in containerized microservice architectures, enterprise cloud deployments, and applied AI systems.',
      badge: 'Trainer',
    },
    {
      title: 'Orange Digital Center (ODC)',
      track: 'Innovation Hackathon Finalist',
      desc: 'Engineered computer vision and multimodal agent prototype under a 48-hour competitive sprint deadline.',
      badge: 'Hackathon Finalist',
    },
  ];

export const CredentialsBlock: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-2">
          <Award className="w-4 h-4 text-emerald-400" />
          <span>{t('about', 'fellowshipsTitle', 'Technical Fellowships & AI Trainer Roles')}</span>
        </h3>
        <a
          href={PERSONAL_INFO.certificatesUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            sendTelegramActionAlert(
              'Opened Certificates',
              PERSONAL_INFO.certificatesUrl
            )
          }
          className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 bg-cyan-950/60 hover:bg-cyan-950/90 border border-cyan-800/60 px-2.5 py-1 rounded-lg transition-colors group"
        >
          <span>{t('about', 'verifyBtn', 'Verify Certificates')}</span>
          <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
      <div className="space-y-2.5">
        {hackathons.map((h, idx) => (
          <div
            key={idx}
            className="p-3 sm:p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700/80 transition-colors flex items-start justify-between gap-4"
          >
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <h4 className="text-xs font-semibold text-zinc-200">{h.title}</h4>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                  h.badge === 'Trainer'
                    ? 'text-emerald-400 bg-emerald-950/80 border-emerald-700/80 font-semibold'
                    : 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60'
                }`}>
                  {h.badge}
                </span>
              </div>
              <p className="text-xs font-mono text-zinc-400 mb-1">{h.track}</p>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed block">{h.desc}</p>
            </div>
            <a
              href={PERSONAL_INFO.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                sendTelegramActionAlert(
                  `Viewed Credential: ${h.title}`,
                  h.badge
                )
              }
              title="View Certificate / Credential"
              className="p-1.5 text-zinc-500 hover:text-cyan-400 transition-colors shrink-0 mt-1 bg-zinc-950/50 rounded-lg border border-zinc-800/60"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
