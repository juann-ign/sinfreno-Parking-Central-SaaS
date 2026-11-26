# Demo por invitación en Render y Neon

El visitante abre el sitio público e ingresa con su propia cuenta **OPERADOR**. El responsable conserva el SUPERADMIN y el ADMIN, prepara la sucursal ficticia y desactiva el operador al terminar la visita. La versión alojada queda pendiente del bloque B2. [Estado y resultados](recovery/ESTADO_ACTUAL.md) · [Cómo preparar la sucursal](portfolio/DEMO_90S.md#preparar-la-sucursal-de-invitados)

| Componente | Configuración versionada |
| --- | --- |
| Sitio | Render Static Site, raíz `frontend`, Node 22.23.3, `npm ci && npm run build`, salida `dist`. El rewrite de `/*` a `/index.html` permite abrir o recargar una ruta de React. |
| API | Render Web Service Docker **Free** en Virginia, un worker y una instancia. Construye desde `backend/Dockerfile` con las dependencias de producción. Al iniciar ejecuta Alembic y luego escucha en `0.0.0.0:$PORT` (8000 local). El health check es `GET /`. |
| Datos | PostgreSQL en un proyecto **Neon Free exclusivo de la demo**. API, Alembic, bootstrap y respaldo usan conexión directa con TLS. Las operaciones y la auditoría persistente quedan en PostgreSQL. El archivo de log del contenedor es efímero. |

El Blueprint contiene únicamente los dos servicios Render. Sus nombres identifican recursos en el workspace. Los enlaces para los visitantes se obtienen del Dashboard una vez asignados. [Blueprint del repo](../render.yaml) · [Referencia de Render](https://render.com/docs/blueprint-spec) · [Límites de Free](https://render.com/docs/free)

Para repetir la validación de estructura, usar `render blueprints validate render.yaml` (CLI 2.7 o posterior) o el esquema JSON oficial. En Quality, el job de frontend compila tanto la versión habitual como el Static Site con un origen sintético. El job de imágenes conserva el ensayo de Compose/mTLS y también arranca la API en el perfil Render contra PostgreSQL 15 con TLS, en una red privada del runner. [Esquema del proveedor](https://render.com/schema/render.yaml.json) · [Workflow reproducible](../.github/workflows/quality.yml) · [Ensayo de la imagen](../scripts/test-render-runtime.sh)

## Autorizar el primer despliegue en B2

1. **Responsable de la demo.** Confirmar el workspace y los nombres libres o inequívocamente asignados a Sinfreno. En **Billing / Usage**, revisar horas Free compartidas, transferencia y minutos de build disponibles para ambos proyectos. En Neon, confirmar plan Free, proyecto, rama, rol, región y cuota disponible. Conservar los recursos del TP. [Consumo en Render](https://render.com/docs/free) · [Planes de Neon](https://neon.com/docs/introduction/plans)
2. **Responsable del release.** Obtener el SHA completo de `release/mvp-publico-2026-11-26` y verificarlo antes de crear el Blueprint o desplegar. Desde el checkout, ejecutar `node scripts/verify-render-candidate.mjs SHA_COMPLETO`. Consulta el workflow Quality de push de ese SHA y exige `success` para todos sus jobs, incluidos frontend, backend e imágenes. Usar ese mismo SHA en ambos servicios. [Verificador](../scripts/verify-render-candidate.mjs)
3. **Responsable de Neon.** En **Connect**, elegir conexión directa del proyecto de la demo (pooling apagado). En la URL de PostgreSQL usar `sslmode=verify-full` y conservar `channel_binding=require` cuando Neon lo incluya. Introducir `DATABASE_URL` en el formulario privado del Blueprint. El cliente verifica el nombre y la cadena del servidor con la CA del sistema. El pool por worker tiene tres conexiones y una adicional de margen. `pool_pre_ping` reemplaza conexiones caídas al retirarlas del pool. Si se interrumpe una operación ya iniciada, sigue vigente la recuperación de operaciones de Sinfreno. [Conexión segura de Neon](https://neon.com/docs/connect/connect-securely)
4. **Responsable de Render.** En **New → Blueprint**, seleccionar el repo, la rama del candidato y `render.yaml`. Revisar que el plan sólo afecte los dos servicios de la demo y que la API diga **Free**. La creación puede lanzar un primer deploy aunque las actualizaciones automáticas estén desactivadas. Si el SHA de la rama cambió desde el paso 2, verificar el nuevo SHA antes de aplicar. [Blueprints](https://render.com/docs/infrastructure-as-code) · [Despliegues](https://render.com/docs/deploys)
5. **Enlazar los orígenes reales.** `VITE_BACKEND_URL` se obtiene de la variable pública `RENDER_EXTERNAL_URL` de la API al sincronizar el Blueprint. Compararla con la URL HTTPS asignada en el Dashboard. Para `CORS_ORIGINS` ingresar un array JSON con el origen HTTPS real del **Static Site**, sin barra final. Si la primera creación pide ese dato antes de asignar la URL, ingresar temporalmente `[]`: la validación detiene el arranque de la API. En cuanto Render asigne el nombre del sitio, completar el valor en **API → Environment**, guardar y desplegar el SHA aprobado. Verificar o reconstruir el sitio con la URL definitiva de la API. [Variables de Render](https://render.com/docs/environment-variables)

### Variables por servicio

| Servicio | Variable | Origen |
| --- | --- | --- |
| API | `APP_ENV=production`, `INSTALL_DEV=false`, `AUTH_RATE_LIMIT_ENABLED=true` | Blueprint. Render aporta `RENDER=true` y `PORT`. |
| API | `DATABASE_URL`, `CORS_ORIGINS` | Valores privados de configuración del paso anterior. |
| API | `SECRET_KEY` | Render genera la clave al crear el servicio. El responsable la conserva en su gestor privado mientras dure la instalación. |
| Sitio | `VITE_RENDER_DEMO=true`, `VITE_BACKEND_URL` | El bundle contiene sólo configuración pública. API, PDF y WSS derivan del origen HTTPS externo de la API. |
| Sitio | `NODE_VERSION`, `SKIP_INSTALL_DEPS=true` | El Blueprint fija la versión de CI y delega la instalación a `npm ci`. |

### Crear el propietario desde una terminal privada

Esperar a que el despliegue haya aplicado las migraciones y devuelva el JSON de salud. Desde el checkout del SHA aprobado, copiar la plantilla a `.recovery/render-neon.private.env` y completar esa copia en privado. Comprobar `git check-ignore .recovery/render-neon.private.env`. El contexto Docker es exclusivamente `backend`. [Plantilla sin credenciales](../.recovery/render-neon.private.env.example)

Desde la raíz, en PowerShell (sustituir las dos variables de ejemplo):

```powershell
$correoPropietario = '<CORREO_PRIVADO>'
$nombreBaseDemo = '<BASE_CONFIRMADA_EN_NEON>'
docker build --build-arg INSTALL_DEV=false -t sinfreno-bootstrap:local ./backend
docker run --rm -it --env-file .recovery/render-neon.private.env sinfreno-bootstrap:local python -m scripts.bootstrap_owner --email $correoPropietario --confirm-database $nombreBaseDemo --confirm-new-install
```

El comando muestra dos prompts privados de contraseña y sólo permite el alta inicial sobre una base sin usuarios. Entrar al sitio como SUPERADMIN, aprovisionar empresa/sede/ADMIN y salir. Desde el ADMIN, crear un OPERADOR por invitación con ingreso, salida y ocupación. Abrir un turno y preparar dos estadías ficticias. El alta de cuentas se realiza dentro de esos paneles autenticados. El seed productivo permanece bloqueado.

## Cómo responde la demo

- **Acceso público al login.** FastAPI limita login y discovery antes de consultar usuarios o verificar contraseñas. Por defecto, en una ventana móvil de 60 segundos admite **6 intentos de login por dirección y 30 en total**, **12 discovery por dirección y 90 en total**, y dos verificaciones de login simultáneas. Se ajusta con `AUTH_RATE_WINDOW_SECONDS`, `AUTH_LOGIN_PER_ACCOUNT`, `AUTH_LOGIN_TOTAL`, `AUTH_DISCOVERY_PER_ACCOUNT` y `AUTH_DISCOVERY_TOTAL`. El 429 indica los segundos de espera en español y en `Retry-After`, visible desde el sitio mediante CORS.
- **Alcance del límite.** Cada ruta conserva un número acotado de marcas de tiempo y una identidad derivada del correo con HMAC y clave efímera. Los intentos denegados no prolongan la ventana. Dos personas que usen el mismo correo comparten su cupo, incluso si alguien intenta ingresar con una clave incorrecta. Cuando se consume el cupo global, todas las cuentas esperan en esa ruta hasta que vence el intento más antiguo. Los contadores se reinician con el proceso. La aplicación ignora las cabeceras de IP para esta decisión.
- **HTTPS y WebSocket.** Render termina TLS en su borde. En este perfil Uvicorn ignora las cabeceras reenviadas y la API atiende rutas canónicas. CORS permite el origen explícito del sitio y WSS comprueba el Origin y autentica la sesión. La alternativa en VPS exige un certificado mTLS en Caddy antes de mostrar el sitio. [Red y puertos de Render](https://render.com/docs/web-services) · [Variante Compose/mTLS](deployment.md#primer-acceso-por-invitación)
- **Primera visita después del reposo.** La UI informa que está activando la demo. Comparte una lectura de salud entre login, discovery y recuperación de sesión. Si recibe un error transitorio o HTML de espera, puede hacer un segundo GET. El formulario de login se envía una sola vez. Un 401 indica credenciales rechazadas, un 429 indica cuándo volver a intentar y la indisponibilidad conserva la posibilidad de reintento. La activación responde a la visita del usuario. [Suspensión en Free](https://render.com/docs/free#spinning-down-on-idle)

## Aceptación desde otra red

Registrar en la ficha de estado el SHA, las dos URLs públicas comprobadas y la fecha **después** de completar estos pasos en B2.

1. Abrir el Static Site tras reposo. Con teclado, ingresar, recargar una ruta de React, recuperar la sesión y salir. Revisar los estados de activación y espera.
2. Comprobar el origen exacto de las solicitudes y el WSS autenticado entre dos sesiones. Un origen ajeno debe quedar fuera de CORS y WSS. Verificar el 429 y `Retry-After` en ambas rutas con cuentas ficticias y pocos intentos, respetar la espera y confirmar recuperación. Los clientes independientes cuentan por identidad.
3. Comprobar ingreso, cotización, cobro, recuperación del comprobante/PDF y actualización entre puestos. Verificar que el OPERADOR no acceda a funciones privadas. Después de reiniciar la API y reactivar PostgreSQL, comprobar la misma operación persistida.

## Actualización y recuperación

Mantener `autoDeployTrigger: off` al comienzo. Para cada actualización verificar Quality del SHA, respaldar antes de migraciones y desplegar el mismo commit en ambos servicios. Si se adopta `checksPass` después de B2, conservar la verificación propia: Render también acepta conclusiones `neutral` y `skipped`. [Reglas de CI de Render](https://render.com/docs/deploys#integrating-with-ci)

Desde una terminal privada con herramientas PostgreSQL de la versión de la base o posterior:

1. Crear una entrada de servicio libpq `sinfreno_backup` con el host directo, nombre de base y usuario del origen, `sslmode=verify-full` y el bundle CA de la estación. Usar un archivo de servicios y otro de contraseñas privados (`PGSERVICEFILE`, `PGPASSFILE`). Desde una carpeta privada fuera del repo, ejecutar `pg_dump --dbname="service=sinfreno_backup" --format=custom --file=sinfreno.dump`. Conservar el respaldo cifrado. Comprobar su índice con `pg_restore --list sinfreno.dump`.
2. Para restaurar, preparar una entrada privada de servicio libpq llamada `sinfreno_restore` con el host, usuario, base y TLS del **destino nuevo y vacío**. Usar `PGSERVICEFILE` y `PGPASSFILE` privados. Verificar la identidad con `psql "service=sinfreno_restore" -c "select current_database(), current_user"`. Ejecutar `pg_restore --exit-on-error --no-owner --no-acl --dbname="service=sinfreno_restore" sinfreno.dump`.
3. Comparar versión Alembic, usuarios, estadías y caja y probar el circuito antes de cambiar la conexión de la API. Ante una migración fallida, conservar el origen y comprobar compatibilidad de esquema antes de volver a una imagen anterior. [Respaldo y restauración en Neon](https://neon.com/docs/manage/backup-pg-dump)
