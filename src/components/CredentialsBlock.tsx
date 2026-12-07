import React from 'react';
import { ExternalLink, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { PERSONAL_INFO } from '../data/personal';
import { sendTelegramActionAlert } from '../utils/submissionService';

export const CredentialsBlock: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { config } = usePortfolioConfig();
  const activeCertsUrl = config.contact.certificatesUrl || PERSONAL_INFO.certificatesUrl;

  const credentials = isAr
    ? [
        {
          title: 'معهد تكنولوجيا المعلومات (ITI)',
          track: 'مسار الذكاء الاصطناعي وتعلّم الآلة المكثف',
          desc: 'برنامج تطبيقي تنافسي مكثف يركز على التعلم العميق، معماريات المحولات، وبناء مسارات الوكلاء للإنتاج.',
          badge: 'خريج معتمد',
          isTrainer: false,
        },
        {
          title: 'مبادرة رواد مصر الرقمية (DEPI)',
          track: 'مُدرّب الذكاء الاصطناعي وتعلّم الآلة',
          desc: 'تقديم جلسات تدريبية وتطبيقية لدفعات من مهندسي البرمجيات والمطورين ضمن مبادرة وزارة الاتصالات.',
          badge: 'مُدرّب تقني',
          isTrainer: true,
        },
        {
          title: 'المعهد القومي للاتصالات (NTI)',
          track: 'مُدرّب الذكاء الاصطناعي وتعلّم الآلة',
          desc: 'قيادة ورش عمل هندسية منظمة تغطي التعلم العميق العملي، معالجة اللغات الطبيعية، والنشر الإنتاجي.',
          badge: 'مُدرّب تقني',
          isTrainer: true,
        },
        {
          title: 'مراكز إبداع مصر الرقمية (CREATIVA)',
          track: 'مُدرّب ذكاء اصطناعي وتطبيقات هندسية',
          desc: 'تقديم تدريبات متقدمة في معماريات الخدمات المصغرة الحاوية والنشر السحابي لأنظمة الذكاء الاصطناعي.',
          badge: 'مُدرّب تقني',
          isTrainer: true,
        },
        {
          title: 'مركز أورانج الرقمي (ODC)',
          track: 'متأهل للنهائيات في هاكاثون الابتكار بالـ AI',
          desc: 'هندسة نموذج أولي للرؤية الحاسوبية والوكلاء متعددي الوسائط خلال سبرنت تنافسي مدته 48 ساعة.',
          badge: 'متأهل للنهائيات',
          isTrainer: false,
        },
      ]
    : [
        {
          title: 'Information Technology Institute (ITI)',
          track: 'Intensive AI Agents & ML Engineering Track',
          desc: 'Competitive fellowship focused on deep learning, transformer architectures, and production ML pipelines.',
          badge: 'Certified Graduate',
          isTrainer: false,
        },
        {
          title: 'DEPI — Digital Egypt Pioneers Initiative',
          track: 'AI & Machine Learning Trainer',
          desc: "Delivered AI/ML training sessions to cohorts of software engineers as part of Egypt's national digital initiative.",
          badge: 'Trainer',
          isTrainer: true,
        },
        {
          title: 'NTI — National Telecommunications Institute',
          track: 'AI & Machine Learning Trainer',
          desc: 'Conducted structured AI & ML workshops covering practical deep learning, NLP, and production deployment.',
          badge: 'Trainer',
          isTrainer: true,
        },
        {
          title: 'CREATIVA Innovation Hub',
          track: 'AI Trainer & Applied AI Program',
          desc: 'Delivered advanced sessions in containerized microservice architectures and applied enterprise AI systems.',
          badge: 'Trainer',
          isTrainer: true,
        },
        {
          title: 'Orange Digital Center (ODC)',
          track: 'Innovation Hackathon Finalist',
          desc: 'Engineered a computer vision and multimodal agent prototype under a 48-hour competitive sprint deadline.',
          badge: 'Hackathon Finalist',
          isTrainer: false,
        },
      ];

  return (
    <div id="credentials" className="w-full text-start">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-xs font-mono text-zinc-300 flex items-center gap-2 font-semibold">
          <Award className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{t('about', 'fellowshipsTitle', 'Technical Fellowships & AI Trainer Roles')}</span>
        </h3>
        <a
          href={activeCertsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sendTelegramActionAlert('Opened Certificates', activeCertsUrl)}
          className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 bg-cyan-950/60 hover:bg-cyan-950/90 border border-cyan-800/60 px-3.5 py-2 rounded-lg transition-colors group"
        >
          <span>{t('about', 'verifyBtn', 'Verify Certificates')}</span>
          <ExternalLink className="w-3.5 h-3.5 rtl:-scale-x-100 shrink-0" />
        </a>
      </div>

      <div className="space-y-2.5">
        {credentials.map((c, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-zinc-900/45 border border-zinc-800 hover:border-zinc-700/80 transition-colors flex items-start justify-between gap-3"
          >
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h4 className="text-xs sm:text-sm font-semibold text-zinc-100">{c.title}</h4>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                    c.isTrainer
                      ? 'text-emerald-400 bg-emerald-950/80 border-emerald-700/80 font-semibold'
                      : 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60'
                  }`}
                >
                  {c.badge}
                </span>
              </div>
              <p className="text-xs font-mono text-cyan-300/90 mb-1">{c.track}</p>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">{c.desc}</p>
            </div>
            <a
              href={activeCertsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${isAr ? 'عرض شهادة' : 'View certificate for'} ${c.title}`}
              title={isAr ? 'عرض الشهادة' : 'View Certificate'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-zinc-400 hover:text-cyan-300 transition-colors shrink-0 bg-zinc-950/70 rounded-xl border border-zinc-800/80"
            >
              <ExternalLink className="w-4 h-4 rtl:-scale-x-100" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
