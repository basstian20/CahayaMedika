-- Klinik Cahaya Medika — 20270101004533_secure_riwayat_admin_view
--
-- Fix Supabase security advisor errors 0002 (auth_users_exposed) dan
-- 0010 (security_definer_view) pada public.riwayat_perubahan_with_admin.
--
-- Masalah: view di migrasi 0007 berjalan dengan privilege owner (postgres),
-- jadi melewati RLS riwayat_perubahan. Default privileges Supabase juga
-- memberi role anon SELECT pada view itu, sehingga siapa pun yang memegang
-- anon key (yang memang publik di bundle browser) bisa membaca seluruh
-- riwayat perubahan beserta email admin dari auth.users lewat
-- GET /rest/v1/riwayat_perubahan_with_admin.
--
-- Solusi: email admin diambil lewat function SECURITY DEFINER di schema
-- `private` (tidak diekspos ke PostgREST, jadi tidak bisa dipanggil via
-- /rest/v1/rpc). View dibuat ulang dengan security_invoker = true sehingga
-- RLS riwayat_perubahan (hanya role authenticated) berlaku lagi. Nama view
-- dan kolomnya tidak berubah, jadi riwayat.repository.ts tidak perlu diubah.
-- Ref: https://supabase.com/docs/guides/database/database-linter?lint=0002_auth_users_exposed
--
-- Nama file memakai versi timestamp yang tercatat di
-- supabase_migrations.schema_migrations saat migrasi ini diterapkan ke
-- production (1 Jan 2027), supaya history lokal dan remote tidak drift
-- (lihat runbook "Supabase Preview" di Deployment Plan §8).

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.admin_email(p_admin_id uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select u.email::text from auth.users u where u.id = p_admin_id;
$$;

revoke all on function private.admin_email(uuid) from public, anon;
grant execute on function private.admin_email(uuid) to authenticated;

drop view if exists public.riwayat_perubahan_with_admin;

create view public.riwayat_perubahan_with_admin
with (security_invoker = true) as
select
  r.id,
  r.admin_id,
  r.jenis_perubahan,
  r.ringkasan,
  r.created_at,
  private.admin_email(r.admin_id) as admin_email
from public.riwayat_perubahan r;

revoke all on public.riwayat_perubahan_with_admin from public, anon, authenticated;
grant select on public.riwayat_perubahan_with_admin to authenticated;
