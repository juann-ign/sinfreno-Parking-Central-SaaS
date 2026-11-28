# Demo por invitación en Render y Neon

El sitio público muestra el login. Para operar, cada visitante necesita su propia cuenta **OPERADOR**. El responsable conserva el SUPERADMIN y el ADMIN y desactiva la cuenta del invitado al terminar la visita. La ficha de estado indica qué operaciones se comprobaron en la instalación pública. [Abrir Sinfreno](https://sinfreno-demo-web.onrender.com) · [Salud de la API](https://sinfreno-demo-api.onrender.com/) · [Estado y resultados](recovery/ESTADO_ACTUAL.md)

| Componente | Configuración versionada |
| --- | --- |
| Sitio | Render Static Site, raíz `frontend`, Node 22.23.3, `npm ci && npm run build`, salida `dist`. El rewrite de `/*` a `/index.html` permite abrir o recargar una ruta de React. |
| API | Render Web Service Docker **Free** en Virginia, un worker y una instancia. Construye desde `backend/Dockerfile` con las dependencias de producción. Al iniciar ejecuta Alembic y luego escucha en `0.0.0.0:$PORT` (8000 local). El health check es `GET /`. |
| Datos | Neon Free, proyecto `sinfreno-demo`, rama `production`, base `sinfreno`, PostgreSQL 15 en Virginia. API, Alembic, bootstrap y respaldo usan conexión directa con TLS. Las operaciones y la auditoría persistente quedan en PostgreSQL. El archivo de log del contenedor es efímero. |

El Blueprint contiene los servicios existentes `sinfreno-demo-web` y `sinfreno-demo-api`. El titular observó ambos **Live** en Render sobre `663c3f4b5321a4c848586b1a38f2850b4fa5822d`. Los cambios posteriores de documentación se identifican por separado en la ficha de estado. [Código desplegado](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/commit/663c3f4b5321a4c848586b1a38f2850b4fa5822d) · [CI del candidato](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45869435818) · [Blueprint](../render.yaml)

Para repetir la validación de estructura, usar `render blueprints validate render.yaml` (CLI 2.7 o posterior) o el esquema JSON oficial. En Quality, el job de frontend compila tanto la versión habitual como el Static Site con un origen sintético. El job de imágenes conserva el ensayo de Compose/mTLS y también arranca la API en el perfil Render contra PostgreSQL 15 con TLS, en una red privada del runner. [Esquema del proveedor](https://render.com/schema/render.yaml.json) · [Workflow reproducible](../.github/workflows/quality.yml) · [Ensayo de la imagen](../scripts/test-render-runtime.sh)

<a id="autorizar-el-primer-despliegue-en-b2"></a>

## Operar el despliegue existente

1. Abrir los dos servicios del Blueprint de Sinfreno. Antes de cambiar un despliegue, comprobar el SHA de la rama de release con `node scripts/verify-render-candidate.mjs SHA_COMPLETO` y revisar el saldo Free del workspace en **Billing / Usage**. [Verificador](../scripts/verify-render-candidate.mjs) · [Consumo en Render](https://render.com/docs/free)
2. En **sinfreno-demo-api → Environment**, definir `CORS_ORIGINS` con el valor JSON exacto `["https://sinfreno-demo-web.onrender.com"]`. Si cambia el dominio en el futuro, copiar el nuevo origen HTTPS del Static Site desde el Dashboard. La lista debe contener el origen completo, sin barra final, antes de iniciar la API.
3. Verificar en privado que `DATABASE_URL` corresponda a **Neon → sinfreno-demo → production → sinfreno → Connect**, con pooling apagado, `sslmode=verify-full` y `channel_binding=require` cuando Neon lo incluya. El cliente verifica nombre y cadena del servidor. El pool por worker tiene tres conexiones y una adicional de margen. `pool_pre_ping` comprueba la conexión al retirarla del pool. [Conexión segura de Neon](https://neon.com/docs/connect/connect-securely)
4. Después de una corrección de configuración, desplegar el SHA aprobado en la API existente y comprobar el JSON de salud. Si el despliegue del sitio quedó cancelado, usar **Manual sync** en el Blueprint existente. Revisar su plan y los eventos de ambos servicios. El sitio compila `VITE_BACKEND_URL` con la `RENDER_EXTERNAL_URL` pública de la API; comprobar el valor `https://sinfreno-demo-api.onrender.com` y el SHA servido antes de comunicar el resultado. [Variables de Render](https://render.com/docs/environment-variables) · [Despliegues](https://render.com/docs/deploys)

### Incidencia de CORS del primer despliegue

En el primer intento, `CORS_ORIGINS=[]` detuvo la validación de producción antes de que Alembic pudiera aplicar migraciones. Render canceló la creación del Static Site. El titular corrigió el valor en **Environment** de la API a `["https://sinfreno-demo-web.onrender.com"]`, desplegó nuevamente el backend y ejecutó **Manual sync** en el mismo Blueprint. Así se completó el frontend. La receta anterior incorpora el orden que resolvió la incidencia.

### Variables por servicio

| Servicio | Variable | Origen |
| --- | --- | --- |
| API | `APP_ENV=production`, `INSTALL_DEV=false`, `AUTH_RATE_LIMIT_ENABLED=true` | Blueprint. Render aporta `RENDER=true` y `PORT`. |
| API | `DATABASE_URL` | DSN directa de Neon, introducida por canal privado en el entorno de la API. |
| API | `CORS_ORIGINS` | Array JSON con el origen público del sitio mostrado arriba. |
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
docker run --rm -it --env PGSSLROOTCERT=/etc/ssl/certs/ca-certificates.crt --env-file .recovery/render-neon.private.env sinfreno-bootstrap:local python -m scripts.bootstrap_owner --email $correoPropietario --confirm-database $nombreBaseDemo --confirm-new-install
```

El comando muestra dos prompts privados de contraseña y sólo permite el alta inicial sobre una base sin usuarios. Entrar al sitio como SUPERADMIN, aprovisionar empresa/sede/ADMIN y salir. Desde el ADMIN, crear un OPERADOR por invitación con ingreso, salida y ocupación. Abrir un turno y preparar dos estadías ficticias. El alta de cuentas se realiza dentro de esos paneles autenticados. El seed productivo permanece bloqueado.

## Cómo responde la demo

- **Acceso público al login.** FastAPI limita login y discovery antes de consultar usuarios o verificar contraseñas. Por defecto, en una ventana móvil de 60 segundos admite **6 intentos de login por dirección y 30 en total**, **12 discovery por dirección y 90 en total**, y dos verificaciones de login simultáneas. Se ajusta con `AUTH_RATE_WINDOW_SECONDS`, `AUTH_LOGIN_PER_ACCOUNT`, `AUTH_LOGIN_TOTAL`, `AUTH_DISCOVERY_PER_ACCOUNT` y `AUTH_DISCOVERY_TOTAL`. El 429 indica los segundos de espera en español y en `Retry-After`, visible desde el sitio mediante CORS.
- **Alcance del límite.** Cada ruta conserva un número acotado de marcas de tiempo y una identidad derivada del correo con HMAC y clave efímera. Los intentos denegados no prolongan la ventana. Dos personas que usen el mismo correo comparten su cupo, incluso si alguien intenta ingresar con una clave incorrecta. Cuando se consume el cupo global, todas las cuentas esperan en esa ruta hasta que vence el intento más antiguo. Los contadores se reinician con el proceso. La aplicación ignora las cabeceras de IP para esta decisión.
- **HTTPS y WebSocket.** Render termina TLS en su borde. En este perfil Uvicorn ignora las cabeceras reenviadas y la API atiende rutas canónicas. CORS permite el origen explícito del sitio y WSS comprueba el Origin y autentica la sesión. La alternativa en VPS exige un certificado mTLS en Caddy antes de mostrar el sitio. [Red y puertos de Render](https://render.com/docs/web-services) · [Variante Compose/mTLS](deployment.md#primer-acceso-por-invitación)
- **Primera visita después del reposo.** La UI informa que está activando la demo. Comparte una lectura de salud entre login, discovery y recuperación de sesión. Si recibe un error transitorio o HTML de espera, puede hacer un segundo GET. El formulario de login se envía una sola vez. Un 401 indica credenciales rechazadas, un 429 indica cuándo volver a intentar y la indisponibilidad conserva la posibilidad de reintento. La activación responde a la visita del usuario. [Suspensión en Free](https://render.com/docs/free#spinning-down-on-idle)

## Aceptación desde otra red

Registrar junto al SHA, las dos URLs y la fecha el resultado observado de cada paso. El login público se puede verificar antes del alta del primer propietario. La aceptación operativa requiere las dos sesiones con permisos distintos.

1. Abrir el Static Site tras reposo. Con teclado, ingresar, recargar una ruta de React, recuperar la sesión y salir. Revisar los estados de activación y espera.
2. Comprobar el origen exacto de las solicitudes y el WSS autenticado entre dos sesiones. Un origen ajeno debe quedar fuera de CORS y WSS. Verificar el 429 y `Retry-After` en ambas rutas con cuentas ficticias y pocos intentos, respetar la espera y confirmar recuperación. Los clientes independientes cuentan por identidad.
3. Comprobar ingreso, cotización, cobro, recuperación del comprobante/PDF y actualización entre puestos. Verificar que el OPERADOR no acceda a funciones privadas. Después de reiniciar la API y reactivar PostgreSQL, comprobar la misma operación persistida.

## Actualización y recuperación

Mantener `autoDeployTrigger: off` al comienzo. Para cada actualización verificar Quality del SHA, respaldar antes de migraciones y desplegar el mismo commit en ambos servicios. Si se adopta `checksPass` después de B2, conservar la verificación propia: Render también acepta conclusiones `neutral` y `skipped`. [Reglas de CI de Render](https://render.com/docs/deploys#integrating-with-ci)

Desde una terminal privada con herramientas PostgreSQL de la versión de la base o posterior:

1. Crear una entrada de servicio libpq `sinfreno_backup` con el host directo, nombre de base y usuario del origen, `sslmode=verify-full` y el bundle CA de la estación. Usar un archivo de servicios y otro de contraseñas privados (`PGSERVICEFILE`, `PGPASSFILE`). Desde una carpeta privada fuera del repo, ejecutar `pg_dump --dbname="service=sinfreno_backup" --format=custom --file=sinfreno.dump`. Conservar el respaldo cifrado. Comprobar su índice con `pg_restore --list sinfreno.dump`.
2. Para restaurar, preparar una entrada privada de servicio libpq llamada `sinfreno_restore` con el host, usuario, base y TLS del **destino nuevo y vacío**. Usar `PGSERVICEFILE` y `PGPASSFILE` privados. Verificar la identidad con `psql "service=sinfreno_restore" -c "select current_database(), current_user"`. Ejecutar `pg_restore --exit-on-error --no-owner --no-acl --dbname="service=sinfreno_restore" sinfreno.dump`.
3. Comparar versión Alembic, usuarios, estadías y caja y probar el circuito antes de cambiar la conexión de la API. Ante una migración fallida, conservar el origen y comprobar compatibilidad de esquema antes de volver a una imagen anterior. [Respaldo y restauración en Neon](https://neon.com/docs/manage/backup-pg-dump)
