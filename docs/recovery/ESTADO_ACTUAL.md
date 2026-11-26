# Sinfreno · Estado del candidato

**26/11/2026 · B1, candidato Render + Neon.** La primera demo alojada tendrá login público y cuentas OPERADOR individuales por invitación. Hasta la aceptación en B2 se puede probar localmente con datos ficticios. [Demo local](../../README.md#demo-local-en-windows) · [Receta Render + Neon](../deployment-render-neon.md)

| Evidencia | Qué se comprobó |
| --- | --- |
| B1 · código y Blueprint `30c37d1` | **174 pruebas backend y 52 frontend, cero omitidas.** Builds de ambos perfiles, PostgreSQL con TLS, reconexión, 429 y arranque por `PORT`. Compose/mTLS y restauración también pasaron. [CI del código](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45868862158) · [Rama](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/tree/release/mvp-publico-2026-11-26) |
| B1 · QA local | En Edge, teclado y doble Enter enviaron un único login. Un 503 de salud controlado reprodujo la espera. FastAPI real devolvió 401 y 429. El login posterior y F5 recuperaron la sesión. |
| A · VPS/Compose `95ea5aa` | **161/47, cero omitidas.** Caddy exige certificado antes de web/login/WSS. QA local de ambas altas y salida de SUPERADMIN en dos pestañas. [CI de A](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45850986422) · [Receta mTLS](../deployment.md#primer-acceso-por-invitación) |
| Base integrada · `develop` en `4186728` | 150 pruebas backend con PostgreSQL, 45 de frontend y ensayo de producción y restauración. [CI auditada](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668) |
| QA de navegador · 18/11 | Seis E2E en Edge con API local y tickets térmicos digitales de 58 y 80 mm. [Registro de QA](RELEASE_2026-11-15.md) |

**URL pública pendiente de verificación.** El candidato usa subdominios asignados por Render. El Static Site y la API tienen orígenes distintos. El limitador de FastAPI protege el login y discovery en esta variante.

**B2 comienza cuando el titular confirme el workspace, sus cuotas Free y el proyecto Neon exclusivo.** Con esos datos, verificar el SHA, introducir la conexión en Render por canal privado, copiar el origen real del sitio en CORS y aprovisionar el propietario y la sucursal ficticia. Registrar SHA y URLs después del recorrido externo de acceso, cobro, comprobante, WSS y reinicio. [Pasos de B2](../deployment-render-neon.md#autorizar-el-primer-despliegue-en-b2) · [Auditoría](AUDITORIA_CIERRE_MVP_2026-11-26.md)
