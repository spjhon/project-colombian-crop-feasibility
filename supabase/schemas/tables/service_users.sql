-- ==========================================
-- Tabla: service_users (v1.0)
-- ==========================================

CREATE TABLE public.service_users (
    -- Identificadores
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Relación con el usuario de Supabase Auth
    auth_user_id      UUID NOT NULL,

    -- Información personal e identificación
    full_name         TEXT,
    document_type     TEXT NOT NULL DEFAULT 'cedula',
    document_number   TEXT NOT NULL,

    -- Estado maestro
    is_active         BOOLEAN NOT NULL DEFAULT true,

    -- Auditoría
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==========================================
-- FOREIGN KEYS
-- ==========================================

ALTER TABLE public.service_users
    ADD CONSTRAINT service_users_auth_user_id_fkey
    FOREIGN KEY (auth_user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

-- ==========================================
-- CONSTRAINTS
-- ==========================================

-- 1. Unicidad de cuenta Auth (un perfil por usuario auth)
ALTER TABLE public.service_users
    ADD CONSTRAINT service_users_auth_user_id_key UNIQUE (auth_user_id);

-- 2. Unicidad compuesta (tipo + número) para evitar duplicados legales
ALTER TABLE public.service_users
    ADD CONSTRAINT service_users_document_unique UNIQUE (document_type, document_number);

-- 3. Validación de tipos de documento
ALTER TABLE public.service_users
    ADD CONSTRAINT service_users_document_type_check
    CHECK (document_type IN (
        'cedula',
        'cedula_extrangeria',
        'pasaporte',
        'nit',
        'targeta_identidad'
    ));

-- ==========================================
-- ÍNDICES
-- ==========================================

-- Búsqueda por número de identificación
CREATE INDEX IF NOT EXISTS service_users_document_number_idx
    ON public.service_users USING btree (document_number);

-- Búsqueda por estado activo
CREATE INDEX IF NOT EXISTS service_users_is_active_idx
    ON public.service_users USING btree (is_active);

-- Extensión para búsqueda difusa por nombre
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Búsqueda difusa por nombre
CREATE INDEX IF NOT EXISTS service_users_full_name_trgm_idx
    ON public.service_users USING gin (full_name gin_trgm_ops);

-- ==========================================
-- COMENTARIOS DE DOCUMENTACIÓN
-- ==========================================

COMMENT ON TABLE public.service_users IS 'Perfil de identidad de los usuarios del sistema. v1.4';

COMMENT ON COLUMN public.service_users.id IS 'Identificador único del perfil (UUID generado automáticamente).';
COMMENT ON COLUMN public.service_users.auth_user_id IS 'ID del usuario en Supabase Auth (auth.users.id). Relación 1:1 con la cuenta de autenticación.';
COMMENT ON COLUMN public.service_users.full_name IS 'Nombre completo del usuario.';
COMMENT ON COLUMN public.service_users.document_type IS 'Tipo de documento de identidad. Valores permitidos: cedula, cedula_extrangeria, pasaporte, nit, targeta_identidad.';
COMMENT ON COLUMN public.service_users.document_number IS 'Número de documento de identidad. Junto con document_type forma una clave única.';
COMMENT ON COLUMN public.service_users.is_active IS 'Control maestro: false revoca acceso total.';
COMMENT ON COLUMN public.service_users.created_at IS 'Fecha y hora de creación del registro (UTC).';
COMMENT ON COLUMN public.service_users.updated_at IS 'Fecha y hora de la última actualización del registro (UTC).';

-- ==========================================
-- GRANTS
-- ==========================================

-- Permiso para el role authenticated
GRANT SELECT, INSERT, UPDATE, DELETE
    ON TABLE public.service_users
    TO authenticated;

-- Permiso para el service role
GRANT SELECT, INSERT, UPDATE, DELETE
    ON TABLE public.service_users
    TO service_role;

-- ==========================================
-- RLS
-- ==========================================

ALTER TABLE public.service_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own service_user"
    ON public.service_users
    FOR SELECT
    TO authenticated
    USING (auth_user_id = (SELECT auth.uid()));

CREATE POLICY "Users can insert their own service_user"
    ON public.service_users
    FOR INSERT
    TO authenticated
    WITH CHECK (auth_user_id = (SELECT auth.uid()));

CREATE POLICY "Users can update their own service_user"
    ON public.service_users
    FOR UPDATE
    TO authenticated
    USING (auth_user_id = (SELECT auth.uid()))
    WITH CHECK (auth_user_id = (SELECT auth.uid()));

CREATE POLICY "Users can delete their own service_user"
    ON public.service_users
    FOR DELETE
    TO authenticated
    USING (auth_user_id = (SELECT auth.uid()));



-- ==========================================
-- TRIGGERS
-- ==========================================

-- Trigger que se dispara al actualizar is_active
CREATE TRIGGER sync_user_active_status_trigger
AFTER INSERT OR UPDATE OF is_active
ON public.service_users
FOR EACH ROW
EXECUTE FUNCTION public.sync_user_active_status();