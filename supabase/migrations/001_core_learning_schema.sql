-- English Hub: core learning data schema
-- Apply this migration in the Supabase SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  target_level text not null default 'B1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'گفت‌وگوی جدید',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.chat_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null check (char_length(content) between 1 and 12000),
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  module text not null check (module in ('grammar','vocabulary','reading','listening','writing','speaking')),
  lesson_key text not null,
  score integer check (score between 0 and 100),
  completed_at timestamptz not null default now(),
  unique (user_id, module, lesson_key)
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_key text not null,
  score integer not null check (score between 0 and 100),
  total_questions integer not null check (total_questions > 0),
  correct_answers integer not null check (correct_answers between 0 and total_questions),
  answers jsonb not null default '[]'::jsonb,
  completed_at timestamptz not null default now()
);

create index if not exists chat_conversations_user_updated_idx
  on public.chat_conversations(user_id, updated_at desc);
create index if not exists chat_messages_conversation_created_idx
  on public.chat_messages(conversation_id, created_at);
create index if not exists lesson_completions_user_completed_idx
  on public.lesson_completions(user_id, completed_at desc);
create index if not exists quiz_attempts_user_completed_idx
  on public.quiz_attempts(user_id, completed_at desc);

create or replace function public.handle_new_english_hub_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(nullif(excluded.full_name, ''), profiles.full_name),
        updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_english_hub_user_created on auth.users;
create trigger on_english_hub_user_created
after insert or update of email, raw_user_meta_data on auth.users
for each row execute procedure public.handle_new_english_hub_user();

alter table public.profiles enable row level security;
alter table public.chat_conversations enable row level security;
alter table public.chat_messages enable row level security;
alter table public.lesson_completions enable row level security;
alter table public.quiz_attempts enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users can read own conversations" on public.chat_conversations;
create policy "Users can read own conversations"
  on public.chat_conversations for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own conversations" on public.chat_conversations;
create policy "Users can create own conversations"
  on public.chat_conversations for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own conversations" on public.chat_conversations;
create policy "Users can update own conversations"
  on public.chat_conversations for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own conversations" on public.chat_conversations;
create policy "Users can delete own conversations"
  on public.chat_conversations for delete
  using (auth.uid() = user_id);

drop policy if exists "Users can read own chat messages" on public.chat_messages;
create policy "Users can read own chat messages"
  on public.chat_messages for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own chat messages" on public.chat_messages;
create policy "Users can create own chat messages"
  on public.chat_messages for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.chat_conversations c
      where c.id = conversation_id and c.user_id = auth.uid()
    )
  );

drop policy if exists "Users can delete own chat messages" on public.chat_messages;
create policy "Users can delete own chat messages"
  on public.chat_messages for delete
  using (auth.uid() = user_id);

drop policy if exists "Users can read own lesson completions" on public.lesson_completions;
create policy "Users can read own lesson completions"
  on public.lesson_completions for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own lesson completions" on public.lesson_completions;
create policy "Users can create own lesson completions"
  on public.lesson_completions for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own lesson completions" on public.lesson_completions;
create policy "Users can update own lesson completions"
  on public.lesson_completions for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can read own quiz attempts" on public.quiz_attempts;
create policy "Users can read own quiz attempts"
  on public.quiz_attempts for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own quiz attempts" on public.quiz_attempts;
create policy "Users can create own quiz attempts"
  on public.quiz_attempts for insert
  with check (auth.uid() = user_id);

-- Keep updated_at current when profile rows are edited.
create or replace function public.set_english_hub_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_english_hub_profile_updated_at on public.profiles;
create trigger set_english_hub_profile_updated_at
before update on public.profiles
for each row execute procedure public.set_english_hub_updated_at();
