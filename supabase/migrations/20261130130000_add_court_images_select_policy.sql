-- Permitir que los administradores consulten las imágenes de las pistas.

DROP POLICY IF EXISTS "Admins can view court images"
ON storage.objects;

CREATE POLICY "Admins can view court images"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'court-images'
  AND (select public.is_admin())
);
