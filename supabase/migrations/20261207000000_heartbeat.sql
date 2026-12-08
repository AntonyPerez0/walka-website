-- A mark that the job keeping the database awake leaves each time it runs
-- (.github/workflows/keep-alive.yml).
--
-- A free project is paused when Supabase sees too little "user database
-- activity" in a week. Asking ping() once a day was not enough: the project
-- was paused on 5-6 December 2026 all the same. So the job now also writes:
-- beat() sets the time of the one row in public.heartbeat. A real write, in a
-- transaction that commits, and nothing about anybody.
--
-- What it opens, and no more:
--  - the table holds one row, never more (its key can only be "true"), and
--    the row says only when the job last ran;
--  - the table itself is closed to everybody (row-level security, no policy,
--    no grant): nobody reads it or writes it through the site's key;
--  - beat() is the one way in. A visitor may call it, because the job asks
--    with the public key, as a visitor. It changes that one time and gives
--    it back, and touches nothing else. Whoever calls it too can do no more
--    than make the time later.
--
-- schema_version() stays 1: no program that writes walks needs to know of
-- this. Like every function, beat() is closed until granted below.

create table public.heartbeat (
	id boolean primary key default true check (id),
	beat_at timestamptz not null default now()
);

alter table public.heartbeat enable row level security;
revoke all on public.heartbeat from anon, authenticated, public;

insert into public.heartbeat (id) values (true);

create function public.beat()
returns timestamptz
language sql
volatile
security definer
set search_path = ''
as $$
	insert into public.heartbeat as h (id, beat_at) values (true, now())
		on conflict (id) do update set beat_at = excluded.beat_at
		returning h.beat_at;
$$;

revoke all on function public.beat() from public, anon, authenticated;
grant execute on function public.beat() to anon;
