# 🎬 Hero Video Production Script & Veo 3.1 Prompts

> **المفهوم البصري:** `Data → Intelligence → Systems` (تحول البيانات الخام إلى ذكاء اصطناعي ونظم عصبية متطورة).
> **المدة الإجمالية:** 12 إلى 16 ثانية (مقسمة لمشهدين متصلين).
> **النسبة:** 16:9 (Landscape) | **النمط:** Cinematic, Dark Aesthetic, Minimalist, High Contrast.
> **قاعدة ذهبية:** ممنوع طلب أي نصوص أو كتابة داخل البرومبت؛ النصوص توضع كـ HTML Overlay لاحقاً.

---

## 📽️ المشهد الأول: بيئة البيانات الخام (Scene 1: The Data Universe)
- **المدة:** 6 إلى 8 ثوانٍ.
- **الفكرة:** فضاء مظلم شاسع يحتوي على هياكل بيانات ثلاثية الأبعاد (مصفوفات، جداول عائمة، متجهات خصائص، نقاط إحصائية) تبدأ بالتفكك والتحرك بسلاسة لتتجمع نحو مركز واحد.

### 📝 البرومبت الدقيق لمولد Veo 3.1 (انسخه كما هو):
```text
Cinematic wide establishing shot of an abstract, dark cybernetic space. Floating semi-transparent 3D data matrices, glowing numeric coordinate grids, volumetric statistical scatter plots, and sparse feature vector lattices in deep slate gray and subtle cyan luminescence. Minimalist aesthetic, low visual noise, hyper-detailed depth of field. The floating data tables and matrix points slowly deconstruct, dissolving into smooth, streaming particles of light that accelerate gently toward a central focal point in the distance. Smooth cinematic forward tracking camera, subtle lens flare, 8k resolution, photorealistic volumetric lighting, dark moody background, high contrast, clean engineering aesthetic.
```

### ⚙️ إعدادات التوليد في Flow / Veo 3.1:
- **Aspect Ratio:** `16:9`
- **Duration:** `6s` أو `8s`
- **Motion Intensity:** `Low / Medium` (حركة ناعمة بدون اهتزاز)
- **Camera:** `Slow Forward Dolly / Zoom`

---

## 🔗 مرحلة الربط والاستمرارية (Continuity / Last Frame)
1. بعد توليد المشهد الأول، قم بتحميل الفيديو.
2. التقط بدقة **الإطار الأخير تماماً (Last Frame)** من المشهد الأول واحفظه كصورة باسم: `scene1-last-frame.png`.
3. في Google Flow / Veo 3.1، استخدم هذه الصورة كـ **First Frame** أو كـ **Reference Image** للمشهد الثاني لضمان اتصال المشهدين بنسبة 100% وكأنهما مقطع واحد.

---

## 🧠 المشهد الثاني: النواة العصبية والذكاء (Scene 2: The Neural Core)
- **المدة:** 6 إلى 8 ثوانٍ.
- **الفكرة:** نقطة الالتقاء المركزية تنفجر بهدوء وتتحول إلى نواة ذكاء اصطناعي (AI Core) وشبكة عصبية عميقة متعددة الطبقات (Deep Neural Architecture)، والنبضات الكهربائية تتدفق بين العقد (Synaptic connections)، مع حركة كاميرا تدخل داخل طبقات الشبكة.

### 📝 البرومبت الدقيق للمشهد الثاني (انسخه كما هو):
```text
Seamless continuation from the reference frame. The converging data stream concentrates into a dense, glowing AI neural core. Expanding multi-layered neural network with crystalline nodes and synaptic glowing connections firing rapid, elegant pulses of teal and cyan light. Abstract representation of deep transformer attention heads and interconnected layers. The camera smoothly dives into the neural lattice, moving between interconnected layers of intelligence. Clean dark background, deep obsidian black, sophisticated high-tech ambiance, volumetric light rays, razor-sharp geometric lines, pristine cinematic finish, loopable transition feel.
```

### ⚙️ إعدادات التوليد:
- **Starting Image / Reference:** ارفع صورة `scene1-last-frame.png`
- **Camera:** `Subtle Push-in / Dive into network`

---

## ✂️ مرحلة التجهيز والضغط للموقع (Web Compression)
بعد تحميل المقطعين، يجب دمجهما وضغطهما ليعمل الفيديو بسرعة البرق على الموقع:

### 1. دمج المقطعين:
باستخدام أي برنامج مونتاج بسيط (مثل CapCut أو Premiere أو DaVinci) أو عبر أمر FFmpeg:
- ادمج المشهدين مع انتقال خفيف جداً (Cross Dissolve 0.3s) أو قطع مباشر (Cut).
- تأكد أن الفيديو صامت تماماً (Muted).

### 2. التصدير والصيغ المطلوبة في مجلد `assets/06_hero_video/`:
1. `hero-background.webm` (الحجم المثالي: 2 إلى 5 ميجابايت كحد أقصى).
2. `hero-background.mp4` (نسخة احتياطية).
3. `hero-poster.jpg` (أول إطار من الفيديو بجودة عالية للظهور الفوري قبل التحميل).
4. `hero-mobile-poster.webp` (صورة خلفية للشاشات الصغيرة لتوفير البطارية).

> 💡 **أمر FFmpeg الجاهز للضغط (اختياري إذا أردت استخدامه عبر سطر الأوامر):**
> ```bash
> # تصدير WebM فائق الخفة وعالي الجودة:
> ffmpeg -i merged-hero.mp4 -c:v libvpx-vp9 -crf 30 -b:v 0 -an assets/06_hero_video/hero-background.webm
>
> # استخراج صورة الـ Poster:
> ffmpeg -i merged-hero.mp4 -ss 00:00:01 -vframes 1 assets/06_hero_video/hero-poster.jpg
> ```
