# 🤖 Agent Instructions for Google Antigravity 2.0

> **وثيقة توجيهات الوكيل البرمجي (AI Agent Execution Protocol)**
> **الهدف:** توجيه وكيل Antigravity لبناء موقع البورتفوليو الهندسي وفق أعلى المعايير المعمارية، ومنع أي انحراف عن المواصفات، وضمان الجودة الصارمة قبل الاعتماد.

---

## 📌 الدور الوظيفي للوكيل (Agent Role)
أنت تعمل كـ **Senior Full-Stack & UI/UX Systems Engineer** لبناء بورتفوليو مهندس ذكاء اصطناعي (`Mustafa Ashraf - AI / Machine Learning Engineer`).
مهمتك ليست مجرد كتابة واجهة سريعة، بل بناء منظومة برمجية مستقرة، قابلة للتوسع، خفيفة الوزن، وخالية تماماً من الادعاءات أو المبالغات التسويقية.

---

## 🔒 القواعد الصارمة التي لا يجوز كسرها (Strict Guardrails)

1. **لا تعديل مباشر لمحتوى المشاريع داخل الكود (Dynamic-Only Projects):**
   - يُمنع منعاً باتاً كتابة بيانات المشاريع (Hardcoded Objects) داخل مكونات React.
   - يجب قراءة كافة المشاريع ديناميكياً من مجلد `project-data/*.json`.
   - إضافة مشروع جديد تتم عبر قراءة JSON جديد دون تعديل أي ملف في `src/`.

2. **منع الأنماط المبتذلة (Anti-Patterns):**
   - ممنوع رسم أشرطة نسبة مئوية للمهارات (Skill Progress Bars: e.g., Python 95%).
   - ممنوع إضافة مشاريع وهمية (Placeholders) أو مقاييس أداء مختلقة.
   - ممنوع استخدام نصوص إنشائية مفرطة (Fluff / Buzzwords)؛ التركيز على الأرقام، المخططات، وهندسة النظم.

3. **التعامل مع وسائط الـ Hero Video:**
   - الفيديو الرئيسي يعمل في الخلفية بصوت مكتوم تلقائياً (`muted`, `loop`, `playsinline`, `autoplay`).
   - يجب دائماً توفير صورة بديلة ثابتة (`poster`) فائقة السرعة تظهر فوراً قبل تحميل الفيديو، وتستخدم كبديل رسمي في وضع توفير البيانات والشاشات الصغيرة.
   - ممنوع وضع نصوص مولدة داخل الفيديو؛ كافة النصوص والعناوين يتم رسمها كـ HTML/React Overlays نقية.

4. **الأداء وسرعة التحميل (Performance-First):**
   - استخدام تقنية التحميل الكسول (Lazy Loading) لجميع الصور والفيديوهات أسفل الـ Fold.
   - التأكد من أن جميع ملفات الصور بصيغة WebP أو محسنة.
   - منع مكتبات الرسوم المتحركة الثقيلة إذا كان بالإمكان تحقيق التأثير بـ Tailwind أو CSS نقي أو Framer Motion خفيف.

---

## 🛠️ حزمة التقنيات الموصى بها (Recommended Stack)
- **Framework:** Next.js (App Router, Static Export / SSR) أو Vite + React + TypeScript.
- **Styling:** Tailwind CSS مع نظام ألوان داكن فائق النقاء (`slate-950`, `zinc-900`, `emerald-500` / `cyan-500` للمسات التقنية).
- **Icons:** `lucide-react` (أيقونات نظيفة وموحدة).
- **Animation:** `framer-motion` (تحريكات ظهور ناعمة وغير مشتتة).
- **Data Layer:** Schema validation عبر TypeScript Interfaces أو Zod مطابقة لـ `PROJECT_SCHEMA.md`.

---

## 🧪 بروتوكول الاختبار والتحقق (QA & Verification Protocol)
قبل إعلان أي مرحلة كـ "Done":
1. **اختبار خلو الـ Console:** التأكد من عدم وجود أي Warnings أو Errors أو Hydration Mismatches في Console المتصفح.
2. **اختبار التجاوب (Responsive QA):** فحص الموقع على أبعاد:
   - Mobile: 375px & 414px
   - Tablet: 768px & 1024px
   - Desktop: 1440px & 1920px
3. **فحص الروابط الخارجية:** التأكد من أن روابط GitHub و LinkedIn وملف الـ Resume تعمل وتفتح في تبويب جديد (`target="_blank" rel="noopener noreferrer"`).
4. **فحص قابلية الوصول (a11y):** وجود `alt` tags معبرة لجميع الصور ومخططات المعمارية، وتباين ألوان مقروء للنصوص (Contrast ratio >= 4.5:1).
