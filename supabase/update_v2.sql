-- ============================================================================
-- تحديث غير هدّام لقاعدة البيانات الحالية في Supabase
-- 1. يضيف عمود icon_name لجدول البرومبتات
-- 2. يضمن وجود حاوية التخزين dalilak-media وسياسات الرفع للمدير
-- 3. يحدّث أوصاف الأدوات الـ 25 والأيقونات وإزالة الروابط الوهمية دون حذف أي صف
-- ============================================================================

alter table public.prompts add column if not exists icon_name text default 'sparkles';

insert into storage.buckets (id, name, public)
values ('dalilak-media', 'dalilak-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read dalilak media" on storage.objects;
drop policy if exists "Admin upload dalilak media" on storage.objects;
drop policy if exists "Admin update dalilak media" on storage.objects;
drop policy if exists "Admin delete dalilak media" on storage.objects;

create policy "Public read dalilak media" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'dalilak-media');

create policy "Admin upload dalilak media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'dalilak-media' and public.is_admin());

create policy "Admin update dalilak media" on storage.objects
  for update to authenticated
  using (bucket_id = 'dalilak-media' and public.is_admin())
  with check (bucket_id = 'dalilak-media' and public.is_admin());

create policy "Admin delete dalilak media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'dalilak-media' and public.is_admin());

