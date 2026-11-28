SELECT
  current_setting('TIMEZONE')                    AS zona_horaria_bd,
  now()                                          AS fecha_hora_local,
  now() AT TIME ZONE 'UTC'                       AS fecha_hora_utc;