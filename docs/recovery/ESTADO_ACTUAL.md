# Sinfreno · Estado del candidato

**26/11/2026 · Candidato para demo por invitación.** La versión se puede probar hoy con datos ficticios. [Iniciar la demo local](../../README.md#demo-local-en-windows)

| Evidencia | Qué se comprobó |
| --- | --- |
| Candidato · código `18177d8` | **161 pruebas backend, 47 frontend, cero omitidas.** Caddy exige certificado para la web, el login y WSS. [CI del código](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45850530022) · [Rama de release](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/tree/release/mvp-publico-2026-11-26) |
| QA puntual · 26/11 | Edge verificó altas inválidas y válidas, login de ADMIN y OPERADOR nuevos y cierre de la sesión SUPERADMIN en dos pestañas. |
| Base integrada · `develop` en `4186728` | 150 pruebas backend con PostgreSQL, 45 de frontend y ensayo de producción y restauración. [CI auditada](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668) |
| QA de navegador · 18/11 | Seis E2E en Edge con API local y tickets térmicos digitales de 58 y 80 mm. [Registro de QA](RELEASE_2026-11-15.md) |

**URL de aplicación pendiente de verificación.** Para desplegar faltan host Linux autorizado, acceso administrativo, dominio/DNS y secretos por canal privado. Si hubo credenciales históricas reales, su titular debe confirmar la rotación.

**Cuando esté el host**, configurar el Compose productivo y la autoridad de certificación de invitados. Preparar una sucursal ficticia con turno abierto y un OPERADOR por invitado. Desde otra red, verificar el bloqueo sin certificado y, con invitación, sesión, cobro, comprobante, dos terminales y reinicio. Registrar aquí el SHA desplegado y la URL. [Despliegue](../deployment.md) · [Datos y permisos](../portfolio/DEMO_90S.md#preparar-la-sucursal-de-invitados) · [Auditoría](AUDITORIA_CIERRE_MVP_2026-11-26.md)
