# Sinfreno · Estado de la demo pública

**26 de noviembre de 2026 · Login público disponible. Aceptación operativa en curso.** El sitio y la API están en Render Free. La base de la demo es PostgreSQL 15 en Neon Free, proyecto `sinfreno-demo`, rama `production`, base `sinfreno`, en Virginia. [Abrir la demo](https://sinfreno-demo-web.onrender.com) · [Salud de la API](https://sinfreno-demo-api.onrender.com/) · [Pedir una invitación individual](../../README.md)

| Evidencia | Resultado |
| --- | --- |
| Versión en Render | El 28/11 se verificaron los registros de despliegue emitidos por Render. Sitio y API figuran en `success` para `663c3f4b5321a4c848586b1a38f2850b4fa5822d`. El sitio respondió 200 con el mismo bundle y la API informó `online`. [Despliegue web](https://api.github.com/repos/juann-ign/sinfreno-Parking-Central-SaaS/deployments/8093556627/statuses) · [Despliegue API](https://api.github.com/repos/juann-ign/sinfreno-Parking-Central-SaaS/deployments/8093445679/statuses) |
| CI de ese commit | Tres jobs aprobados. 174 pruebas backend y 52 frontend, cero omitidas. [GitHub Actions](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45869435818) |
| QA pública en Edge | Login por HTTPS, foco en correo y navegación con Tab, ruta directa `/dashboard` y F5 con sesión cerrada, salud 200, CORS del sitio y rechazo de origen ajeno. Dos rutas privadas devolvieron 401. Login y discovery devolvieron 429 al superar sus cupos y se recuperaron después de la espera. [Detalle del recorrido](AUDITORIA_CIERRE_MVP_2026-11-26.md#b2-publico) |
| Instalación de datos | Cliente Docker conectado por TLS 1.3 con `verify-full` al endpoint directo. Migración `bc42ad61837e`. Cero usuarios en el control previo al bootstrap. |
| Evidencia histórica | `develop` en `4186728` aprobó 150 pruebas backend y 45 frontend. Los seis E2E de tickets se ejecutaron en Edge local. [CI de la base](https://github.com/juann-ign/sinfreno-Parking-Central-SaaS/actions/runs/45766285668) · [QA local](RELEASE_2026-11-15.md) |

**Próximo paso.** Completar el alta privada, cargar la sucursal ficticia y comprobar como ADMIN y OPERADOR el recorrido de caja, cobro, comprobante y actualización entre puestos. Verificar la persistencia tras el reinicio y registrar el resultado antes de integrar a `develop` y emitir `v1.0.0-mvp`. [Operar o recuperar la instalación](../deployment-render-neon.md) · [Caso de estudio](../portfolio.md)
