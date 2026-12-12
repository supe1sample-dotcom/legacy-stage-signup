CREATE TABLE public.activity_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id text NOT NULL,
  participant_name text NOT NULL,
  fields jsonb NOT NULL DEFAULT '{}'::jsonb,
  dedupe_key text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT activity_registrations_unique UNIQUE (activity_id, dedupe_key),
  CONSTRAINT activity_registrations_activity_len CHECK (char_length(activity_id) BETWEEN 1 AND 80),
  CONSTRAINT activity_registrations_name_len CHECK (char_length(participant_name) BETWEEN 1 AND 120),
  CONSTRAINT activity_registrations_dedupe_len CHECK (char_length(dedupe_key) BETWEEN 1 AND 300),
  CONSTRAINT activity_registrations_fields_size CHECK (pg_column_size(fields) <= 8000)
);
GRANT INSERT ON public.activity_registrations TO anon, authenticated;
GRANT ALL ON public.activity_registrations TO service_role;
ALTER TABLE public.activity_registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a registration" ON public.activity_registrations
  FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(participant_name) BETWEEN 1 AND 120 AND char_length(activity_id) BETWEEN 1 AND 80);