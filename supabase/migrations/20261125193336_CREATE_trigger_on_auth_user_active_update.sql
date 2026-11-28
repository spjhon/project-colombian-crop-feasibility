-- Trigger que se dispara al actualizar is_active
CREATE TRIGGER on_auth_user_active_update
  AFTER UPDATE OF is_active ON public.service_users
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_user_active_status();