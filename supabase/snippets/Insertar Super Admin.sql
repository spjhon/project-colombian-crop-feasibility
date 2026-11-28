UPDATE auth.users
SET raw_app_meta_data = jsonb_set(
  COALESCE(raw_app_meta_data, '{}'::jsonb),
  '{is_super_admin}',
  'true'::jsonb
)
WHERE id = '109456df-025e-4945-aee0-7e2e4f9920ec'
  AND COALESCE(raw_app_meta_data->'is_super_admin', 'false'::jsonb) <> 'true'::jsonb;