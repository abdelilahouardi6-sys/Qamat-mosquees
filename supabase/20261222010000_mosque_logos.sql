-- Logo des mosquées, affiché sur l'écran télé.
--
-- Qui peut l'écrire : le responsable de la mosquée (public.mosque_admins) ou l'équipe Qamat (public.app_staff).
-- Lecture publique, par la fonction get_mosque_logo seulement.
-- L'image est gardée ici, réduite par la page logo.html (PNG, JPEG ou WebP, environ 110 Ko au plus).
-- Pas de SVG : il peut contenir du code.
--
-- AUCUNE donnée existante n'est modifiée ni supprimée : une table et deux fonctions.
-- Idempotent (peut être relancé). Dépend de 20261205000000_mosque_admins.sql (is_mosque_admin)
-- et de 20261210000000_mosque_claims.sql (is_app_staff).

create table if not exists public.mosque_logos (
  mosque_key text primary key check (length(mosque_key) between 1 and 120),
  image      text not null check (
    length(image) <= 150000 and image ~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$'),
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);

-- Aucun accès direct : tout passe par les fonctions ci-dessous.
alter table public.mosque_logos enable row level security;
revoke all on public.mosque_logos from anon, authenticated;

create or replace function public.get_mosque_logo(p_mosque_key text)
returns table (image text, updated_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select l.image, l.updated_at from public.mosque_logos l where l.mosque_key = p_mosque_key;
$$;
revoke all on function public.get_mosque_logo(text) from public;
grant execute on function public.get_mosque_logo(text) to anon, authenticated;

-- Enregistrer le logo, ou le retirer avec une image vide.
-- Erreurs (message) : not_signed_in, forbidden, invalid.
create or replace function public.set_mosque_logo(p_mosque_key text, p_image text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_key   text := nullif(btrim(coalesce(p_mosque_key, '')), '');
  v_image text := nullif(btrim(coalesce(p_image, '')), '');
begin
  if auth.uid() is null then
    raise exception 'not_signed_in';
  end if;
  if v_key is null or length(v_key) > 120 then
    raise exception 'invalid';
  end if;
  if not (public.is_app_staff() or public.is_mosque_admin(v_key)) then
    raise exception 'forbidden';
  end if;

  if v_image is null then
    delete from public.mosque_logos where mosque_key = v_key;
    return;
  end if;
  if length(v_image) > 150000 or v_image !~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$' then
    raise exception 'invalid';
  end if;

  insert into public.mosque_logos (mosque_key, image, updated_by, updated_at)
  values (v_key, v_image, auth.uid(), now())
  on conflict (mosque_key) do update
    set image = excluded.image, updated_by = excluded.updated_by, updated_at = excluded.updated_at;
end;
$$;
revoke all on function public.set_mosque_logo(text, text) from public, anon;
grant execute on function public.set_mosque_logo(text, text) to authenticated;
