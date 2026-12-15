-- Natural Vastu Storage Buckets & Access Policies
-- Migration 0003: Public Media Bucket & Private Consultation Documents Bucket

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'public-media',
    'public-media',
    TRUE,
    5242880, -- 5 MB
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml']
  ),
  (
    'consultation-documents',
    'consultation-documents',
    FALSE,
    10485760, -- 10 MB
    ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
  )
ON CONFLICT (id) DO NOTHING;

-- Public media: anyone can read, only active admins can upload/update/delete
CREATE POLICY "Public read public-media"
ON storage.objects FOR SELECT
USING (bucket_id = 'public-media');

CREATE POLICY "Admins manage public-media"
ON storage.objects FOR ALL
USING (bucket_id = 'public-media' AND public.is_active_admin())
WITH CHECK (bucket_id = 'public-media' AND public.is_active_admin());

-- Private consultation documents: strictly active admins via signed URLs (uploads happen via server service role)
CREATE POLICY "Admins read consultation-documents"
ON storage.objects FOR SELECT
USING (bucket_id = 'consultation-documents' AND public.is_active_admin());

CREATE POLICY "Admins delete consultation-documents"
ON storage.objects FOR DELETE
USING (bucket_id = 'consultation-documents' AND public.is_active_admin());
