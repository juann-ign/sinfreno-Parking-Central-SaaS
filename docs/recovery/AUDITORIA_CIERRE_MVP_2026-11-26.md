# Sinfreno — Auditoría, ruta de lanzamiento y cierre del MVP

**Revisión 2 — 26/11/2026, America/Buenos_Aires.**  
**Destino de esta entrega:** informe actualizado y plan ejecutable.  
**Estado:** auditoría de revisión terminada; cierre de hallazgos y lanzamiento público pendientes.  
**Ruta sugerida en tu PC:** `C:\dev\sinfreno\docs\recovery\AUDITORIA_CIERRE_MVP_2026-11-26.md`.  
**Ruta relativa sugerida en Git:** `docs/recovery/AUDITORIA_CIERRE_MVP_2026-11-26.md`.

Esta ruta es la propuesta para incorporar el archivo al repositorio. Esta entrega
no lo escribió en tu Windows ni hizo un commit. El agente puede copiar el informe
adjunto allí como primer paso y conservar el nombre descargado como origen.

**Revalidación de esta revisión:** develop sigue en 4186728 y la CI 45766285668
permanece aprobada. Se reutiliza la auditoría del mismo árbol; no se afirma una
segunda ejecución completa de todas las pruebas. Fuentes: [S1], [S3].

## 0. Ruta directa para lanzar y cerrar

### 0.1 Punto de partida

El MVP rotativo está implementado y probado. La integración a develop, la
construcción Linux, el ensayo productivo y el QA local documentado ya tienen
evidencia. El siguiente objetivo es una **demo pública utilizable y una versión
documentada**. La auditoría de revisión está completa; sus hallazgos todavía deben
recibir una resolución o un destino explícito.

Hay tres cierres distintos:

| Cierre | Qué lo acredita | Estado al emitir esta revisión |
| --- | --- | --- |
| Auditoría de revisión | Alcance, versión, pruebas, hallazgos, prioridades y límites documentados | TERMINADA. |
| Lanzamiento del MVP de portfolio | URL externa, recorrido real, versión identificada y documentación coherente | PENDIENTE. |
| Preparación comercial de una cochera | Circuito acordado, equipo, pagos, caja, respaldo y contingencia comprobados | PENDIENTE; fuera del lanzamiento de demo. |

El portfolio personal puede avanzar en paralelo. Su existencia y la finalización
de otros tres proyectos no son condiciones para cerrar esta versión de Sinfreno.

### 0.2 Camino crítico y condición para avanzar

| Etapa | Acciones | Responsable principal | Condición de salida |
| --- | --- | --- | --- |
| 0 — Continuidad | Leer este informe, comprobar HEAD/estado local y revisar sólo cambios posteriores al SHA auditado | Agente | Base de trabajo identificada y cambios previos preservados. |
| 1 — Destino y acceso | Fijar host/origen; elegir acceso público protegido o inicialmente restringido; definir cuentas y datos ficticios | Juan aporta accesos/decisión; agente prepara | Destino concreto y estrategia de demo definidos. |
| 2 — Candidato | Resolver validación de altas, protección seleccionada y correcciones pequeñas de entrega; commits/push y CI | Agente | Candidato verificable, sin bloqueos del circuito principal. |
| 3 — Despliegue | Compose productivo, secretos propios, bootstrap privado, aprovisionamiento normal y demo útil | Agente en destino autorizado | URL HTTPS accesible y servicios persistentes. |
| 4 — Aceptación pública | Probar login/F5, ingreso, cotización, cobro, comprobante, dos sesiones, permisos y reinicio | Agente; Juan sólo donde el acceso lo requiera | Checklist público aprobado sobre esa instalación. |
| 5 — Cierre | Actualizar README/caso de estudio, registrar versión, completar acta y asignar pendientes | Agente | MVP lanzado; seguimiento de auditoría cerrado para este alcance. |
| 6 — Portfolio | Armar el sitio y presentar Sinfreno con capturas y enlaces reales | Agente + material de Juan | Ficha de Sinfreno publicada en el portfolio. Puede prepararse antes de la etapa 5. |

**Para empezar:** ejecutar el Prompt A de la sección 12.  
**Para publicar:** ejecutar el Prompt B cuando exista un destino concreto y
autorizado.  
**Para cerrar el seguimiento:** ejecutar el Prompt C y completar el acta de la
sección 13.  
**Para el sitio personal:** usar el Prompt D.

### 0.3 Alcance que se congela

El producto de esta entrega cubre ingreso, búsqueda, cotización, registro de
cobro, comprobantes, caja, permisos y recuperación de respuestas inciertas.
La demo utiliza datos ficticios. El registro de QR/tarjeta no se presenta como
confirmación de un pago bancario.

No forman parte de este cierre: abonos, reservas, topes nuevos, offline, alta
disponibilidad, un entorno automático por visitante, rediseño general ni todos
los posibles procesos de una cochera. Sólo se amplía esta lista si un hallazgo
nuevo demuestra que el circuito comprometido no funciona o expone datos.

Las correcciones pequeñas seleccionadas se limitan a validación de altas,
protección del acceso elegida, seguimiento del log, cierre de sesión del
propietario y presentación vigente. Si una mejora secundaria se vuelve extensa,
se registra como pendiente con causa y se continúa con el camino crítico.

### 0.4 Qué falta recibir para desplegar

- Host y acceso administrativo autorizado.
- Dominio/subdominio u origen elegido y control de DNS, cuando corresponda.
- Decisión de acceso: demo abierta con protección efectiva, o acceso inicial restringido.
- Secretos mediante un canal privado; nunca pegarlos en el informe ni en Git.
- Confirmación del titular sobre credenciales históricas reales, si corresponde revocarlas.

Si falta alguno, el agente completa todo lo independiente y entrega una sola
lista concreta de bloqueos. No sigue intentando un host que no existe ni marca
el despliegue como aprobado. Los preparativos y el material de portfolio pueden
quedar terminados igualmente.

### 0.5 Regla de cierre para evitar auditorías interminables

Una prueba se repite porque cambió el código que cubre, apareció un fallo nuevo
o corresponde al gate final de la entrega. La CI del candidato y el checklist
externo sí son requisitos de cierre. Los resultados históricos se conservan
como evidencia del SHA en que se obtuvieron.

Una mejora menor nueva se documenta en backlog. No reabre por sí sola toda la
auditoría, ni obliga a rehacer etapas SF-01/SF-02A o la integración a develop.

**Se deja de desarrollar esta versión cuando:** el circuito público funciona,
los controles de publicación están comprobados, existe una versión identificable
y cada hallazgo tiene estado/evidencia o seguimiento. Esto cierra el MVP de
portfolio; el piloto comercial conserva su propia lista.

### 0.6 Presupuesto de trabajo

Con host/acceso disponibles, reservar **4–7 horas** para controles, despliegue,
aceptación y documentación de Sinfreno. Son estimaciones de planificación,
condicionadas a los fallos que aparezcan; no incluyen esperas de proveedor/DNS.

El portfolio inicial puede requerir **3–4 horas adicionales** si sus cuatro fichas
tienen material listo. Preparar sus textos e imágenes durante builds/CI permite
solapar parte del trabajo. No comprometer un portfolio completo hoy si todavía
hay que terminar los otros proyectos.

### 0.7 Mapa de archivos de cierre

| Ruta en el repositorio | Situación en el árbol auditado | Uso |
| --- | --- | --- |
| docs/recovery/AUDITORIA_CIERRE_MVP_2026-11-26.md | Propuesta para este archivo; todavía no incorporado por esta entrega | Auditoría detallada, plan y acta de cierre. |
| docs/recovery/ESTADO_ACTUAL.md | Propuesta; crear o actualizar si aparece en cambios posteriores | Una pantalla con SHA, URL, estado, bloqueo y siguiente tarea. |
| docs/recovery/RELEASE_2026-11-15.md | Existente | Historia y evidencia de la recuperación. Conservar checkpoints. |
| docs/deployment.md | Existente | Instalación, actualización y recuperación. |
| docs/portfolio.md | Existente | Caso de estudio con cifras y enlaces vigentes. |
| docs/portfolio/README.md | Existente | Material visual y explicación de capturas. |
| README.md | Existente | Entrada para recruiter/visitante: problema, demo, instalación y límites. |
| deploy/compose.production.yml | Existente | Receta de despliegue público. |
| deploy/production.env | Archivo privado a preparar en el destino; no versionar | Configuración y secretos de la instalación. |

