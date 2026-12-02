-- ============================================================================
-- دليلك AI – DALILAK AI
-- PostgreSQL / Supabase Complete Schema & RLS Policies
-- يشمل جداول المحتوى + لوحة الإدارة + إعدادات الموقع + رسالة PWA + التخزين
-- ============================================================================

create extension if not exists "pgcrypto";

-- أنواع الخطط المجانية المعتمدة
do $$ begin
  create type free_plan_type as enum (
    'مجاني بالكامل',
    'خطة مجانية دائمة',
    'تجربة مجانية مؤقتة'
  );
exception
  when duplicate_object then null;
end $$;

-- حالة الحاجة لبطاقة بنكية
do $$ begin
  create type card_requirement_type as enum (
    'لا تحتاج بطاقة بنكية',
    'قد تطلب بطاقة للتحقق',
    'تحتاج بطاقة بنكية'
  );
exception
  when duplicate_object then null;
end $$;

-- ============================================================================
-- 1. جدول المدراء المصرح لهم (مرتبط بـ Supabase Auth)
-- ============================================================================
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- دالة التحقق من صلاحية المدير على مستوى قاعدة البيانات
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
      and is_active = true
  );
$$;

-- ============================================================================
-- 2. جداول المحتوى الرئيسية
-- ============================================================================
create table if not exists public.tool_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_ar text not null,
  description_ar text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.tools (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category_slug text not null references public.tool_categories(slug) on update cascade,
  quick_tags text[] not null default '{}',
  logo_url text,
  short_description_ar text not null,
  detailed_overview_ar text not null,
  free_plan_type free_plan_type not null,
  requires_card card_requirement_type not null default 'لا تحتاج بطاقة بنكية',
  free_plan_limits_ar text not null,
  free_plan_features_ar text[] not null default '{}',
  arabic_support_ar text not null,
  official_url text not null,
  affiliate_url text,
  tutorial_video_url text,
  tutorial_video_note_ar text,
  is_featured boolean not null default false,
  home_order int not null default 0,
  is_sponsored boolean not null default false,
  is_demo_data boolean not null default true,
  last_verified_at date not null default current_date,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.tools add column if not exists logo_url text;
alter table public.tools add column if not exists home_order int not null default 0;

create table if not exists public.ebooks (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ar text not null,
  short_description_ar text not null,
  category_ar text not null,
  cover_theme text not null default 'burgundy',
  cover_image_url text,
  download_url text not null default '',
  pages_label_ar text,
  is_demo_data boolean not null default true,
  is_featured boolean not null default false,
  home_order int not null default 0,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.ebooks add column if not exists home_order int not null default 0;

create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ar text not null,
  short_description_ar text not null,
  recommended_tool text not null,
  recommended_tool_slug text,
  category_ar text not null,
  prompt_text text not null,
  usage_tips_ar text,
  icon_name text default 'sparkles',
  image_url text,
  is_demo_data boolean not null default true,
  is_featured boolean not null default false,
  home_order int not null default 0,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.prompts add column if not exists icon_name text default 'sparkles';
alter table public.prompts add column if not exists image_url text;
alter table public.prompts add column if not exists home_order int not null default 0;

-- ============================================================================
-- 3. إعدادات الموقع العامة وإعدادات رسالة تثبيت PWA
-- ============================================================================
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  site_name_ar text not null default 'دليلك AI',
  site_name_en text not null default 'DALILAK AI',
  site_logo_url text,
  site_description_ar text not null default 'منصة عربية متخصصة في اكتشاف أدوات الذكاء الاصطناعي وأدوات الفايب كودينغ والكتب والبرومبتات الجاهزة.',
  hero_title_ar text not null default 'اكتشف أفضل أدوات الذكاء الاصطناعي في مكان واحد',
  hero_description_ar text not null default 'دليلك لاكتشاف الأدوات التي تساعدك على صناعة المحتوى، وبناء المواقع والتطبيقات، وتطوير أفكارك وتحويلها إلى مشاريع حقيقية.',
  contact_email text default 'contact@dalilak.ai',
  contact_url text default '/contact',
  twitter_url text,
  telegram_url text,
  ga_measurement_id text,
  updated_at timestamptz not null default now()
);

create table if not exists public.pwa_install_settings (
  id int primary key default 1 check (id = 1),
  is_enabled boolean not null default true,
  title_ar text not null default 'دليلك AI على جهازك',
  description_ar text not null default 'ثبّت دليلك AI للوصول السريع إلى أدواتك وبرومبتاتك وكتبك المفضلة.',
  install_button_text_ar text not null default 'تثبيت التطبيق',
  dismiss_button_text_ar text not null default 'لاحقاً',
  delay_seconds int not null default 12 check (delay_seconds >= 0 and delay_seconds <= 300),
  max_impressions int not null default 3 check (max_impressions >= 1 and max_impressions <= 20),
  ios_instructions_ar text not null default 'اضغط على زر المشاركة في Safari، ثم اختر إضافة إلى الشاشة الرئيسية.',
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- 4. سجل النشاطات وإحصائيات الزوار
-- ============================================================================
create table if not exists public.admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_email text not null,
  action text not null,
  entity_type text not null,
  entity_title text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.visitor_events (
  id bigint generated always as identity primary key,
  visitor_id text,
  page_path text not null,
  tool_slug text,
  event_type text not null default 'page_view',
  created_at timestamptz not null default now()
);

alter table public.visitor_events add column if not exists visitor_id text;

-- فهارس الأداء
create index if not exists idx_tools_category_slug on public.tools(category_slug);
create index if not exists idx_tools_featured on public.tools(is_featured);
create index if not exists idx_tools_published on public.tools(is_published);
create index if not exists idx_ebooks_featured on public.ebooks(is_featured);
create index if not exists idx_prompts_featured on public.prompts(is_featured);
create index if not exists idx_visitor_events_created on public.visitor_events(created_at desc);
create index if not exists idx_admin_logs_created on public.admin_activity_logs(created_at desc);

-- ============================================================================
-- 5. صلاحيات الأدوار (GRANTs) وتفعيل Row Level Security (RLS)
-- ============================================================================
grant usage on schema public to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;

grant select on
  public.tool_categories,
  public.tools,
  public.ebooks,
  public.prompts,
  public.site_settings,
  public.pwa_install_settings
to anon, authenticated;

grant insert on public.visitor_events to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

grant select on public.admin_users to authenticated;
grant select, insert, update, delete on
  public.tool_categories,
  public.tools,
  public.ebooks,
  public.prompts,
  public.site_settings,
  public.pwa_install_settings,
  public.admin_activity_logs
to authenticated;
grant select on public.visitor_events to authenticated;

alter table public.admin_users enable row level security;
alter table public.tool_categories enable row level security;
alter table public.tools enable row level security;
alter table public.ebooks enable row level security;
alter table public.prompts enable row level security;
alter table public.site_settings enable row level security;
alter table public.pwa_install_settings enable row level security;
alter table public.admin_activity_logs enable row level security;
alter table public.visitor_events enable row level security;

-- تنظيف السياسات القديمة إن وجدت لإعادة تطبيقها بأمان
drop policy if exists "Admin self read" on public.admin_users;
drop policy if exists "Public read tool_categories" on public.tool_categories;
drop policy if exists "Admin manage tool_categories" on public.tool_categories;
drop policy if exists "Public read published tools" on public.tools;
drop policy if exists "Admin read all tools" on public.tools;
drop policy if exists "Admin manage tools" on public.tools;
drop policy if exists "Public read published ebooks" on public.ebooks;
drop policy if exists "Admin manage ebooks" on public.ebooks;
drop policy if exists "Public read published prompts" on public.prompts;
drop policy if exists "Admin manage prompts" on public.prompts;
drop policy if exists "Public read site_settings" on public.site_settings;
drop policy if exists "Admin manage site_settings" on public.site_settings;
drop policy if exists "Public read pwa_install_settings" on public.pwa_install_settings;
drop policy if exists "Admin manage pwa_install_settings" on public.pwa_install_settings;
drop policy if exists "Admin manage activity logs" on public.admin_activity_logs;
drop policy if exists "Allow anonymous visitor event insert" on public.visitor_events;
drop policy if exists "Admin read visitor events" on public.visitor_events;

-- admin_users: المدير يقرأ صفّه فقط
create policy "Admin self read" on public.admin_users
  for select using (auth.uid() = user_id);

-- tool_categories
create policy "Public read tool_categories" on public.tool_categories
  for select using (true);
create policy "Admin manage tool_categories" on public.tool_categories
  for all using (public.is_admin()) with check (public.is_admin());

-- tools
create policy "Public read published tools" on public.tools
  for select using (is_published = true or public.is_admin());
create policy "Admin manage tools" on public.tools
  for all using (public.is_admin()) with check (public.is_admin());

-- ebooks
create policy "Public read published ebooks" on public.ebooks
  for select using (is_published = true or public.is_admin());
create policy "Admin manage ebooks" on public.ebooks
  for all using (public.is_admin()) with check (public.is_admin());

-- prompts
create policy "Public read published prompts" on public.prompts
  for select using (is_published = true or public.is_admin());
create policy "Admin manage prompts" on public.prompts
  for all using (public.is_admin()) with check (public.is_admin());

-- site_settings
create policy "Public read site_settings" on public.site_settings
  for select using (true);
create policy "Admin manage site_settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- pwa_install_settings
create policy "Public read pwa_install_settings" on public.pwa_install_settings
  for select using (true);
create policy "Admin manage pwa_install_settings" on public.pwa_install_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- admin_activity_logs
create policy "Admin manage activity logs" on public.admin_activity_logs
  for all using (public.is_admin()) with check (public.is_admin());

-- visitor_events
create policy "Allow anonymous visitor event insert" on public.visitor_events
  for insert with check (true);
create policy "Admin read visitor events" on public.visitor_events
  for select using (public.is_admin());

-- ============================================================================
-- 6. حاوية التخزين للملفات والصور (شعارات الأدوات، أغلفة الكتب، صور البرومبتات)
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('dalilak-media', 'dalilak-media', true)
on conflict (id) do nothing;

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
