-- SQL Script for Setting Up Supabase Database Tables for Om Ghogare's Portfolio
-- Copy and run this in your Supabase SQL Editor.

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profile Identity
create table if not exists portfolio_profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  bio_summary text not null,
  tagline text not null,
  bio_paragraphs text[] not null,
  stats jsonb not null,
  biography_video_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Technical Skills
create table if not exists portfolio_skills (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  icon text not null,
  skills text[] not null,
  color text not null,
  position integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Work Milestones
create table if not exists portfolio_experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  location text not null,
  role text not null,
  period text not null,
  description text not null,
  points text[] not null,
  tags text[] not null,
  is_current boolean default false,
  position integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Projects Portfolio
create table if not exists portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text not null,
  tags text[] not null,
  icon text not null,
  link text not null,
  github text not null,
  color text not null,
  impact text not null,
  position integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Academic backbone
create table if not exists portfolio_education (
  id uuid primary key default gen_random_uuid(),
  degree text not null,
  institution text not null,
  period text not null,
  score text not null,
  icon text not null,
  position integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Certifications
create table if not exists portfolio_certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  date text not null,
  icon text not null,
  badge text not null,
  position integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Video Reels
create table if not exists portfolio_reels (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  video_url text not null,
  platform text not null, -- 'Instagram', 'YouTube', 'Upload', etc.
  category text not null, -- 'Reels', 'Shorts', 'Promotional', etc.
  thumbnail_url text,
  position integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS (Row Level Security) - Allow PUBLIC read access to everyone
alter table portfolio_profiles enable row level security;
alter table portfolio_skills enable row level security;
alter table portfolio_experiences enable row level security;
alter table portfolio_projects enable row level security;
alter table portfolio_education enable row level security;
alter table portfolio_certifications enable row level security;
alter table portfolio_reels enable row level security;

-- Drop existing policies first so the script is safe to re-run
drop policy if exists "Allow public read" on portfolio_profiles;
drop policy if exists "Allow public read" on portfolio_skills;
drop policy if exists "Allow public read" on portfolio_experiences;
drop policy if exists "Allow public read" on portfolio_projects;
drop policy if exists "Allow public read" on portfolio_education;
drop policy if exists "Allow public read" on portfolio_certifications;
drop policy if exists "Allow public read" on portfolio_reels;

drop policy if exists "Allow all updates" on portfolio_profiles;
drop policy if exists "Allow all updates" on portfolio_skills;
drop policy if exists "Allow all updates" on portfolio_experiences;
drop policy if exists "Allow all updates" on portfolio_projects;
drop policy if exists "Allow all updates" on portfolio_education;
drop policy if exists "Allow all updates" on portfolio_certifications;
drop policy if exists "Allow all updates" on portfolio_reels;

-- Re-create public read policies
create policy "Allow public read" on portfolio_profiles for select using (true);
create policy "Allow public read" on portfolio_skills for select using (true);
create policy "Allow public read" on portfolio_experiences for select using (true);
create policy "Allow public read" on portfolio_projects for select using (true);
create policy "Allow public read" on portfolio_education for select using (true);
create policy "Allow public read" on portfolio_certifications for select using (true);
create policy "Allow public read" on portfolio_reels for select using (true);

-- Re-create write policies (allow all for simple portfolio use)
create policy "Allow all updates" on portfolio_profiles for all using (true) with check (true);
create policy "Allow all updates" on portfolio_skills for all using (true) with check (true);
create policy "Allow all updates" on portfolio_experiences for all using (true) with check (true);
create policy "Allow all updates" on portfolio_projects for all using (true) with check (true);
create policy "Allow all updates" on portfolio_education for all using (true) with check (true);
create policy "Allow all updates" on portfolio_certifications for all using (true) with check (true);
create policy "Allow all updates" on portfolio_reels for all using (true) with check (true);

-- Insert Default Profile Configuration
insert into portfolio_profiles (name, title, bio_summary, tagline, bio_paragraphs, stats, biography_video_url)
values (
  'Om Ghogare', 
  'Content Creator | Reel Creator | Social Media Manager', 
  'Content Creator & Social Media Manager specializing in short-form video reels, organic growth strategies, and premium storytelling.',
  'Bridging the gap between storytelling and audience engagement.',
  array[
    'I am Om Ghogare, a Content Creator and Social Media Manager driven by the challenge of crafting engaging, high-retention short-form video campaigns. My journey is defined by a relentless pursuit of creative storytelling and algorithmic growth.',
    'With hands-on experience in video editing, scriptwriting, and social media analytics, I specialize in producing reels and short videos that capture attention and build active online communities.',
    'Currently, I am driving organic growth and editing high-converting content, helping creators and brands establish a premium, authentic digital presence.'
  ],
  '[
    {"label": "Specialization", "value": "Video Reels", "icon": "Sparkles"},
    {"label": "Organic Growth", "value": "150k+ Reach", "icon": "Globe"},
    {"label": "Editing Tools", "value": "Premiere Pro", "icon": "Code"},
    {"label": "Campaigns", "value": "20+ Shipped", "icon": "Layers"}
  ]'::jsonb,
  ''
) on conflict do nothing;

-- Insert default skills categories
insert into portfolio_skills (title, icon, skills, color, position) values
('Video Production', 'Cpu', array['Adobe Premiere Pro', 'CapCut Pro', 'Color Grading', 'Scriptwriting', 'Sound Design'], 'from-pink-500/20 to-rose-500/20', 0),
('Social Media Strategy', 'Globe', array['Instagram Algorithm', 'YouTube Shorts', 'TikTok Analytics', 'Content Hook Writing'], 'from-blue-500/20 to-cyan-500/20', 1),
('Brand Growth & Analytics', 'Database', array['Audience Retention', 'Engagement Tactics', 'Sponsorship Management', 'Content Calendars'], 'from-purple-500/20 to-pink-500/20', 2);

-- Insert default experiences
insert into portfolio_experiences (company, location, role, period, description, points, tags, is_current, position) values
('Terrasun Media Hub', 'Pune', 'Content Creator Intern', 'Feb 2026 – Present', 'Filming, editing, and scripting short-form video assets for premium consumer brands.', array['Produced, edited, and launched 20+ Instagram Reels, averaging 50k+ organic views per post.', 'Improved average audience retention rates by 25% through customized narrative hooks and audio synchronization.', 'Managed daily content schedules, keeping content aligned with breaking trends and platform updates.'], array['Video Editing', 'Premiere Pro', 'Social Media Analytics', 'Scriptwriting'], true, 0),
('Manasvi Solutions', 'Pune', 'Social Media Assistant', 'Jan 2025 – Mar 2025', 'Managing community interactions and tracking campaign performance metrics.', array['Curated social copy and designed graphic templates, increasing account engagement by 40%.', 'Coordinated brand partnership campaigns, tracking sponsorship click-through rates and ROI.', 'Conducted trend analysis reports weekly, directing creator strategy for Shorts and Reels.'], array['Community Management', 'Canva', 'Instagram Insights', 'Engagement Strategy'], false, 1);

-- Insert default projects
insert into portfolio_projects (title, category, description, tags, icon, link, github, color, impact, position) values
('Viral Brand Launch Campaign', 'Video Production', 'Edited and co-scripted a dynamic brand product launch reel, generating over 150k organic views and 10k shares within the first 72 hours.', array['Video Editing', 'Color Grading', 'Audience Retention Hooks'], 'Sparkles', '#', '#', 'from-pink-500/20 to-rose-500/20', '150k+ Organic Views', 0),
('Creator Accelerator Blueprint', 'Growth Strategy', 'Authored an Instagram organic strategy guide detailing high-engagement hooks, audio timing frameworks, and optimization checklist templates.', array['Algorithm Analytics', 'Instagram Growth', 'SEO Strategy'], 'Layers', '#', '#', 'from-blue-500/20 to-indigo-500/20', '120% Follower Increase', 1);

-- Insert default education
insert into portfolio_education (degree, institution, period, score, icon, position) values
('Bachelor of Computer Applications (BCA)', 'JSPM University', '2023-2026', 'Pursuing', 'GraduationCap', 0),
('Higher Secondary (12th)', 'High School', '2021-2023', '64%', 'BookOpen', 1),
('Secondary School (10th)', 'School', '2019-2021', '95%', 'Award', 2);

-- Insert default certifications
insert into portfolio_certifications (title, issuer, date, icon, badge, position) values
('Advanced Video Editing & Storytelling', 'HubSpot Content Academy', '2025', 'Award', 'Certified', 0);

-- Insert default reels
insert into portfolio_reels (title, description, video_url, platform, category, thumbnail_url, position) values
('Viral Pacing & Sound Design Hook Tutorial', 'Short breakdown explaining how to sync high-energy transitions to viral audio beats to optimize watch time.', 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-34287-large.mp4', 'Instagram', 'Tutorials', null, 0),
('Instagram Algorithm Analytics Breakdown', 'Analyzing audience retention graphs and discussing why the first 3 seconds dictate reel performance.', 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-typing-on-a-computer-keyboard-40049-large.mp4', 'YouTube', 'Analytics', null, 1);


-- 8. Customer Inquiries / Contact Messages
create table if not exists portfolio_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  type text not null,
  message text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for messages
alter table portfolio_messages enable row level security;

-- Drop policies if exist
drop policy if exists "Allow public insert" on portfolio_messages;
drop policy if exists "Allow public read" on portfolio_messages;

-- Create policies (Anyone can insert a contact message; anyone can select/read for dashboard visibility)
create policy "Allow public insert" on portfolio_messages for insert with check (true);
create policy "Allow public read" on portfolio_messages for select using (true);


-- UTILITY: Run this if you are upgrading an existing database
-- ALTER TABLE portfolio_profiles ADD COLUMN IF NOT EXISTS biography_video_url text;