Los archivos propuestos no reemplazan automáticamente documentos que el usuario
ya haya creado. El agente comprueba primero el estado local y conserva el trabajo
previo.

---



**Fecha:** 26/11/2026, America/Buenos_Aires.  
**Responsable del proyecto:** Juan Ignacio Atencio.  
**Repositorio:** https://github.com/juann-ign/sinfreno-Parking-Central-SaaS  
**Rama vigente y predeterminada:** develop.  
**Commit auditado vigente:** 418672889f2ad9b9ce5cfa7b13b17829e8bf0908.  
**Release incorporada:** 422dd94df11e6c04e9723fc8c2be31a90d00261c, de release/portfolio-2026-11-15.  
**CI del commit vigente:** https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668  
**Alcance:** auditoría del repositorio, evidencia de pruebas, producto, operación, despliegue, documentación y preparación de portfolio. Lectura y comprobaciones acotadas; sin cambiar el código, hacer pushes ni desplegar.

## 1. Dictamen y decisión para hoy

**El circuito rotativo del MVP está implementado y cuenta con evidencia suficiente para preparar su publicación. No se encontró una regresión bloqueante nueva que justifique rehacer ingreso, cotización, cobro, caja o recuperación de operaciones.**

El trabajo pendiente se concentra en preparar una instalación pública concreta y una demostración que pueda usar un visitante. La integración a develop **ya está hecha**. Hay evidencia posterior de construcción Linux, backend productivo sin herramientas de desarrollo y QA de navegador. El incidente de espacio/Docker del 11/11 dejó de impedir la validación de la versión; el estado actual del Docker de tu PC no fue comprobado en esta auditoría. Esos ensayos ya aprobados no deben volver a figurar como tareas de desarrollo abiertas.

El estado correcto al cierre de esta auditoría es:

| Hito | Estado | Qué significa |
| --- | --- | --- |
| MVP funcional de estacionamiento rotativo | Implementado y probado en los entornos documentados | Ingreso, búsqueda por patente/ticket, cotización, registro de cobro, comprobantes, caja y permisos. |
| QA de navegador | Ejecutado y documentado el 18/11 sobre el mismo código funcional | Incluye Edge, servicios reales, teclado, dos terminales, recuperación, tamaños de pantalla y comprobantes. No fue repetido en el Windows del usuario durante esta auditoría. |
| CI del develop actual | Aprobada el 26/11 | 150 pruebas backend, 45 frontend, imágenes, migraciones, HTTPS/WSS y respaldo/restauración. |
| Integración de la release a develop | Terminada | Merge con ambos padres conservados; árbol de archivos idéntico al de la release revisada. |
| Demo pública | Sin evidencia de despliegue verificable en el alcance consultado | Falta concretar host, dominio, secretos, acceso de demo y comprobar una URL externa. No se infiere que no existan cuentas de hosting fuera del repositorio. |
| Documentación técnica y caso de estudio | Avanzados | Hay README, despliegue, recuperación, caso de estudio, guía de mostrador, capturas y guion de 90 segundos. Falta cierre de versión pública y coherencia entre checkpoints. |
| Piloto con una cochera real | Pendiente | Tarifario, caja real, excepciones, capacidad, impresora/lector, respaldo externo y contingencia. |
| Portfolio personal | Proyecto separado | Se puede construir usando el material actual de Sinfreno; los otros tres proyectos requieren material propio verificable. |

**Recomendación:** congelar el alcance de la primera versión, cerrar los controles de publicación, desplegar la demo y presentar el trabajo. Reservar los cambios comerciales para un piloto con requisitos reales.

Fuentes: [S1], [S2], [S3], [S4], [S5].

## 2. Qué se auditó y qué no se puede afirmar

### 2.1 Inventario y método

Se inventariaron los **185 archivos versionados** del árbol auditado:

| Área | Archivos | Revisión realizada |
| --- | ---: | --- |
| Backend | 75 | Rutas activas, autenticación, permisos, modelos, reglas de dinero y tiempo, comandos, idempotencia, concurrencia, PDF, seed, bootstrap, migraciones y pruebas. |
| Frontend | 73 | Páginas, componentes operativos, sesión, WebSocket, intentos, helpers, estilos, impresión, accesibilidad por código, E2E y configuración. |
| Documentación y evidencia | 17 | Registros, despliegue, portfolio, guía de mostrador y ocho PNG. |
| Despliegue | 7 | Compose productivo y QA, Caddy y fixture controlado. |
| Scripts raíz | 4 | Entorno, backup, proxy y prueba productiva. |
| Otros | 9 | Workflow, cuatro Compose raíz, README raíz, ignore/configuración y diagrama. |

La revisión profunda se concentró en código propio y rutas realmente utilizadas. Los archivos de dependencias y licencias se revisaron como configuración, inventario y evidencia de auditoría; no se hizo una auditoría del código fuente de cada dependencia externa.

Se inspeccionaron las ocho imágenes de portfolio. La evidencia visual se limita a esas imágenes y a los registros versionados de navegación; no se declara una nueva sesión interactiva sobre la computadora del usuario.

Comprobaciones realizadas en la auditoría inicial del 26/11, reutilizadas en esta revisión del mismo árbol:

- Consulta de ramas, commits, estado de CI y logs de los tres jobs.
- Comparación de árboles Git y verificación del merge a develop.
- Inventario de archivos y referencias de documentación: **11 Markdown; cero rutas relativas rotas** en el chequeo de destinos locales. No equivale a validar todos los anchors o enlaces externos.
- Ejecución de los **45 tests frontend** de helpers/controladores: todos aprobados, sin omisiones.
- Auditoría npm del lock completo del 26/11: **cero avisos conocidos**.
- Inspección del grafo de las **11 migraciones**, con una sola cadena y HEAD bc42ad61837e.
- Reproducción acotada de validación de provisión: el esquema acepta email inválido y contraseña vacía. Fue una comprobación de clases Pydantic, sin una nueva petición contra PostgreSQL ni una instalación completa del runtime backend.

### 2.2 Límites importantes

No se accedió a un host productivo ni se comprobaron DNS, firewall, una URL pública, credenciales externas activas, impresora física, lector físico, carga real, facturación o una cochera operativa.

No se probaron contraseñas históricas ni se publican sus valores. La auditoría no acredita explotación ni compromiso de ninguna cuenta.

La revisión de la guía comercial identificó alcance y afirmaciones del producto; **no se certifica cumplimiento normativo, fiscal o de habilitación**. La guía contiene referencias que el titular deberá validar para su instalación concreta.

No se modificaron archivos del repositorio ni se ejecutaron migraciones sobre bases del usuario. Los controles de CI se recuperaron de GitHub; no se presenta esa ejecución remota como una instalación productiva realizada por esta auditoría.

## 3. Git: el trabajo ya está en la rama que ve un recruiter

Durante la auditoría se comprobó el nuevo merge:

- develop: **418672889f2ad9b9ce5cfa7b13b17829e8bf0908**.
- Primer padre: 269214416b6bf07d3d5d072a5325eaa8a2995478.
- Segundo padre: 422dd94df11e6c04e9723fc8c2be31a90d00261c.
- Árbol resultante: **06387075573cbf21738741662cb8cdef744074f2**.
- El árbol de la release revisada tiene exactamente el mismo identificador.
- La comparación release → develop no muestra diferencias de archivos.

**La integración conserva ambos historiales y no introdujo cambios funcionales adicionales.** Ya no hace falta repetirla, reconstruir los patches antiguos ni crear otra rama para reunir el mismo código.

El estado inicial de la consulta todavía mostraba el develop anterior; esa observación quedó sustituida por la comprobación del merge y de su CI. Este informe usa el develop nuevo como punto de partida.

Para cerrar la presentación de GitHub quedan tareas de publicación:

1. Actualizar el resumen vigente de continuidad con el merge, su CI y el estado público final.
2. Revisar que el README recomiende el punto de entrada que se va a mantener: develop o una versión etiquetada estable. La receta actual sigue clonando explícitamente la rama release, que funciona pero ya no es necesaria como única forma de obtener el MVP.
3. Después de la verificación pública, crear una versión identificable, por ejemplo una etiqueta de demo, con notas que distingan implementación, pruebas y límites.
4. Añadir el enlace de la demo al README y a la información pública del repositorio cuando exista.
5. Conservar commits por cambios reales. No inflar actividad, cambiar fechas ni reescribir historia para presentar una imagen artificial.

