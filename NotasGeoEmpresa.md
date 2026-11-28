# NOTAS Geo Empresa - Crop Feasibility

## CLI Commands I Use Frequently

Mandar las migraciones de local a la nube linkeada de supabase: `pnpx supabase db push --remote`

Local Types Generation: `pnpx supabase gen types typescript > src/types/database.types.ts` y luego `pnpx oxfmt src/types/database.types.ts`

To link with established env: `pnpx supabase link --project-ref lyktizihszlbmzzjrqye`

ver que falta por actualizar: `pnpm update --interactive --latest`, este permite no solo ver sino tambien instalar
tambien ver que falta por actualizar: `pnpm outdated`
Actualizar dependencias: `pnpm add next@latest react@latest react-dom@latest`
Actualizar tipos de React (obligatorio para TS): `pnpm add -D @types/react@latest @types/react-dom@latest @types/node@latest eslint-config-next@latest`
otros especificos para este projecto: `pnpm add @supabase/ssr@latest @supabase/supabase-js@latest`
Actualizar el CLI de supabase: `pnpm update supabase --save-dev`

comando para desplegar funciones edge: `pnpx supabase functions deploy`
Compares local migrations against remote migration history: `pnpx supabase migration list --remote`

## Pendientes

- Arreglar el redireccionamiento del not found
