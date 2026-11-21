CREATE TABLE public.adoption_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_name text NOT NULL CHECK (char_length(pet_name) BETWEEN 1 AND 100),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 40),
  message text CHECK (message IS NULL OR char_length(message) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.adoption_requests TO anon, authenticated;
GRANT ALL ON public.adoption_requests TO service_role;
ALTER TABLE public.adoption_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send an adoption request" ON public.adoption_requests FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.stray_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location text NOT NULL CHECK (char_length(location) BETWEEN 1 AND 300),
  animal_type text NOT NULL CHECK (animal_type IN ('dog','cat','other')),
  urgency text NOT NULL CHECK (urgency IN ('injured','sick','healthy','puppies_kittens')),
  description text NOT NULL CHECK (char_length(description) BETWEEN 1 AND 2000),
  reporter_name text CHECK (reporter_name IS NULL OR char_length(reporter_name) <= 100),
  reporter_contact text NOT NULL CHECK (char_length(reporter_contact) BETWEEN 3 AND 255),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.stray_reports TO anon, authenticated;
GRANT ALL ON public.stray_reports TO service_role;
ALTER TABLE public.stray_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can report a stray" ON public.stray_reports FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.volunteer_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 40),
  help_with text[] NOT NULL DEFAULT '{}',
  availability text CHECK (availability IS NULL OR char_length(availability) <= 300),
  message text CHECK (message IS NULL OR char_length(message) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.volunteer_signups TO anon, authenticated;
GRANT ALL ON public.volunteer_signups TO service_role;
ALTER TABLE public.volunteer_signups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can sign up to volunteer" ON public.volunteer_signups FOR INSERT TO anon, authenticated WITH CHECK (true);