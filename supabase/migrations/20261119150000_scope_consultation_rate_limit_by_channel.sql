ALTER TABLE public.consultation_requests
  ADD COLUMN IF NOT EXISTS submission_channel text NOT NULL DEFAULT 'verify_website';

ALTER TABLE public.consultation_requests
  DROP CONSTRAINT IF EXISTS consultation_requests_submission_channel_check;

ALTER TABLE public.consultation_requests
  ADD CONSTRAINT consultation_requests_submission_channel_check
  CHECK (submission_channel IN ('verify_website', 'cybakong_pi'));

CREATE INDEX IF NOT EXISTS consultation_requests_channel_email_created_at_idx
  ON public.consultation_requests (submission_channel, email, created_at DESC);
