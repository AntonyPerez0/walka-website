-- Which version of the terms of use a person has agreed to, and when.
--
-- The first tick of an account used to say only that the terms had been
-- read. Now it says "I agree to the terms of use", and an account from
-- before that - or from before a later change that needs a new yes - is
-- asked once, on the website, before its pages open. The website knows
-- which version it asks for (src/lib/terms.ts). The database keeps the
-- answer, with its own clock.
--
-- Run this BEFORE the website that asks is published. The website that is
-- there until then does not know these columns, and works on as before.
--
-- Nothing else here depends on them: what an account holds, what it takes,
-- and what Walka sends to it stay as they are for somebody who has not
-- answered yet. schema_version() stays 1: no program that writes walks
-- needs to know of this.

alter table public.profiles
	-- The date of the terms agreed to. Null: never asked, or not answered.
	add column terms_version date,
	-- When: the database's clock, like the other two ticks.
	add column terms_agreed_at timestamptz;

create function public.stamp_terms()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
	-- An agreement is not taken back, and not swapped for an older one. (The
	-- way out of the terms is to delete the account.)
	if tg_op = 'UPDATE' and old.terms_version is not null
		and (new.terms_version is null or new.terms_version <= old.terms_version) then
		new.terms_version := old.terms_version;
		new.terms_agreed_at := old.terms_agreed_at;
	elsif new.terms_version is null then
		new.terms_agreed_at := null;
	else
		-- Nobody agrees to terms that are not written yet: that would answer
		-- every later question before it is asked. (A day of room: it is
		-- tomorrow somewhere already.)
		if new.terms_version < date '2026-12-28' or new.terms_version > (now() at time zone 'UTC')::date + 1 then
			raise exception 'There are no terms of that date.' using errcode = 'check_violation';
		end if;
		new.terms_agreed_at := now();
	end if;
	return new;
end;
$$;

create trigger profiles_terms before insert or update on public.profiles
	for each row execute function public.stamp_terms();

-- a helper for the trigger: nobody calls it
revoke all on function public.stamp_terms() from anon, authenticated, public;
