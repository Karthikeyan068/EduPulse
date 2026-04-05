-- EduPulse Supabase Schema
-- Reconstructed from frontend queries in:
--   - frontend/src/context/AuthContext.jsx
--   - frontend/src/pages/StudentDashboard.jsx
--   - frontend/src/pages/TeacherDashboard.jsx
--
-- Run this in your Supabase project's SQL Editor.

-- 1. Profiles (extends auth.users)
create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    email text,
    full_name text,
    role text check (role in ('student', 'teacher')),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- 2. Classrooms (created by teachers)
create table if not exists public.classrooms (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references public.profiles(id) on delete cascade,
    name text not null,
    join_code text not null unique,
    created_at timestamptz not null default now()
);

-- 3. Enrollments (students joining classrooms)
create table if not exists public.enrollments (
    id uuid primary key default gen_random_uuid(),
    student_id uuid not null references public.profiles(id) on delete cascade,
    classroom_id uuid not null references public.classrooms(id) on delete cascade,
    created_at timestamptz not null default now(),
    constraint enrollments_student_classroom_unique unique (student_id, classroom_id)
);

-- Helpful indexes for dashboard queries
create index if not exists idx_classrooms_teacher_id on public.classrooms(teacher_id);
create index if not exists idx_classrooms_join_code on public.classrooms(join_code);
create index if not exists idx_enrollments_student_id on public.enrollments(student_id);
create index if not exists idx_enrollments_classroom_id on public.enrollments(classroom_id);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.classrooms enable row level security;
alter table public.enrollments enable row level security;

-- Profiles RLS Policies
-- Authenticated users can read profiles (needed for own profile & student->teacher name join)
create policy "Authenticated users can view profiles"
    on public.profiles for select
    to authenticated
    using (true);

create policy "Users can insert their own profile"
    on public.profiles for insert
    to authenticated
    with check (auth.uid() = id);

create policy "Users can update their own profile"
    on public.profiles for update
    to authenticated
    using (auth.uid() = id)
    with check (auth.uid() = id);

-- Classrooms RLS Policies
-- Authenticated users can read classrooms (needed for join_code lookup and enrolled class list)
create policy "Authenticated users can view classrooms"
    on public.classrooms for select
    to authenticated
    using (true);

create policy "Teachers can create classrooms"
    on public.classrooms for insert
    to authenticated
    with check (
        auth.uid() = teacher_id
        and exists (
            select 1 from public.profiles p
            where p.id = auth.uid() and p.role = 'teacher'
        )
    );

create policy "Teachers can update their own classrooms"
    on public.classrooms for update
    to authenticated
    using (auth.uid() = teacher_id)
    with check (auth.uid() = teacher_id);

create policy "Teachers can delete their own classrooms"
    on public.classrooms for delete
    to authenticated
    using (auth.uid() = teacher_id);

-- Enrollments RLS Policies
create policy "Students and classroom teachers can view enrollments"
    on public.enrollments for select
    to authenticated
    using (
        auth.uid() = student_id
        or exists (
            select 1 from public.classrooms c
            where c.id = enrollments.classroom_id and c.teacher_id = auth.uid()
        )
    );

create policy "Students can enroll themselves"
    on public.enrollments for insert
    to authenticated
    with check (auth.uid() = student_id);

create policy "Students can unenroll themselves"
    on public.enrollments for delete
    to authenticated
    using (auth.uid() = student_id);