Al inicio de la consulta no había releases publicadas ni PR abiertos. Eso no invalida el merge normal ya realizado ni obliga a crear un PR retrospectivo.

Fuentes: [S1], [S2].

## 4. Evidencia técnica actual, sin mezclar versiones

La CI vigente ejecutó los tres jobs el **26/11/2026**, aproximadamente entre **03:09:51 y 03:12:09 de Argentina**, sobre develop/4186728.

| Verificación | Resultado observado | Procedencia |
| --- | --- | --- |
| Backend contra PostgreSQL | 150 passed, 0 skips; 16 warnings; 29,59 s | Job backend del HEAD. El guard posterior rechaza cero pruebas u omisiones. |
| Migraciones y dependencias Python | Upgrade, pip check, auditorías runtime y dev aprobados | Mismo job del 26/11. |
| Frontend | 45 pass, 0 fail, 0 skipped; lint y build aprobados | Job frontend del HEAD. |
| Auditorías npm | Completa y producción: cero avisos conocidos | Job frontend del 26/11; consulta independiente del lock también sin avisos. |
| Instalación desde checkout limpio | Comprobada en CI | Construcción de imágenes y arranque de servicios descartables. |
| Arranque productivo real | INSTALL_DEV=false, APP_ENV=production, UID 10001, sin pytest/pip-audit | Job de imágenes, con cero usuarios automáticos y seed de demo rechazado. |
| HTTPS/WSS y proxy | Aprobados con CA y hostname verificados | Ensayos locales del runner; incluyen estáticos, fuentes, acceso y PDF. |
| Operaciones productivas | Ingreso, cotización, confirmación, recuperación/replay y caja aprobados | Se comprueba una estadía y un único registro de cobro para el escenario. |
| Backup y restauración | 11 tablas, conteos y hashes coincidentes, origen intacto | Base descartable nueva; no es un backup externo de producción. |
| Navegador | Seis E2E con Edge/API real documentados para la entrega térmica | Ejecución local del 18/11; no incluida en el workflow estándar. |
| Impresión | Estilos print, invocación del navegador, PDF A6 y muestras 58/80 mm | Evidencia digital; no acredita papel, corte o lector físico. |

Los reportes del job productivo declaran explícitamente **publicDeployment:false**. Tener CI verde no significa que ya haya una aplicación disponible en Internet.

La entrega térmica corresponde a 998235f. Entre ese commit y 422dd94 sólo cambiaron README y la imagen principal del mostrador; el código funcional se conserva en el merge actual. Por eso, el QA documentado corresponde al mismo código de producto. El detalle narrativo de QA_2026-11-18 conserva el checkpoint anterior de cuatro E2E; el registro de release agrega la evolución a cinco y seis.

Las auditorías de dependencias sin avisos conocidos no garantizan ausencia de fallos. Las dieciséis advertencias backend no se ocultaron ni se transforman en errores de negocio sin analizar su contenido.

Fuentes: [S3], [S4], [S5], [S6], [S7].

## 5. Estado funcional por módulo

| Módulo | Estado defendible | Límite o condición |
| --- | --- | --- |
| Acceso y sesión | Login, restauración, roles y permisos efectivos desde DB; manejo de respuestas tardías y fallos transitorios | No hay ciclo de recuperación/cambio de contraseña completo. |
| Empresas y sucursales | Aislamiento en lecturas, operaciones y comprobantes | La provisión inicial crea una sede y un sector de 50 plazas. No hay administración completa de sectores/capacidad. |
| Ingreso | Patente, categoría y sector; caja concreta abierta; identidad de intento persistida | El formulario admite los formatos argentinos definidos. El contrato API es más amplio. |
| Búsqueda | Patente parcial, patente exacta y referencia de ticket SF-ID o #ID | La búsqueda por ticket se limita a estadías activas de la sucursal autorizada. |
| Tarifación | Dinero Decimal/NUMERIC; cortesía, primera hora, fracciones, descuentos y redondeo final | No hay abonos, reservas ni topes de 12/24 horas. |
| Reglas históricas | Snapshot al ingresar; datos heredados identificados | No se inventan zonas horarias o reglas pasadas. |
| Cotización | Persistida, con estadía/sucursal/autor, explicación y vencimiento de 120 s | Cotizar no registra un cobro. |
| Confirmación | El servidor confirma la cotización válida y su importe | Registrar QR/tarjeta no acredita una transacción bancaria. |
| Concurrencia | Locks e índices únicos para plaza/patente/caja y confirmaciones | No se ejecutó una prueba de capacidad de un servidor real. |
| Idempotencia | Conserva clave, cuerpo, autor, IDs y decisión durable | No es soporte offline; las acciones requieren servidor. |
| Caja | Turno concreto, desglose por medio, efectivo esperado/contado y diferencia | Fondo inicial cero; sin retiros, gastos, anulaciones ni devoluciones. |
| Actualización entre puestos | WebSocket autenticado y avisos mínimos; lecturas autorizadas | Un worker: la distribución de conexiones vive en memoria. |
| Tickets | Ingreso/salida, Code 128 para referencia, reimpresión y preferencia por puesto | Falta validar modelo físico de ticketera/lector. |
| PDF | Autenticado, no-store, autoescape y rechazo de recursos externos/locales | PDF A6 y papel térmico tienen formatos diferentes. |
| Historial y propios | Consultas según permisos; recuperación de comprobantes propios | Mis comprobantes puede mejorar timeout y estado al paginar. |
| Configuración | Tarifas/reglas y contacto opcional de sucursal | No representa un autoservicio completo de alta de cochera. |

Una diferencia de contrato que conviene documentar: el cierre protege la revisión de totales cuando la petición aporta revision_cierre; la UI actual siempre la envía. El campo sigue siendo opcional en la API por compatibilidad con intentos anteriores. No se recomienda romper esos reintentos para cerrar el lanzamiento.

La validación argentina estricta se hace en el formulario. La API admite 6–10 caracteres alfanuméricos y no cruza el patrón con la categoría. Es una decisión de contrato a unificar si se necesita; no es un bypass de autorización ni una regresión de cobro.

Fuentes: [S8], [S9], [S10], [S11], [S12], [S13].

## 6. Pendientes priorizados para el lanzamiento

No se identificó un P0 funcional nuevo en la revisión. La lista distingue requisitos para publicar, ajustes pequeños y condiciones comerciales.

| ID | Prioridad y alcance | Pendiente | Criterio de cierre |
| --- | --- | --- | --- |
| L-01 | Imprescindible para publicar | Concretar host, dominio/origen, secretos propios y URL externa | Stack productivo accesible por HTTPS; DB privada; recorrido desde otra red aprobado. |
| L-02 | Imprescindible para demo compartida | Definir sucursal ficticia, cuenta visitante limitada y estado inicial útil | OPERADOR puede recorrer la demo; ADMIN/SUPERADMIN permanecen privados; caja/vehículos listos. |
| L-03 | Antes de acceso público irrestricto | Limitar intentos de acceso en proxy/API o restringir inicialmente el acceso | Límite comprobado sin bloquear el flujo legítimo ni confiar en cabeceras del visitante. |
| L-04 | Condicional, credenciales | Resolver secretos históricos si correspondían a servicios reales | Claves nuevas para esta instalación y revocación/rotación de las antiguas cuando aplique. |
| C-01 | Corrección breve aconsejada | Validación de email/contraseña en altas | Backend y formularios comparten reglas; entradas inválidas rechazadas sin crear cuenta. |
| C-02 | Presentación de la entrega | Unificar resumen actual, enlaces y captura de comprobante | README/portfolio indican versión y estado correctos; se usa ticket vigente. |
| C-03 | Higiene de Git | Dejar de versionar el log operativo | Archivo local preservado, sin contenido nuevo de log en commits; historia conservada. |
| C-04 | Panel privado | Agregar Salir a SUPERADMIN | El propietario puede cerrar sesión desde la interfaz. |
| Q-01 | Mejora posterior | E2E reproducibles sin archivos privados y eventualmente CI | Entorno aislado documentado/versionado; ejecución real y cero skips verificados. |
| P-01 | Antes del piloto | Backups externos, restore operativo y contingencia | Ensayo sobre instalación real, responsable y recuperación acordados. |
| P-02 | Antes del piloto | Tarifario, capacidad, caja y excepciones | El circuito de la cochera encaja con lo implementado o se amplía explícitamente. |
| P-03 | Antes del piloto | Impresora, lector y capacitación | Papel/corte/lectura y ciclos del operador comprobados con el equipo real. |

