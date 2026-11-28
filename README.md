# Sinfreno · Gestión de cocheras rotativas

Sinfreno es una aplicación web para cocheras que cobran por tiempo de estadía. El operador registra la patente al entrar y usa el ticket para encontrar el vehículo al salir. Al terminar el turno, el administrador puede ver qué vehículos siguen adentro, cuánto se cobró y cuánto efectivo debería haber en el cajón.

**Demo pública por invitación.** Abrí el sitio de Render para ver el acceso. Para recorrer el mostrador, pedí una cuenta **OPERADOR** al responsable del proyecto. En la solicitud pública de GitHub alcanza con el texto precargado. La entrega se coordina por privado. [Abrir Sinfreno](https://sinfreno-demo-web.onrender.com) · [Solicitar invitación](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/issues/new?title=Solicitud%20de%20invitaci%C3%B3n%20a%20la%20demo&body=Me%20gustar%C3%ADa%20recorrer%20el%20mostrador%20como%20operador.)

[Recorrido](#del-ingreso-al-cierre-de-caja) · [Caso de estudio](docs/portfolio.md) · [Arquitectura](#cómo-está-construido) · [Pruebas](#qué-se-probó) · [Instalación local](#demo-local-en-windows)

![Mostrador de Demo Centro con una patente lista para registrar, selección de vehículo, sector y opción de impresión](docs/portfolio/screenshots/mostrador-operador.png)

*Mostrador de Demo Centro en la instalación local. Los vehículos, los turnos y los importes de las capturas son ficticios.*

## Del ingreso al cierre de caja

1. **Ingresar.** El operador escribe la patente, elige auto, moto o camioneta y confirma el sector. El formulario valida el formato argentino mientras escribe. Con una caja abierta, presionar Enter registra el ingreso. Si activó *Imprimir al registrar en este puesto*, se abre la impresión del ticket.
2. **Cotizar.** Cuando vuelve el cliente, el operador busca por patente, escribe el número de ticket o lee su código de barras. La pantalla muestra el tiempo estacionado, la tarifa aplicada y el importe. En el ejemplo local, los primeros 10 minutos son de cortesía. Pasado ese límite se cobra la primera hora completa y luego fracciones de 15 minutos. La cotización tiene dos minutos de vigencia.
3. **Cobrar.** El operador verifica el pago, selecciona el medio y confirma el importe. El cobro queda asociado a la estadía y al turno. Si falta papel, puede reimprimir el comprobante. También puede recuperar sus comprobantes después de recargar la página.
4. **Cerrar el turno.** El administrador cuenta el efectivo y lo compara con el esperado. En un turno del QA local se registraron **ARS 500 en efectivo y ARS 1.500 por QR**. La recaudación fue de **ARS 2.000** y el arqueo cerró con **ARS 500 en el cajón**. [Ver el detalle de ese turno](docs/portfolio/screenshots/04-caja.png)

### Qué recibe el cliente

| Ticket de ingreso · 58 mm | Comprobante de salida · 80 mm |
| --- | --- |
| <img src="docs/portfolio/screenshots/ticket-ingreso-58mm.png" width="230" alt="Ingreso de DEMO103 con patente, hora y código de barras SF-17"> | <img src="docs/portfolio/screenshots/ticket-salida-80mm.png" width="305" alt="Salida de DEMO005 con duración de 16 minutos y total de ARS 1.500 por QR"> |
| El código identifica la estadía. El número impreso permite buscarla a mano. | El cliente puede leer los horarios, la duración, el medio registrado y el total. |

Son dos estadías distintas de la demo. Ambos comprobantes se pueden imprimir en los dos anchos y descargar en PDF A6. El administrador puede agregar la dirección y el teléfono de la cochera. [Guía de tickets e impresión en La Plata](docs/comprobantes-la-plata.md) · [Galería de pantallas](docs/portfolio/README.md)

## Cómo está construido

```mermaid
flowchart LR
    UI["Mostrador web<br/>React 19 + Vite 7<br/>Render Static Site"]
    API["API en Docker<br/>Python + FastAPI<br/>Render Web Service"]
    DB[("PostgreSQL 15<br/>Neon")]
    UI -->|Ingresos, consultas y cobros| API
    API -->|SQLAlchemy| DB
    API -.->|Avisos por WebSocket| UI
```

La API calcula los importes y verifica los permisos de cada usuario en su sucursal. Cuando otro puesto registra un movimiento, WebSocket avisa al navegador y éste consulta los datos autorizados. La API se conecta a Neon con TLS y aplica las migraciones de Alembic al arrancar. [Despliegue Render + Neon](docs/deployment-render-neon.md) · [Alternativa en servidor propio con Docker Compose y mTLS](docs/deployment.md)

| Situación del negocio | Decisión de ingeniería |
| --- | --- |
| Cambia la tarifa mientras hay un auto estacionado | Cada ingreso nuevo guarda sus reglas. El servidor calcula con valores decimales y confirma el importe cotizado. [Motor de tarifas](backend/app/services/billing.py) |
| La conexión se corta justo después de confirmar un cobro | El navegador conserva el identificador del intento. Al volver, consulta el resultado o reenvía ese mismo pedido. El servidor reconoce la operación y evita duplicarla. [Recuperación de operaciones](backend/app/services/idempotency.py) |
| Otro puesto cobra mientras el administrador cuenta la caja | El cierre verifica el turno y sus totales. Si cambiaron, pide revisarlos y conserva el conteo ingresado. [Lógica de caja](backend/app/services/caja_service.py) |

## Qué se probó

GitHub Actions aprobó tres jobs para `663c3f4`. Se ejecutaron **174 pruebas de backend y 52 de frontend**, sin omisiones, incluidos el límite de intentos, la reactivación del login y la reconexión a PostgreSQL. El job de imágenes comprobó restauración, TLS y arranque de la API en Linux. Los resultados del recorrido sobre las URLs públicas se registran en la ficha de estado. [CI de la versión](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45869435818) · [Estado de la instalación pública](docs/recovery/ESTADO_ACTUAL.md)

### Checkpoint auditado en develop

| Verificación | Evidencia |
| --- | --- |
| **150 pruebas de backend** con PostgreSQL real | Tarifas, permisos por sucursal, operaciones simultáneas y recuperación ante fallos. [Pruebas de la API](backend/tests/) |
| **45 pruebas de frontend** | Sesión, intentos pendientes, validación de patentes y búsqueda por ticket. [Frontend](frontend/README.md) |
| **6 recorridos de punta a punta** en Edge con la API local | Ingreso por teclado, cotización y cobro, reimpresión, permisos y recuperación al perder una respuesta. [Pruebas de navegador](frontend/e2e/disposable-demo.spec.js) |

GitHub Actions también verificó las imágenes, HTTPS/WSS y restauración en `develop` (`4186728`). Los seis recorridos de Edge se ejecutaron localmente sobre la entrega térmica del 18/11. [CI de la base integrada](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668) · [QA de la entrega térmica](docs/recovery/RELEASE_2026-11-15.md)

## Demo local en Windows

Necesitás Git, Node.js 22.12 o posterior y Docker Desktop en modo de contenedores Linux. Para probar el candidato del 26/11 en una instalación nueva, abrí PowerShell y ejecutá lo siguiente.

```powershell
git clone --branch release/mvp-publico-2026-11-26 https://github.com/juann-ign/sinfreno-Parking-Central-SaaS.git sinfreno
cd sinfreno
node scripts/init-release.mjs
```

Levantá la aplicación y cargá los datos ficticios. La primera ejecución descarga y construye las imágenes. El inicializador conserva las claves locales y la carga de datos de ejemplo se puede repetir sin duplicar las operaciones.

```powershell
docker --context desktop-linux compose --env-file .recovery/release.env -p sinfreno-release-20261115 -f docker-compose.release.yml up -d --build --wait --wait-timeout 180
docker --context desktop-linux compose --env-file .recovery/release.env -p sinfreno-release-20261115 -f docker-compose.release.yml exec -T backend python -m app.seed --confirm-disposable release_disposable
```

En tu instalación local, elegí el operador de Demo Centro para recorrer el mostrador o los administradores de Centro y Norte para comparar turnos de distintas sucursales. La guía local identifica las cuentas ficticias que acaba de generar el seed. [Abrir la app local](http://127.0.0.1:15175) · [Cuentas del entorno descartable](docs/deployment.md#desarrollo-y-demo-local) · [Explorar la API local](http://127.0.0.1:18002/docs)

**Una prueba rápida.** Entrá como operador y registrá un auto con una patente libre como `AB123CD`. Cotizalo enseguida para ver la cortesía. En una demo recién sembrada, buscá `DEMO003` para ver una estadía que ya lleva más de una hora. Después entrá como administrador y abrí **Turnos** para revisar el desglose por medio de pago. [Guion de 90 segundos](docs/portfolio/DEMO_90S.md)

<details>
<summary>Detener la demo y volver a abrirla con los mismos datos</summary>

Desde la carpeta del repositorio, usá `stop` al terminar y `start` cuando quieras volver. El volumen conserva las estadías y la caja. Mantené el archivo local `.recovery/release.env` junto con esa instalación.

```powershell
docker --context desktop-linux compose --env-file .recovery/release.env -p sinfreno-release-20261115 -f docker-compose.release.yml stop
docker --context desktop-linux compose --env-file .recovery/release.env -p sinfreno-release-20261115 -f docker-compose.release.yml start
```

</details>

## Alcance del piloto

El circuito actual cubre cocheras rotativas por hora con atención en mostrador. Sinfreno registra el medio de pago y emite un comprobante operativo. La acreditación se verifica en el banco o proveedor de pagos y la factura se emite con el sistema fiscal de la cochera. La impresión y la lectura del código se verificaron sobre muestras digitales. Queda medir la entrega en papel, el tiempo de atención y el aprendizaje del operador en una cochera real.

Para una playa con abonos, tarifas de 12 o 24 horas, reservas, barreras u operación sin conexión hace falta desarrollo adicional. [Alcance comercial y alternativas para el piloto](docs/comprobantes-la-plata.md#cómo-decidir-el-siguiente-desarrollo)
