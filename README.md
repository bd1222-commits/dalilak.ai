# دليلك AI – DALILAK AI

منصة عربية متخصصة في اكتشاف أدوات الذكاء الاصطناعي وأدوات الفايب كودينغ والكتب الإلكترونية والبرومبتات الجاهزة، مع لوحة تحكم إدارية محمية ومربوطة بـ Supabase.

## التقنيات المستخدمة
- **Frontend**: Next.js (App Router) + React + TypeScript + Tailwind CSS
- **Database, Auth & Storage**: Supabase (`@supabase/ssr` + PostgreSQL + RLS + Storage)
- **Experience**: Progressive Web App (PWA) + SEO + Google Analytics 4 (اختياري)

## خطوات الربط الفعلي مع Supabase وتشغيل لوحة التحكم
1. أنشئ مشروعاً جديداً على [Supabase](https://supabase.com) وانسخ `Project URL` و`anon public key` إلى ملف `.env.local` (انطلاقاً من `.env.example`).
2. من لوحة Supabase → **SQL Editor**، نفّذ الملفين بالترتيب:
   - [`supabase/schema.sql`](./supabase/schema.sql) (إنشاء الجداول، الدوال، سياسات الحماية RLS، وحاوية الصور `dalilak-media`).
   - [`supabase/seed.sql`](./supabase/seed.sql) (إدخال الأدوات الـ 25، الكتب، البرومبتات، وإعدادات الواجهة ورسالة PWA).
3. أنشئ حساب المدير من **Authentication → Users → Add User** ثم أضفه إلى جدول `public.admin_users`:
   ```sql
   insert into public.admin_users (user_id, email, display_name)
   select id, email, 'مدير المنصة'
   from auth.users
   where email = 'admin@example.com'
   on conflict (user_id) do update set is_active = true;
   ```
4. ادخل إلى لوحة التحكم عبر `/admin/login`.