### 6.1 L-01 — Publicación concreta

El repositorio ya tiene Dockerfiles, Compose, Caddy y Nginx. No hace falta reemplazar el stack para la primera demo.

Faltan datos externos: host accesible, nombre de dominio/origen y credenciales privadas. Los pushes ejecutan validaciones; el workflow no despliega.

No se encontró una URL de aplicación pública en los documentos consultados. La ausencia de homepage no prueba que no exista algún hosting externo; deberá comprobarse al ejecutar la publicación.

**Usar el Compose productivo explícito.** El docker-compose.yml raíz es legado de desarrollo: publica puertos DB/API, usa valores locales y monta código. No debe convertirse en la receta de servidor por accidente.

### 6.2 L-02 — Acceso de demo

El bootstrap crea un propietario SUPERADMIN privado, con contraseña mínima de 14 caracteres y confirmación de instalación vacía. Después se usa la provisión normal para crear empresa/sucursal/admin y una cuenta OPERADOR.

Para hoy, la vía mínima es:

1. Instancia exclusiva de demo con datos ficticios.
2. Propietario y administrador privados.
3. Operador con los permisos mínimos del recorrido.
4. Turno abierto y vehículos que permitan explicar cortesía y cobro.
5. Instrucciones breves de prueba y un procedimiento privado para devolver la demo a un estado útil.

No compartir el propietario global. No copiar las cuentas ADMIN locales como si fueran credenciales productivas. No desactivar los controles de app.seed ni reutilizar el fixture de production-qa como mecanismo de datos públicos.

Una demo compartida por varios visitantes puede cambiar sus datos y llenar plazas; debe existir una decisión explícita sobre restauración y mantenimiento. Para la primera versión puede ser un procedimiento privado documentado. Aislar automáticamente una base por visitante es otro alcance.

### 6.3 L-03 — Intentos de login

La ruta de login consulta al usuario y verifica Argon2. No se encontraron límites de intentos equivalentes en el backend, Caddy o Nginx versionados.

El impacto potencial es la automatización de intentos y el consumo de recursos de un host pequeño. No se realizó una prueba de carga ni se afirma que hoy exista una instalación pública expuesta.

Cierre mínimo: límite efectivo de solicitudes de autenticación o acceso inicialmente restringido. Si el límite usa IP, debe obtener la IP real a través de proxies de confianza. Limitar ciegamente la IP de Caddy trataría a todos los usuarios como uno; aceptar cabeceras arbitrarias del visitante permitiría evadirlo.

### 6.4 C-01 — Validación de altas

En schemas.py, UserCreateInternal.password y TenantProvision.password_admin son cadenas sin mínimo. TenantProvision.email_admin tampoco utiliza EmailStr. La UI de personal impone una longitud que la API no verifica.

La reproducción de esquema aceptó email inválido y contraseña vacía. No se crearon usuarios reales ni se envió una petición productiva.

Es una corrección acotada: validar del lado servidor y alinear los formularios, con pruebas de rechazo y aceptación. No modificar contraseñas existentes ni introducir un restablecimiento completo en este bloque.

Puede mitigarse temporalmente creando las cuentas privadas con claves fuertes y emails válidos. Aun así, conviene corregirlo por su bajo alcance antes de presentar la administración de cuentas.

### 6.5 L-04 y C-03 — Secretos históricos y logs

El historial contiene archivos .env que antes estaban versionados; el registro identifica PostgreSQL/JWT/Telegram y señala que dejar de trackear no fue rotación. No se recuperaron ni publicaron sus valores en este informe.

Para la instalación nueva: generar secretos propios. Si los valores históricos eran reales y siguen asociados a servicios, su titular debe revocarlos o rotarlos. No se puede afirmar que estén activos, que hayan sido usados por terceros o que ya se hayan revocado.

backend/app_audit.log sigue versionado: **223.279 bytes y 2.195 líneas**. Contiene trazas operativas históricas; no se acredita que correspondan a clientes reales. El ignore ya contempla *.log y la imagen lo excluye, pero eso no lo retira de Git.

Cierre mínimo: copia preservada fuera de tracking, eliminación del seguimiento en un commit y continuidad del ignore. No borrar el archivo local del usuario ni reescribir la historia automáticamente. Una limpieza histórica, si se decide, es una tarea distinta.

### 6.6 C-02 — Documentación y capturas

Los materiales son aprovechables. Hay tres ajustes de cierre:

- El README raíz ya presenta el circuito y distingue pruebas automáticas de E2E locales. Sus enlaces de CI y versión se pueden actualizar al develop del 26/11.
- El caso de estudio conserva cifras del checkpoint e60c66a: 149 backend, 40 frontend y cuatro E2E. Son correctas como historia, pero necesita un resumen actual de 150/45/seis.
- La imagen 03-comprobante-salida.png muestra el recibo anterior. Reemplazarla o rotularla como histórica. El hero mostrador-operador.png y los tickets de 58/80 mm actuales ya sirven para publicar.

No es necesario producir ocho capturas nuevas. La secuencia más útil es: mostrador actual → cotización → ticket térmico vigente → caja.

Fuentes: [S6], [S7], [S14], [S15], [S16], [S17], [S18].

## 7. Calidad de interfaz y diferenciales para el portfolio

La inspección de las imágenes muestra una interfaz suficientemente consistente para presentar el trabajo:

- Patente y acción principal tienen jerarquía.
- Categorías y medios usan iconos acompañados por texto.
- La cotización destaca el importe y explica el cálculo.
- La caja separa recaudación, efectivo esperado, contado y diferencia.
- Los tickets tienen contenido y distribución específicos del uso en mostrador.
- La identidad tipográfica y los espacios son consistentes.

**No se recomienda un rediseño antes del lanzamiento.** El valor está en presentar un recorrido corto, claro y comprobado.

Los diferenciales defendibles son:

1. Ingreso mediante patente y Enter, con devolución del foco.
2. Búsqueda por patente o código de ticket para reducir pasos.
3. Cotización visible antes de confirmar, con reglas conservadas al ingresar.
4. Recuperación de una respuesta perdida sin repetir la operación.
5. Cierre que detecta movimientos de otra terminal mientras se cuenta.
6. Separación de sucursales y permisos, incluyendo comprobantes.
7. Impresión y reimpresión integradas al trabajo del puesto.

Estas son funciones implementadas. La reducción de tiempo de atención, la curva de aprendizaje y la disposición a pagar todavía requieren medición con operadores. No atribuir porcentajes de ahorro ni clientes reales a los datos de demo.

Mejoras de interfaz de segunda prioridad:

| Mejora | Motivo | Tratamiento recomendado |
| --- | --- | --- |
| Salir en SUPERADMIN | Falta una acción de sesión normal en el panel global | Cambio breve si se usa para aprovisionar o mostrar administración. |
| Modal de provisión | Conserva una implementación anterior, sin la gestión de foco/Escape de los diálogos operativos | Agrupar en una iteración pequeña; no rediseñar el mostrador. |
| Región aria-live de cotización | Incluye el contador que cambia cada segundo | Anunciar sólo eventos relevantes. Es un riesgo por código, no una observación con lector de pantalla. |
| Mis comprobantes | GET sin timeout propio y sin nueva indicación de carga al paginar | Añadir timeout, estado de carga y reintento en una iteración posterior. |

Fuentes: [S11], [S12], [S13], [S17], [S19].

## 8. Qué corresponde al piloto comercial

La demo puede publicarse antes de completar estos puntos. El piloto con dinero y vehículos reales sí debe acordarlos.

### 8.1 Tarifario y excepciones

- El motor actual cubre cortesía, primera hora y fracciones.
- No incluye abonos, reservas ni topes de 12/24 horas.
- No hay anulaciones/devoluciones, corrección de patente/categoría ni reapertura de una estadía finalizada.
- Fondo inicial de caja fijo en cero; sin retiros, gastos o caja chica.
- Las placas extranjeras u otras excepciones no entran en los patrones del formulario actual.
- La provisión crea 50 plazas en un sector y no expone gestión completa de capacidad.

Esto no exige implementar todo antes de mostrar el producto. Exige elegir una cochera cuyo circuito encaje y documentar las excepciones antes de operar.

### 8.2 Respaldo, supervisión y caída

La prueba de backup es buena evidencia técnica: restaura 11 tablas y compara su contenido. Sin embargo, sólo acepta entornos descartables, conserva una copia local y no configura respaldos externos.

