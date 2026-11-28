-- ==========================================
-- Migración: Sincronizar is_active en INSERT y UPDATE
-- ==========================================

-- 1. Eliminar el trigger anterior (si existe)
DROP TRIGGER IF EXISTS sync_user_active_status_trigger ON public.service_users;

-- 2. Recrear el trigger cubriendo INSERT y UPDATE de is_active
CREATE TRIGGER sync_user_active_status_trigger
AFTER INSERT OR UPDATE OF is_active
ON public.service_users
FOR EACH ROW
EXECUTE FUNCTION public.sync_user_active_status();