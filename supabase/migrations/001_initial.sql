-- Tesla TripBook / tesla-travel 初始表结构
-- 在 Supabase Dashboard -> SQL Editor 中执行，或使用 supabase db push

-- 1. 用户扩展表（与 auth.users 一对一，存手机号、昵称）
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  phone text,
  nickname text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 新用户注册时自动插入 profile（支持手机号或邮箱注册）
create or replace function public.handle_new_user()
returns trigger as $$
declare
  suffix text;
begin
  suffix := right(coalesce(trim(new.phone), split_part(new.email, '@', 1)), 4);
  if suffix = '' then suffix := 'user'; end if;
  insert into public.profiles (id, phone, nickname)
  values (
    new.id,
    coalesce(new.phone, new.raw_user_meta_data->>'phone'),
    coalesce(new.raw_user_meta_data->>'nickname', '用户' || suffix)
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

-- 触发器：auth 用户创建时写 profile（手机号/邮箱登录都会创建 auth.users）
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. 行程表
create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  -- 请求参数（与前端 TripRequest 对应）
  request jsonb not null default '{}',
  -- 状态与可见性
  status text not null default 'draft' check (status in ('draft', 'ongoing', 'completed')),
  visibility text not null default 'private' check (visibility in ('private', 'public')),
  -- 攻略内容
  equipment jsonb not null default '[]',
  total_distance_km int not null default 0,
  estimated_electricity_cost int not null default 0,
  estimated_food_cost int not null default 0,
  destination_guide text not null default '',
  constraint request_shape check (
    request ? 'departure' and request ? 'destination' and request ? 'days' and request ? 'preferences'
  )
);

-- 3. 行程推荐点（景点/美食）
create table if not exists public.trip_spots (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references public.trips(id) on delete cascade,
  "order" int not null default 0,
  type text not null check (type in ('scenic', 'food')),
  name text not null,
  description text not null default '',
  location text,
  estimated_cost int,
  arrived_at timestamptz,
  actual_cost int,
  created_at timestamptz default now()
);

create index if not exists idx_trips_user_id on public.trips(user_id);
create index if not exists idx_trips_visibility_status on public.trips(visibility, status);
create index if not exists idx_trip_spots_trip_id on public.trip_spots(trip_id);

-- 4. RLS：仅允许用户读写自己的数据，公开攻略所有人可读
alter table public.profiles enable row level security;
alter table public.trips enable row level security;
alter table public.trip_spots enable row level security;

-- 先删再建，方便重复执行不报错
drop policy if exists "profiles_select_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

drop policy if exists "trips_all_own" on public.trips;
drop policy if exists "trips_select_public" on public.trips;
create policy "trips_all_own" on public.trips for all using (auth.uid() = user_id);
create policy "trips_select_public" on public.trips for select using (
  visibility = 'public' and status = 'completed'
);

drop policy if exists "trip_spots_all_via_trip" on public.trip_spots;
drop policy if exists "trip_spots_select_public_trip" on public.trip_spots;
create policy "trip_spots_all_via_trip" on public.trip_spots for all using (
  exists (
    select 1 from public.trips t
    where t.id = trip_spots.trip_id and t.user_id = auth.uid()
  )
);
create policy "trip_spots_select_public_trip" on public.trip_spots for select using (
  exists (
    select 1 from public.trips t
    where t.id = trip_spots.trip_id and t.visibility = 'public' and t.status = 'completed'
  )
);