Antes del piloto se necesita:

- Copia fuera del servidor, frecuencia y retención.
- Acceso privado y protección de los respaldos.
- Restore comprobado en otra base.
- Responsable y procedimiento de recuperación.
- Monitoreo básico de disponibilidad y espacio.
- Rotación de logs y límites de recursos ajustados al host.
- Una comprobación que detecte indisponibilidad de DB: el healthcheck actual de la API responde en la raíz sin consultar la base.
- Contingencia de operación mientras el sistema no está disponible.

Mantener un solo worker mientras el WebSocket use estado en memoria. El producto no acredita alta disponibilidad ni sincronización offline.

### 8.3 Equipo y aprendizaje

La vista de impresión y las imágenes no prueban papel, corte ni lectura física. La prueba de puesto debe incluir entrada, salida, reimpresión, falta de papel, ticket extraviado y recuperación de una respuesta incierta.

Medir tiempo de atención y tiempo de capacitación/adaptación con operadores reales. Distinguir tiempo del sistema, espera del pago y entrega del papel.

La guía de mostrador contiene un ensayo propuesto y referencias. No reemplaza la verificación del tarifario, del equipo ni del circuito fiscal del titular.

Fuentes: [S10], [S14], [S20].

## 9. Plan mínimo de despliegue

### 9.1 Ruta recomendada para el primer lanzamiento

Reutilizar la arquitectura preparada: **host Linux con Docker Compose, Caddy, frontend Nginx, FastAPI y PostgreSQL persistente privado**.

Es la ruta con menor cambio respecto de lo que la CI ya construye y prueba. Este informe no selecciona ni contrata un proveedor. Si el host elegido impone otra arquitectura, hay que recalcular esfuerzo y volver a comprobar sus diferencias.

Datos que deben quedar definidos antes de ejecutar:

- Host y acceso administrativo autorizado.
- Dominio/subdominio y control de DNS.
- Nombre de la instalación/base y disco disponible.
- Secretos nuevos mediante canal privado.
- Perfil de demostración y datos ficticios.
- Responsable de revisar/restablecer el dataset.
- Tratamiento de las credenciales históricas si eran reales.

### 9.2 Secuencia de publicación

1. Elegir el SHA que se va a publicar; después de cambios adicionales, usar su CI aprobada.
2. Preparar host y comprobar colisión con la red 172.30.250.0/28. Si se modifica, actualizar conjuntamente IPs de Compose y confianza de los proxies.
3. Crear deploy/production.env desde su ejemplo, fuera de Git. No imprimir el Compose resuelto.
4. Configurar la protección de acceso e intentos.
5. Validar la configuración y levantar explícitamente el Compose productivo.
6. Crear el propietario mediante el bootstrap interactivo.
7. Aprovisionar sucursal/admin y operador de demo por las vías normales.
8. Abrir un turno y preparar operaciones ficticias útiles. Evitar que el visitante llegue a una caja cerrada sin permiso para abrirla.
9. Comprobar el recorrido desde Internet y desde dos sesiones.
10. Registrar SHA, imágenes utilizadas, URL, fecha, configuración no secreta y procedimiento de actualización/recuperación.

Comandos existentes para el host Linux, una vez preparado el archivo privado:

~~~bash
docker compose --env-file deploy/production.env -p sinfreno-production -f deploy/compose.production.yml config --quiet
docker compose --env-file deploy/production.env -p sinfreno-production -f deploy/compose.production.yml up -d --build --wait
~~~

El comando de bootstrap requiere email del propietario, confirmación del nombre real de la base y terminal interactiva. Usar la receta de docs/deployment.md; no poner la contraseña en argumentos, Git o documentación.

### 9.3 Aceptación de la URL pública

- Certificado válido y orígenes HTTPS correctos.
- API/DB sin puertos públicos directos.
- Login y F5 conservan sesión correctamente.
- OPERADOR no obtiene finanzas ni datos de otra sucursal.
- Ingreso con Enter genera un solo resultado.
- Cotización muestra la regla y el importe correctos.
- Confirmación registra un único cobro.
- Comprobante recuperable y PDF autenticado.
- Evento real observado por otra terminal.
- Cierre conserva turno y detecta revisión desactualizada.
- Reinicio del servicio conserva datos.
- Acceso privado del propietario no se comparte.
- Existe procedimiento para recuperar la demo si sus datos dejan de servir.

Para una demo ficticia, el nivel de recuperación puede ser más simple que el de una cochera en operación. Antes del piloto se exige el procedimiento de respaldo externo descrito anteriormente.

### 9.4 Reversión

Conservar el SHA/imágenes desplegados y una copia compatible de la base antes de actualizar. Ante un fallo, detener nuevas operaciones, preservar evidencia sin secretos y decidir entre volver a imágenes compatibles o restaurar en una base nueva.

No ejecutar automáticamente downgrade de migraciones ni abrir una base nueva con código antiguo sin comprobar compatibilidad. Los tags de imágenes base son mutables; registrar los identificadores exactos usados en la publicación.

## 10. Plan de trabajo para hoy

Estimaciones de trabajo activo con agente y revisión del titular. No son promesas de tiempo de compilación, activación de proveedor o propagación DNS.

| Bloque | Objetivo | Presupuesto | Salida verificable |
| --- | --- | --- | --- |
| A | Fijar destino y congelar alcance | 15–30 min | Host/origen o impedimento concreto; SHA base; demo definida. |
| B | Cierre de controles y documentación | 45–90 min | Validación de altas, estrategia de límite de acceso, limpieza de tracking del log y resumen actual; commits y CI. |
| C | Despliegue en infraestructura preparada | 90–150 min | Stack productivo, propietario privado, operador ficticio y URL. |
| D | Smoke público y release | 45–90 min | Recorrido externo aprobado, URL/documentación, imágenes y versión identificadas. |
| E | Portfolio inicial con material existente | 3–4 h | Estructura visual y cuatro fichas reales si sus materiales están listos. |

**Sinfreno:** reservar aproximadamente **4–7 horas** después de fijar el destino, incluyendo margen para ajustes pequeños. Si no hay host ni dominio disponibles o aparece un fallo de proveedor, la espera puede extender el calendario.

**Portfolio:** el bloque de 3–4 horas permite una primera versión acotada, usando capturas/textos ya preparados. El acabado más personalizado que conversamos conserva su estimación de **8–14 horas**, y no incluye terminar los otros tres proyectos.

Para llegar hoy, conviene preparar contenido del portfolio en paralelo a los builds/CI. No hace falta esperar a que el DNS termine para escribir el caso de Sinfreno.

Punto de corte: si después de los bloques A/B el acceso al host sigue sin resolverse, dejar el despliegue completamente preparado y avanzar con el portfolio usando GitHub, capturas y recorrido grabado si existe. Identificar la demo pública como pendiente y agregar su enlace cuando se verifique; no inventar una URL ni un estado lanzado.

### Objetivo de fin de día

- Sinfreno con versión pública verificada, si están disponibles los recursos externos.
- Repositorio con información actual y evidencia fácil de encontrar.
- Caso de estudio y material gráfico listos.
- Portfolio inicial publicado o preparado con cuatro proyectos reales, según disponibilidad de sus materiales.
- Un documento de continuidad que permita seguir sin depender de recordar este chat.

## 11. Material de Sinfreno para el portfolio

### Ficha breve reutilizable

**Sinfreno — gestión de cocheras rotativas**

Aplicación full stack para registrar ingresos, cotizar estadías, registrar cobros, emitir comprobantes y cerrar turnos de caja. Diseñada para operar con teclado, recuperar respuestas inciertas y mantener separados los datos y permisos de cada sucursal.

**Tecnologías:** React, Vite, FastAPI, SQLAlchemy, PostgreSQL, Alembic y Docker.

**Decisiones que se pueden explicar en una entrevista:**

- Cómo conservar las reglas de una estadía cuando cambia el tarifario.
- Por qué la cotización y la confirmación son operaciones distintas.
- Cómo recuperar una respuesta perdida sin duplicar el cobro.
- Cómo cerrar caja cuando otra terminal sigue operando.
- Cómo separar permisos de interfaz y autorización real.
- Cómo convertir el recorrido en una interacción simple con patente, teclado y ticket.

**Evidencia:** 150 pruebas backend y 45 frontend en CI del commit auditado; seis recorridos E2E locales documentados; imagen productiva y HTTPS/WSS probados; capturas reales con datos ficticios.

