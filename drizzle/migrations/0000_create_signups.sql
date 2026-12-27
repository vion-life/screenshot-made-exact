CREATE TABLE public.signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  kind text NOT NULL CHECK (kind IN ('waitlist', 'ranger', 'city', 'partner')),
  message text CHECK (char_length(message) <= 1000),
  lang text NOT NULL DEFAULT 'nl' CHECK (lang IN ('nl', 'fr', 'en'))
);
-- Visitors never touch this table directly: only the site's server code writes to it.
GRANT ALL ON public.signups TO service_role;
ALTER TABLE public.signups ENABLE ROW LEVEL SECURITY;
CREATE INDEX signups_created_at_idx ON public.signups (created_at DESC);