update public.tools set short_description_ar = 'أداة تتيح لك إنشاء المواقع والتطبيقات وتجربة نماذج الذكاء الاصطناعي، بالإضافة إلى توليد الأصوات والتعامل مع تقنيات الذكاء الاصطناعي.', detailed_overview_ar = 'تساعدك Google AI Studio على اختبار نماذج جوجل مباشرة في المتصفح وبناء النماذج الأولية واستخراج مفاتيح الربط البرمجي لمشاريعك.', free_plan_limits_ar = 'توفر طبقة مجانية لتجربة النماذج وبناء النماذج الأولية ضمن حدود طلبات يومية محددة في الموقع الرسمي.', is_demo_data = false where slug = 'google-ai-studio';
update public.tools set short_description_ar = 'أداة تتيح لك بناء مواقع وتطبيقات ويب كاملة بمجرد كتابة وصف فكرتك، مع إمكانية التعديل المباشر والربط بقواعد البيانات.', detailed_overview_ar = 'تتيح Lovable تحويل الأوصاف النصية إلى واجهات وتطبيقات ويب قابلة للتعديل والمزامنة مع GitHub وSupabase.', free_plan_limits_ar = 'تتيح رصيد رسائل مجاني محدود يومياً وشهرياً لبناء وتجربة المشاريع الأولية وفق سياسة المنصة.', is_demo_data = false where slug = 'lovable';
update public.tools set short_description_ar = 'بيئة عمل في المتصفح تتيح لك إنشاء وتشغيل وتعديل تطبيقات الويب والمواقع بسرعة من خلال الأوامر النصية.', detailed_overview_ar = 'تمكنك Bolt.new من كتابة وصف المشروع لتقوم بتجهيز الملفات وتشغيل الموقع ومعاينته وتعديله مباشرة في المتصفح.', free_plan_limits_ar = 'تمنح رصيد استخدام مجاني محدود يناسب تجربة الأفكار وبناء النماذج الأولية.', is_demo_data = false where slug = 'bolt-new';
update public.tools set short_description_ar = 'أداة تساعدك على تصميم وإنشاء واجهات ومكونات المواقع الجاهزة للنسخ والاستخدام انطلاقاً من وصف نصي أو صورة.', detailed_overview_ar = 'تساعد v0 المصممين والمطورين على تحويل الأفكار أو الصور إلى مكونات واجهة React وTailwind CSS جاهزة للاستخدام.', free_plan_limits_ar = 'تتوفر خطة مجانية برصيد شهري محدود لتوليد الواجهات والمكونات.', is_demo_data = false where slug = 'v0';
update public.tools set short_description_ar = 'محرر أكواد يعتمد على الذكاء الاصطناعي لمساعدتك في كتابة الشيفرة البرمجية وتعديل ملفات المشروع وفهم الأخطاء وإصلاحها.', detailed_overview_ar = 'يوفر Cursor محادثة ذكية مع ملفات مشروعك وإكمالاً تلقائياً للأكواد مع القدرة على تنفيذ التعديلات في عدة ملفات.', free_plan_limits_ar = 'يقدم باقة Hobby مجانية بحدود استخدام شهرية محدودة، مع فترة تجربة للمزايا المتقدمة.', is_demo_data = false where slug = 'cursor';
update public.tools set short_description_ar = 'مساعد برمجي يعمل داخل محرر الأكواد لاقتراح الأسطر البرمجية وإكمال الدوال والإجابة عن أسئلة البرمجة أثناء العمل.', detailed_overview_ar = 'يساعدك GitHub Copilot على تسريع كتابة الأكواد وشرح الدوال واكتشاف الأخطاء مباشرة داخل محرر الأكواد.', free_plan_limits_ar = 'تتوفر خطة مجانية بحدود شهرية للإكمالات والمحادثات، مع إتاحة موسعة للطلاب الموثقين.', is_demo_data = false where slug = 'github-copilot';
update public.tools set short_description_ar = 'منصة لحفظ الأكواد البرمجية وإدارة نسخ المشاريع والتعاون عليها، مع إمكانية نشر المواقع البسيطة مجاناً.', detailed_overview_ar = 'يعد GitHub المكان الأساسي لحفظ ملفات المشاريع وتتبع التعديلات وربطها بخدمات الاستضافة والنشر التلقائي.', free_plan_limits_ar = 'يتيح مستودعات عامة وخاصة مجاناً مع حدود لاستخدام التشغيل التلقائي واستضافة GitHub Pages.', is_demo_data = false where slug = 'github';
update public.tools set short_description_ar = 'خدمة لاستضافة ونشر المواقع وتطبيقات الويب بسرعة عالية وحماية مجانية عبر ربطها بمستودع المشروع.', detailed_overview_ar = 'تتيح Cloudflare Pages نشر المواقع مباشرة من GitHub مع شهادة أمان SSL مجانية وتوزيع سريع عبر الشبكة العالمية.', free_plan_limits_ar = 'تقدم خطة مجانية مناسبة للمواقع الشخصية والمشاريع الصغيرة ضمن حدود البناء الشهرية.', is_demo_data = false where slug = 'cloudflare-pages';
update public.tools set short_description_ar = 'منصة لاستضافة ونشر المواقع وتطبيقات الويب الحديثة بسهولة، خاصة مشاريع Next.js وReact، مع معاينة تلقائية لكل تحديث.', detailed_overview_ar = 'تسمح Vercel بنشر تطبيقات الويب خلال دقائق عبر ربط مستودع GitHub مع روابط معاينة فورية.', free_plan_limits_ar = 'باقة Hobby مجانية للاستخدام الشخصي وغير التجاري مع حدود لحجم البيانات والاستخدام.', is_demo_data = false where slug = 'vercel';
update public.tools set short_description_ar = 'منصة لنشر واستضافة المواقع وتطبيقات الويب مباشرة من ملفات المشروع أو GitHub مع إعدادات جاهزة للنطاقات والنماذج.', detailed_overview_ar = 'تساعدك Netlify على نشر موقعك عبر السحب والإفلات أو الربط مع Git خلال دقائق.', free_plan_limits_ar = 'توفر باقة مجانية للمشاريع الأولية بحدود شهرية لدقائق البناء ونقل البيانات.', is_demo_data = false where slug = 'netlify';
update public.tools set short_description_ar = 'منصة توفر قاعدة بيانات PostgreSQL ونظام تسجيل دخول وتخزين ملفات لتشغيل المواقع والتطبيقات بسهولة.', detailed_overview_ar = 'تمنحك Supabase قاعدة بيانات علائقية وإدارة مستخدمين وتخزين صور وملفات مع واجهات برمجية جاهزة.', free_plan_limits_ar = 'تتيح باقة مجانية لعدد محدود من المشاريع النشطة مع سعة تخزين محددة وفق شروط المنصة.', is_demo_data = false where slug = 'supabase';
update public.tools set short_description_ar = 'منصة من جوجل تمنحك قاعدة بيانات ونظام مصادقة مستخدمين واستضافة لتشغيل تطبيقات الويب والهواتف.', detailed_overview_ar = 'تساعد Firebase مطوري الويب وتطبيقات الهواتف على تشغيل قواعد البيانات والمصادقة والإشعارات بسرعة.', free_plan_limits_ar = 'باقة Spark مجانية بحدود استخدام يومية وشهرية، بينما تتطلب الترقية ربط بطاقة دفع عند تجاوز الحدود.', is_demo_data = false where slug = 'firebase';
update public.tools set short_description_ar = 'مساعد ذكاء اصطناعي للمحادثة يساعدك في كتابة النصوص وتلخيص المعلومات وتوليد الأفكار والمساعدة في البرمجة.', detailed_overview_ar = 'يساعد ChatGPT الطلاب وصناع المحتوى والمطورين في صياغة المحتوى وتنظيم الأفكار وحل المشكلات اليومية.', free_plan_limits_ar = 'يتاح مجاناً مع حدود استخدام للنماذج المتقدمة والملفات والصور وفق سياسة الاستخدام.', is_demo_data = false where slug = 'chatgpt';
update public.tools set short_description_ar = 'مساعد ذكاء اصطناعي من جوجل للبحث وكتابة المحتوى وتلخيص المستندات والإجابة عن الأسئلة باللغة العربية وغيرها.', detailed_overview_ar = 'يتميز Gemini بفهم طبيعي للغة العربية وقدرات بحث وتلخيص تساعد في الدراسة وصناعة المحتوى.', free_plan_limits_ar = 'يوفر استخداماً مجانياً عبر حساب جوجل بينما تتطلب المزايا الأعلى اشتراكاً مدفوعاً.', is_demo_data = false where slug = 'gemini';
update public.tools set short_description_ar = 'أداة لإنشاء العروض التقديمية والمستندات والصفحات التعريفية بسرعة انطلاقاً من فكرة أو نص مكتوب.', detailed_overview_ar = 'تحول Gamma أفكارك ومسوداتك النصية إلى شرائح عرض منسقة قابلة للتعديل والمشاركة.', free_plan_limits_ar = 'تمنح رصيد توليد مبدئي محدود في الباقة المجانية مع ظهور شعار المنصة عند التصدير.', is_demo_data = false where slug = 'gamma';
update public.tools set short_description_ar = 'أداة لتصميم واجهات المواقع والتطبيقات والمنشورات وبناء النماذج الأولية مباشرة عبر المتصفح.', detailed_overview_ar = 'تعد Figma أداة عملية لتصميم واجهات المستخدم والهويات البصرية والعمل التشاركي عبر الويب.', free_plan_limits_ar = 'باقة Starter المجانية تتيح العمل الشخصي بحدود على عدد الملفات في الفرق المشتركة.', is_demo_data = false where slug = 'figma';
update public.tools set short_description_ar = 'محرر صور وتصاميم مجاني يعمل مباشرة داخل المتصفح لتعديل الصور وملفات PSD دون الحاجة إلى تثبيت برامج.', detailed_overview_ar = 'يوفر Photopea أدوات تحرير صور وطبقات متقدمة لتصميم الأغلفة والمنشورات مباشرة من المتصفح.', free_plan_limits_ar = 'الاستخدام الأساسي مجاني بالكامل داخل المتصفح ومدعوم بإعلانات جانبية.', is_demo_data = false where slug = 'photopea';
update public.tools set short_description_ar = 'أداة لتحويل الفيديوهات الطويلة إلى مقاطع قصيرة عمودية مناسبة لمنصات Reels وShorts تلقائياً.', detailed_overview_ar = 'تساعد 2short.ai صناع المحتوى على استخراج أبرز اللقطات من فيديوهات يوتيوب وتنسيقها عمودياً.', free_plan_limits_ar = 'تتوفر باقة مجانية بدقائق تحليل شهرية محدودة لتجربة الأداة.', is_demo_data = false where slug = '2short-ai';
update public.tools set short_description_ar = 'أداة لتحويل النصوص المكتوبة إلى تعليق صوتي واقعي باللغة العربية ولغات أخرى للاستخدام في الفيديوهات والمحتوى.', detailed_overview_ar = 'تتيح ElevenLabs إنتاج تعليق صوتي واضح وطبيعي للفيديوهات والكتب الصوتية والمشاريع التعليمية.', free_plan_limits_ar = 'تتيح رصيداً شهرياً محدوداً للأحرف مع قيود على الاستخدام التجاري في الباقة المجانية.', is_demo_data = false where slug = 'elevenlabs';
update public.tools set short_description_ar = 'منصة مفتوحة لاستكشاف وتجربة وتشغيل آلاف نماذج وتطبيقات الذكاء الاصطناعي في النصوص والصور والصوت.', detailed_overview_ar = 'تستضيف Hugging Face نماذج مفتوحة المصدر ومساحات تفاعلية تمكّنك من تجربة أدوات ذكاء اصطناعي متنوعة.', free_plan_limits_ar = 'استكشاف النماذج وتشغيل المساحات الأساسية مجاني، بينما تخضع موارد المعالجة المتقدمة لحدود.', is_demo_data = false where slug = 'hugging-face';
update public.tools set short_description_ar = 'أداة سهلة لإنشاء نماذج التسجيل والاستبيانات واستقبال ردود المستخدمين ومشاركتها أو ربطها بجداول البيانات.', detailed_overview_ar = 'تسمح Tally ببناء نماذج احترافية بأسلوب الكتابة البسيط وتضمينها في المواقع أو مشاركتها عبر رابط.', free_plan_limits_ar = 'تقدم باقة مجانية سخية لمعظم ميزات بناء النماذج والردود الأساسية مع بقاء شعار Tally.', is_demo_data = false where slug = 'tally';
update public.tools set short_description_ar = 'منصة لإدارة القوائم البريدية وإرسال النشرات الإخبارية ورسائل التسويق عبر البريد الإلكتروني لمتابعيك وعملائك.', detailed_overview_ar = 'تساعد Brevo أصحاب المشاريع وصناع المحتوى على جمع المشتركين وإرسال الرسائل المنظمة ومتابعة التفاعل.', free_plan_limits_ar = 'تتوفر خطة مجانية محدودة بعدد الإرسالات اليومية وتخزين جهات الاتصال.', is_demo_data = false where slug = 'brevo';
update public.tools set short_description_ar = 'أداة لربط التطبيقات والخدمات معاً بصرياً لأتمتة المهام المتكررة ونقل البيانات تلقائياً دون كتابة كود.', detailed_overview_ar = 'تتيح Make.com بناء مسارات عمل تلقائية بين النماذج والجداول والبريد والذكاء الاصطناعي لتوفير الوقت.', free_plan_limits_ar = 'تتيح الباقة المجانية عدداً محدوداً من السيناريوهات النشطة والعمليات الشهرية.', is_demo_data = false where slug = 'make-com';
update public.tools set short_description_ar = 'أداة بسيطة لإزالة خلفية الصور تلقائياً خلال ثوانٍ لتجهيز صور المنتجات والتصاميم.', detailed_overview_ar = 'تساعد remove.bg صناع المحتوى والمتاجر في تفريغ صور المنتجات والأشخاص بنقرة واحدة.', free_plan_limits_ar = 'التحميل بدقة المعاينة القياسية متاح مجاناً، بينما تتطلب الصور عالية الدقة رصيداً مدفوعاً.', is_demo_data = false where slug = 'remove-bg';
update public.tools set short_description_ar = 'أداة بصرية لبناء تطبيقات الهواتف والويب بالسحب والإفلات مع إمكانية ربطها بقاعدة البيانات.', detailed_overview_ar = 'تسمح FlutterFlow بتصميم شاشات تطبيقات أندرويد وiOS والويب بصرياً مع ربط مباشر بـ Firebase وSupabase.', free_plan_limits_ar = 'الباقة المجانية مناسبة للتعلم وبناء التطبيقات ومعاينتها، بينما يتطلب تصدير الكود والنشر ترقية مدفوعة.', is_demo_data = false where slug = 'flutterflow';

update public.prompts set icon_name = 'layout', is_demo_data = false where slug = 'landing-page-vibe-coding-ar';
update public.prompts set icon_name = 'video', is_demo_data = false where slug = 'short-video-script-hook';
update public.prompts set icon_name = 'presentation', is_demo_data = false where slug = 'prompt-presentation-outline';
update public.prompts set icon_name = 'database', is_demo_data = false where slug = 'supabase-schema-planner';
update public.prompts set icon_name = 'mail', is_demo_data = false where slug = 'arabic-newsletter-automation';

-- إزالة الروابط الوهمية التي تبدأ بـ # فقط إن وجدت دون مساس بالروابط الحقيقية
update public.ebooks set download_url = '', is_demo_data = false where download_url like '#%';
update public.ebooks set short_description_ar = replace(short_description_ar, ' — نموذج كتاب تجريبي للتصميم.', '.') where short_description_ar like '%نموذج كتاب تجريبي للتصميم%';