**Estado que se puede publicar ahora:** MVP funcional con QA y preparación de despliegue. Cambiar a “demo pública disponible” sólo después de verificar la URL.

### Selección gráfica

Usar:
- mostrador-operador.png como imagen principal.
- 02-cotizacion.png para explicación del importe.
- ticket-ingreso-58mm.png y ticket-salida-80mm.png para el circuito físico.
- 04-caja.png para el arqueo.

Reemplazar o etiquetar 03-comprobante-salida.png, que corresponde al diseño anterior.

La interfaz tiene suficiente coherencia para esta primera presentación. El próximo pulido debería responder a observaciones reales de uso o a la composición del portfolio, no a una reescritura del sistema.

### Requisitos de las otras tres fichas

Cada proyecto necesita: título, problema, aporte propio, stack, una evidencia visual y un enlace verificable. Si es grupal, atribuir el trabajo concreto. Si está en desarrollo, identificarlo y mostrar un alcance que sí funcione.

Sinfreno no demuestra que CDvicious u otros repositorios ya estén terminados. Sus estados deben comprobarse aparte. No publicar cuatro tarjetas vacías para completar un número.

Fuentes: [S17], [S18], [S20].

## 12. Prompts de continuidad listos para usar

Estos prompts conservan la autonomía para ramas, commits y pushes autorizada por Juan. No ordenan borrar datos ni rehacer la historia. El despliegue exige un destino concreto; las compras y el acceso a cuentas no se inventan.

### Prompt A — Cierre técnico y preparación de publicación

~~~text
Continuá Sinfreno en C:\dev\sinfreno.

Fuente de verdad:
- Repo https://github.com/juann-ign/sinfreno-Parking-Central-SaaS
- develop integrado: 418672889f2ad9b9ce5cfa7b13b17829e8bf0908.
- CI de esa base aprobada: run45766285668.
- Leé docs/recovery/AUDITORIA_CIERRE_MVP_2026-11-26.md y la continuidad del repo.
- Si el informe está adjunto con el nombre AUDITORIA_SINFRENO_2026-11-26.md,
  incorporalo a la ruta indicada sin sobrescribir otro archivo ajeno.
- Si hay commits posteriores, preservalos y revisá sólo su diferencia.

Objetivo: completar las etapas 0–2 de este informe y dejar un candidato
verificable. Presupuesto orientativo 60–90 minutos; completá tareas útiles
sin esperar para consumir el tiempo. Si una corrección secundaria se extiende,
registrala y priorizá los requisitos de publicación.

Ya están resueltos dinero/cortesía/caja, recuperación, Linux, backend productivo
y QA local de navegador. No reinicies esas etapas ni repitas el merge que ya
está en develop.

Podés crear rama de trabajo, commitear y pushear avances coherentes al remoto
comprobado. Preservá .env, logs previos, bases, volúmenes y cambios ajenos.
Sin force push ni reescritura de historia. Partí de develop actualizado o de
un descendiente que preserve el trabajo local. Usá una rama como
release/mvp-publico-2026-11-26, o continuá la que ya cumpla esa función.
Hacé commits por cambios reales y push de esa rama; observá su CI.
No asumas permiso para eludir protecciones o integrar a una rama protegida.
Si falta autorización para integrar, dejá el candidato y la propuesta listos.
No incluyas en commits secretos, dumps ni logs.

Tareas:
1. Alinear validación de altas en backend/frontend: email válido y política
   explícita de contraseña, incluyendo UserCreateInternal y TenantProvision.
   Pruebas de casos válidos e inválidos. No cambiar claves existentes.
2. Seleccionar una estrategia: demo abierta con límite efectivo de intentos,
   o acceso inicial restringido. Preparar y verificar la protección elegida;
   no es necesario implementar ambas. Si opera por IP, obtener la IP real
   exclusivamente mediante proxies de confianza. No tratar a todos los
   visitantes como Caddy ni confiar en una cabecera pública arbitraria.
3. Agregar una acción Salir a SUPERADMIN usando el mecanismo de sesión actual.
   No rediseñar ese panel completo.
4. Preservar backend/app_audit.log local y retirarlo del seguimiento Git.
   No borrar la copia local ni reescribir la historia.
5. Actualizar el resumen vigente de continuidad y portfolio. Mantener 150/45
   y seis E2E locales como checkpoint auditado; registrar los conteos reales
   del candidato final si se agregan pruebas. Separar CI, QA y despliegue.
   Reemplazar/rotular sólo la captura vieja del comprobante si es necesario;
   el hero y los tickets térmicos actuales ya sirven.
6. Dejar una receta pública clara del punto de entrada a la versión vigente.
   Crear o actualizar docs/recovery/ESTADO_ACTUAL.md en una pantalla:
   versión, qué está comprobado, URL si existe, bloqueo y siguiente acción.
   No declarar una URL pública si todavía no fue verificada.

Ejecutá verificaciones proporcionales al diff y observá la CI del commit final.
No uses skips, mocks de éxito ni desactives checks para conseguir verde.

Entregá cambios, commits/links, resultados, pendientes y datos externos que
faltan para desplegar. Si falta el host, completá todo el trabajo independiente.
No contrates servicios ni publiques redes sociales.
~~~

### Prompt B — Publicación del candidato comprobado

~~~text
Publicá la demo de Sinfreno usando el candidato aprobado y el host/origen que
te haya proporcionado expresamente el usuario. Si esos datos no están
disponibles, prepará todo el material y devolvé una única lista concreta de
lo que falta; no inventes un proveedor, acceso, dominio ni presupuesto.

Leé docs/deployment.md, el informe de auditoría del 26/11 y el estado actual.
Usá la arquitectura existente y deploy/compose.production.yml explícito.
No uses el docker-compose.yml raíz ni la base de demo local como producción.

Antes del despliegue:
- Confirmar SHA y CI, recursos del host y colisión de la red configurada.
- Crear secretos nuevos fuera de Git y comprobar configuración sin imprimir
  valores resueltos.
- Configurar HTTPS y la protección de acceso seleccionada; verificar su efecto.
- Mantener DB/API privadas y un worker de API.

Arrancar, migrar y crear el propietario con bootstrap_owner interactivo.
Mantener SUPERADMIN/ADMIN privados. Preparar empresa/sucursal y operador
ficticio por las vías normales; no habilitar el seed restringido en producción
ni reutilizar el fixture de QA como mecanismo público.

Dejar turno y vehículos ficticios aptos para demostrar el circuito. Documentar
cómo recuperar el estado de demo sin exponer una función de reset al visitante.

Comprobar desde la URL pública:
login/F5, permisos, ingreso, cotización, confirmación, recuperación de
comprobante, PDF y actualización real entre dos sesiones; cierre del turno
correcto. Probar que reiniciar servicios conserva datos.

Registrar URL, SHA, imágenes, pruebas y límites. Actualizar README/caso de
estudio y preparar una versión identificable. Mantener credenciales y dumps
fuera de commits.

Si hay un fallo, resolverlo y repetir sólo las comprobaciones afectadas.
No declarar despliegue completo a partir de un healthcheck o de CI local.

Conservar una ruta de recuperación compatible. No borrar datos, forzar
downgrades, comprar servicios ni enviar mensajes a redes sociales sin
instrucción expresa.

Entregar el enlace verificado y un recorrido breve para el visitante.
Completar las etapas 3–4 y dejar evidencia suficiente para el Prompt C.
Si no existe destino autorizado, terminar la preparación y registrar
PUBLICACIÓN BLOQUEADA con el dato concreto faltante; no repetir intentos
sin cambios de condiciones.
~~~

### Prompt C — Cierre de versión y seguimiento de auditoría

~~~text
Cerrá la entrega de Sinfreno usando el informe
docs/recovery/AUDITORIA_CIERRE_MVP_2026-11-26.md y la evidencia que exista
realmente después de los bloques A y B.

Objetivo: cerrar la etapa 5 sin iniciar otra auditoría general.

1. Identificá el SHA de código validado, la CI que le corresponde y la URL
   pública si fue comprobada. No atribuyas a un SHA nuevo resultados de
   otro sin explicar qué cambió.
2. Completá el acta de la sección 13: hallazgos resueltos, mitigados,
   diferidos o bloqueados, con evidencia y condición de seguimiento.
   Un diferido no se marca como corregido.
3. Si la URL y todo el checklist público pasaron, registrar MVP PUBLICADO
   y seguimiento CERRADO PARA DEMO DE PORTFOLIO. Si falta host/acceso o
   pruebas, registrar AUDITORÍA DE REVISIÓN TERMINADA y PUBLICACIÓN
   BLOQUEADA/PENDIENTE con el próximo paso exacto.
4. Actualizar README, docs/portfolio.md, docs/deployment.md y
   docs/recovery/ESTADO_ACTUAL.md sólo donde cambió información.
   Conservar el histórico y expresar cuentas de demo, límites y recuperación
   sin publicar credenciales privadas.
5. Registrar versión, SHA, imágenes y fecha. Proponer una etiqueta como
   v0.1.0-demo.1 sólo si está libre; no mover una etiqueta existente.
   Preparar notas de release. Publicarlas y subir la etiqueta sólo si esa
   acción está autorizada en la sesión; preparar todo antes de pedir el
   permiso que falte. No exigir un PR retrospectivo para el merge ya hecho.
6. Crear commits y pushes de documentación/cierre ya autorizados.
   No reescribir historia ni integrar a ramas protegidas por fuera de las
   reglas. Si queda una autorización externa, entregar una propuesta
   concreta lista para la decisión final.
7. Entregar: URL si existe, versión/SHA, CI, estado de auditoría, pendientes
   fuera del MVP y siguiente acción. Cuando los criterios estén cumplidos,
   detener el trabajo de esta versión.

No agregar módulos nuevos, métricas inventadas ni volver a ejecutar toda la
batería por rutina. Una mejora secundaria queda en backlog. El piloto
comercial y el portfolio completo mantienen sus propios criterios de cierre.
~~~

### Prompt D — Portfolio inicial con cuatro proyectos

~~~text
Construí mi portfolio inicial con foco en frontend/UI y desarrollo full stack.

Primero usá los cuatro proyectos y enlaces que te proporcione o confirme.
Sinfreno ya tiene caso de estudio, capturas y evidencia. Para los demás,
identificá aporte propio, estado y material real; no inventes clientes,
resultados, métricas ni participación en trabajo de compañeros.

Objetivo de esta primera entrega: una presentación cuidada y adaptable con
introducción breve, cuatro proyectos, perfil y contacto.

Para Sinfreno usá:
- Mostrador actual como imagen principal.
- Cotización, ticket térmico vigente y caja para explicar el recorrido.
- React/FastAPI/PostgreSQL y las decisiones de permisos, dinero y recuperación.
- Demo sólo si existe una URL verificada; repositorio y evidencia siempre.
- Estado comercial honesto: datos ficticios y piloto real pendiente.

Priorizá tipografía, composición, legibilidad, contraste y navegación.
El contenido y las capturas deben dirigir el diseño. Prepará una versión
funcional completa antes de añadir interacciones complejas.

Verificá móvil/escritorio, teclado, enlaces, metadatos y contacto.
Dejá el sitio listo para publicar o publicalo únicamente en el destino
autorizado. Conservá fuentes, documentación y un traspaso de continuidad.

No modifiques los otros proyectos para producir el portfolio. Registrá por
separado cualquier mejora necesaria en sus repositorios.
~~~

## 13. Criterios de cierre y backlog que queda fuera de hoy

### MVP público de portfolio

- [ ] Candidato final y CI identificados.
- [ ] Host/origen y secretos propios preparados.
- [ ] Protección de acceso definida y comprobada.
- [ ] Propietario privado; visitante limitado; datos ficticios útiles.
- [ ] URL HTTPS probada desde fuera.
- [ ] Circuito principal y comprobantes comprobados en esa URL.
- [ ] Actualización entre sesiones y persistencia tras reinicio.
- [ ] README, capturas vigentes y caso de estudio coherentes.
- [ ] Versión de entrega y procedimiento de recuperación registrados.
- [ ] Límites de la demo y del piloto expresados con claridad.

### Acta para completar al cerrar la ejecución

Esta plantilla está **pendiente de completar**. No acredita despliegue ni
aceptación de riesgos por sí sola.

~~~markdown
## Acta de cierre — Sinfreno MVP de portfolio

- Fecha y zona horaria:
- Responsable:
- Base auditada: 418672889f2ad9b9ce5cfa7b13b17829e8bf0908.
- SHA de código finalmente comprobado:
- Commit/documento de cierre:
- CI del candidato:
- Versión/tag, si se publicó:
- URL externa, si se verificó:
- Imágenes desplegadas:
- Estrategia de acceso: pública protegida / inicialmente restringida.
- Auditoría de revisión: TERMINADA.
- Seguimiento de hallazgos: PENDIENTE / CERRADO PARA DEMO DE PORTFOLIO.
- Lanzamiento: PENDIENTE / BLOQUEADO / PUBLICADO Y VERIFICADO.
- Piloto comercial: PENDIENTE.

| Hallazgo | Estado | Evidencia o mitigación | Seguimiento/responsable |
| --- | --- | --- | --- |
| L-01 Host/URL | | | |
| L-02 Datos y cuenta de demo | | | |
| L-03 Protección de acceso | | | |
| L-04 Secretos históricos, si aplica | | | |
| C-01 Validación de altas | | | |
| C-02 Documentación/capturas | | | |
| C-03 Log en Git | | | |
| C-04 Salir del propietario | | | |

- Pruebas externas realmente ejecutadas:
- Pruebas no ejecutadas y motivo:
- Procedimiento de recuperación de la demo:
- Mejoras diferidas fuera de este alcance:
- Bloqueo externo restante, si existe:
- Siguiente acción exacta y responsable:
~~~

Estados válidos de hallazgos: **RESUELTO**, **MITIGADO**, **DIFERIDO FUERA DE
ALCANCE**, **BLOQUEADO** o **PENDIENTE**. La mitigación debe estar instalada y
probada; el diferimiento conserva la limitación, su motivo y cuándo retomarla.
No inventar conformidad del titular.

Si falta infraestructura, el informe de revisión puede cerrarse como terminado,
pero el lanzamiento continúa bloqueado. Si el checklist público pasó y cada
hallazgo tiene tratamiento trazable, se cierra el seguimiento de esta versión.
Las condiciones comerciales siguen abiertas para el piloto.

### Registro Git de la entrega

Conservar commits por cambios reales, por ejemplo:

- fix(auth): validate account provisioning inputs
- fix(auth): protect demo authentication attempts
- chore(repo): stop tracking the operational audit log
- docs(release): record public demo and audit closure

Son ejemplos de propósito, no una cantidad obligatoria de commits ni cambios
que deban declararse hechos sin implementación. Los archivos se revisan antes
de cada commit, y se pushea la rama de trabajo verificada.

La revisión del código y la publicación de la demo pueden terminar en commits
distintos. El acta debe indicar qué SHA de código fue probado y qué commit
registra la documentación. No debe entrar en un ciclo intentando contener su
propio hash dentro de sí misma.

### Backlog posterior

- E2E con entorno reproducible y ejecución automatizada que rechace skips.
- Mejoras de accesibilidad del contador y modal global.
- Timeout/estado de carga de Mis comprobantes.
- Recuperación/cambio de contraseña.
- Administración de sectores/capacidad.
- Excepciones de caja y operaciones, según necesidad real.
- Tarifas por bloques/abonos/reservas, sólo si el piloto las exige.
- Impresora/lector y capacitación real.
- Backup externo, supervisión y objetivos de recuperación del piloto.
- Decisión explícita sobre licencia del proyecto: no hay LICENSE raíz; las
  licencias OFL de las fuentes sí están presentes. No elegir automáticamente
  una licencia comercial o de código abierto sin definir la intención.
- Escalado de WebSocket, alta disponibilidad u offline sólo como proyectos
  posteriores, si existe una necesidad que los justifique.

No todo el backlog es una condición para publicar la demo. El alcance de cierre
es el checklist anterior.

## 14. Fuentes y rutas para retomar

Todos los enlaces de código siguientes fijan el commit vigente auditado.

- [S1 — Commit de integración](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/commit/418672889f2ad9b9ce5cfa7b13b17829e8bf0908).
- [S2 — README vigente](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/README.md).
- [S3 — CI del develop actual](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668).
- [S4 — Job backend](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668/job/139727870651).
- [S5 — Job frontend](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668/job/139727870524).
- [S6 — Job de imágenes, restore y HTTPS/WSS](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668/job/139727870698).
- [S7 — Continuidad](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/recovery/RELEASE_2026-11-15.md).
- [S8 — Esquemas de entrada/salida](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/models/schemas.py).
- [S9 — Motor de cobro](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/services/billing.py).
- [S10 — Caja](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/services/caja_service.py).
- [S11 — Dashboard operativo](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/frontend/pages/Dashboard.jsx).
- [S12 — Comprobante vigente](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/frontend/components/TicketModal.jsx).
- [S13 — Seis E2E](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/frontend/e2e/disposable-demo.spec.js).
- [S14 — Despliegue y recuperación](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/deployment.md).
- [S15 — Login y usuarios](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/api/v1/auth.py).
- [S16 — Provisión](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/api/v1/superadmin.py).
- [S17 — Caso de estudio](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/portfolio.md).
- [S18 — Galería](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/portfolio/README.md).
- [S19 — QA de navegador detallado](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/recovery/QA_2026-11-18.md).
- [S20 — Guía de mostrador y piloto](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/comprobantes-la-plata.md).

### Punto de reanudación

Empezar en develop/4186728 o en un descendiente comprobado. Leer primero el
resumen vigente, resolver L-01/L-02/L-03 y las correcciones breves seleccionadas,
publicar, comprobar la URL y actualizar la evidencia. Las etapas SF-01/SF-02A y
el incidente de espacio/Docker se conservan como antecedentes. La validación
posterior ya avanzó; el estado actual de la PC se verifica sólo si impide
una acción concreta.

**Estado final de esta revisión 2: informe de auditoría y ruta de cierre completos;
HEAD/CI revalidados; código sin cambios. Seguimiento de hallazgos y publicación
pública pendientes; piloto comercial no realizado por esta revisión.**


<!-- Referencias para las citas del cuerpo del informe. -->
[S1]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/commit/418672889f2ad9b9ce5cfa7b13b17829e8bf0908
[S2]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/README.md
[S3]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668
[S4]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668/job/139727870651
[S5]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668/job/139727870524
[S6]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668/job/139727870698
[S7]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/recovery/RELEASE_2026-11-15.md
[S8]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/models/schemas.py
[S9]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/services/billing.py
[S10]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/services/caja_service.py
[S11]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/frontend/pages/Dashboard.jsx
[S12]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/frontend/components/TicketModal.jsx
[S13]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/frontend/e2e/disposable-demo.spec.js
[S14]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/deployment.md
[S15]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/api/v1/auth.py
[S16]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/backend/app/api/v1/superadmin.py
[S17]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/portfolio.md
[S18]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/portfolio/README.md
[S19]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/recovery/QA_2026-11-18.md
[S20]: https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/blob/418672889f2ad9b9ce5cfa7b13b17829e8bf0908/docs/comprobantes-la-plata.md

<a id="b2-publico"></a>

## Adenda del 26/11/2026 · Aceptación pública B2

El titular observó el Static Site y el Web Service Docker en estado Live con el SHA `663c3f4b5321a4c848586b1a38f2850b4fa5822d`. En la rama de release, GitHub Actions aprobó sus tres jobs y ejecutó 174 pruebas backend y 52 frontend sin omisiones. `develop` conserva el checkpoint histórico `4186728` con 150/45. Los seis E2E térmicos del 18/11 corresponden al entorno local. [Commit alojado](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/commit/663c3f4b5321a4c848586b1a38f2850b4fa5822d) · [CI correspondiente](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45869435818)

| Hallazgo | Estado y evidencia al corte |
| --- | --- |
| L-01 · Host y acceso | Render Static Site y Web Service Free accesibles por HTTPS. La API respondió `{"status":"online","version":"v1"}`. La primera lectura observada tardó 27,78 s y otra desde Edge 575 ms. Atribuir esa demora al reposo requiere contrastarla con el evento de Render. [Sitio público](https://sinfreno-demo-web.onrender.com) · [API](https://sinfreno-demo-api.onrender.com/) |
| L-02 · Datos e invitación | En Neon se comprobó proyecto `sinfreno-demo`, rama `production`, PostgreSQL 15 en Virginia y base `sinfreno`. La imagen productiva negoció TLS 1.3 con verificación del nombre y la cadena. Alembic estaba en `bc42ad61837e` y había cero usuarios antes del alta. Pendiente el recorrido autenticado de la sucursal ficticia. |
| L-03 · Protección | Edge observó seis 401 y luego 429 en login. Discovery admitió doce consultas de la identidad ficticia y devolvió 429 en la siguiente. El navegador pudo leer `Retry-After` (59 y 58 s). Después de respetarlo obtuvo de nuevo 401 y 200, respectivamente. Ambas rutas privadas consultadas sin sesión devolvieron 401. |
| L-04 · Secretos históricos | El archivo privado de esta instalación está excluido por Git. La eventual vigencia de credenciales anteriores y su revocación corresponden al titular de los servicios donde se hubieran utilizado. |
| C-01 · Altas | Validación de email y clave de 14–128 caracteres en altas, incluidos el alta interna y el aprovisionamiento. Pruebas de ambos lados incluidas en la CI del candidato. |
| C-02 · Presentación | README, caso de estudio y galería enlazan el login público. La captura pública corresponde al login vacío y las muestras de operación y tickets tienen procedencia local identificada. |
| C-03 · Log | Se comprobó que `backend/app_audit.log` existe en la copia local, está ignorado y carece de entrada en el índice Git. |
| C-04 · Salida de SUPERADMIN | Acción Salir incluida en el código desplegado y verificada en el QA local de A. Su comprobación en la instalación pública requiere la sesión del propietario. |

**Navegador y red.** Edge 158 abrió la pantalla de acceso y comprobó el orden de foco correo → contraseña → Ingresar. La entrada directa y recarga de `/dashboard` devolvieron el documento de React con el login visible. El preflight de acceso respondió 200 al origen exacto del Static Site y 400 sin permiso CORS a un origen de prueba ajeno. La API devolvió 401 en `/api/v1/auth/me` y `/api/v1/auth/users` sin sesión. El archivo `/assets/index-Blv2Ijqm.js` contenía el origen HTTPS del backend y su SHA-256 fue `2f2e2db223130ba4cedf8957f044288b5417d04314b62d8c8f5b0866029a1b1c`. [Captura del acceso](../portfolio/screenshots/acceso-publico-render.png)

**Incidencia de despliegue.** En el primer arranque, `CORS_ORIGINS=[]` impidió iniciar Alembic y Render canceló el Static Site. El titular configuró el origen exacto `["https://sinfreno-demo-web.onrender.com"]`, desplegó la API y ejecutó **Manual sync** en el mismo Blueprint. La guía describe cómo desplegar los dos servicios existentes al mismo SHA y cómo verificar una restauración en una base nueva. [Operación y recuperación](../deployment-render-neon.md)

**Puerta de release.** Faltan sesión/F5 y salida autenticadas, permisos por rol, ingreso y búsqueda, cotización y cobro, recuperación de comprobante/PDF y vista térmica, WSS entre dos puestos, apertura/cierre de caja y persistencia tras reiniciar el servicio. Conservar el historial de operaciones ficticias. Registrar los resultados antes de integrar y etiquetar.

**Piloto comercial.** Acordar con una cochera las tarifas reales, el arqueo y la responsabilidad de cada rol. Medir atención y capacitación en el mostrador, ensayar papel de 58/80 mm en el equipo del cliente y acordar contingencia y restauración con responsable y plazo. Reservas, abonos, cobro bancario y facturación fiscal quedan en el backlog comercial.

### Comprobación independiente del 28/11/2026

La aplicación de Render registró en GitHub el primer despliegue fallido de la API, el despliegue posterior exitoso y el despliegue exitoso del sitio. Los tres registros identifican el SHA completo `663c3f4b5321a4c848586b1a38f2850b4fa5822d`. Volvimos a abrir ambos servicios por HTTPS y comprobamos el bundle y el estado de salud. [Primer intento de API](https://api.github.com/repos/juann-ign/sinfreno-Parking-Central-SaaS/deployments/8093209929/statuses) · [API disponible](https://api.github.com/repos/juann-ign/sinfreno-Parking-Central-SaaS/deployments/8093445679/statuses) · [Sitio disponible](https://api.github.com/repos/juann-ign/sinfreno-Parking-Central-SaaS/deployments/8093556627/statuses)

El control previo al alta volvió a encontrar cero usuarios y la migración esperada mediante TLS 1.3. Tras el intento interactivo fallido, una consulta de sólo lectura confirmó que la base seguía vacía. La CI del avance documental `d048b48` pasó en la rama de release. [CI de documentación](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/46198511141)
