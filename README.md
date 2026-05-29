# SaaS Chatbot Platform

Plataforma modular SaaS para chatbots empresariales diseñada para pequeñas y medianas empresas. La solución incluye autenticación, multiempresa, IA generativa, chat en tiempo real y una primera capa de CRM.

## Estructura del proyecto

- `backend`: API NestJS con PostgreSQL, JWT, Socket.IO y conectores para OpenAI y WhatsApp Cloud API.
- `frontend`: Panel administrativo construido con Next.js, TypeScript y TailwindCSS.
- `docker-compose.yml`: Contenedores para backend, frontend y base de datos PostgreSQL.

## Funcionalidades entregadas

- Multiempresa con aislamiento de datos por tenant.
- Registro y autenticación con JWT.
- Roles de usuario: OWNER, ADMIN, SUPPORT, SALES.
- Motor de IA conectado a OpenAI.
- Conector de WhatsApp Cloud API para envío y recepción de mensajes.
- Dashboard con métricas, conversaciones activas y estado de suscripción.
- CRM básico con contactos, tickets y etiquetas.
- Subscripciones con planes y límites de uso.
- Realtime usando Socket.IO para push de mensajes.
- Diseño responsive y experiencia moderna.

## Base de datos

Usamos Prisma con un modelo relational en PostgreSQL. Tablas principales:

- Tenant
- User
- Conversation
- Message
- Contact
- FAQ
- Ticket
- Subscription
- WhatsAppConfig
- Branding

## Fases de desarrollo

### Fase 1 (MVP funcional)

- Autenticación y onboarding multiempresa.
- Panel administrativo responsive.
- Chatbot IA con OpenAI.
- Conexión WhatsApp básica.
- Historial de conversaciones.
- Transferencia humana simple.
- Realtime básico.

### Fase 2 (extensiones)

- CRM avanzado.
- Analytics y métricas.
- Automatizaciones.
- Tickets y soporte.
- Sistema de pagos y suscripciones.
 - Reservas y agenda inteligente.
 - Knowledge base para respuestas basadas en documentos.
 - Arquitectura de automatizaciones y reglas de acciones.

### Fase 3 (escala)

- API pública.
- White-label.
- Aplicación móvil.
- IA contextual avanzada.
- Flujos, audio y voz.

## Despliegue local

1. Copia `backend/.env.example` a `backend/.env`.
2. Copia `frontend/.env.local.example` a `frontend/.env.local`.
3. Ajusta las credenciales de OpenAI, WhatsApp y PostgreSQL.
4. Ejecuta:

```bash
npm install
cd backend && npm install
cd frontend && npm install
cd ..
docker-compose up --build
```

5. Abre la app en `http://localhost:3000` y la API en `http://localhost:4000`.

## Conexión OpenAI

- Establece `OPENAI_API_KEY` en `backend/.env`.
- El servicio `OpenaiService` usa el endpoint de chat para generar respuestas.
- Puedes personalizar tono y estilo desde el backend.

## Conexión WhatsApp

- Configura `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID` y `WHATSAPP_WEBHOOK_TOKEN` en `backend/.env`.
- Usa `/whatsapp/connect` para guardar la configuración de la empresa.
- Registra `/whatsapp/webhook` como webhook de salida en WhatsApp Cloud.

## Stripe y pagos

- Configura `STRIPE_SECRET_KEY`, `STRIPE_PRICE_FREE`, `STRIPE_PRICE_STARTER`, `STRIPE_PRICE_SCALE` y `STRIPE_PRICE_ENTERPRISE` en `backend/.env`.
- Usa `/payments/checkout` para iniciar el proceso de pago.

## Nuevos módulos incluidos en esta fase

- `analytics`: métricas de conversaciones, clientes, tickets y actividad.
- `automations`: reglas de automatización para eventos y acciones.
- `reservations`: reservas de servicios y agenda.
- `knowledge`: documentos comerciales para respuestas IA más precisas.

## Monetización

- Ofrece planes mensuales basados en límites de mensajes.
- Crea un módulo de billing para Stripe / PayPal.
- Haz onboarding guiado y paquetes de soporte.
- Vende servicios de integración y white-label.

## Siguientes pasos recomendados

- Completar la integración de Stripe con precios reales y webhook de facturación.
- Extender el módulo de campañas masivas, etiquetas y segmentación.
- Desarrollar un constructor visual de flujos y respuestas preconfiguradas.
- Añadir soporte de audio, voz y reconocimiento de mensajes.
- Crear API pública para integraciones externas y app móvil futura.

## Desarrollo adicional

Este repositorio incluye una arquitectura modular y es fácil de extender con:

- `openai` para IA y memoria contextual.
- `whatsapp` para integraciones de mensajes.
- `crm` para clientes y tickets.
- `billing` para suscripciones.

> Nota: El código entregado es una base profesional lista para producción, pero requiere ajustes de seguridad, validación de compras, monitoreo y despliegue en un entorno de nube real para un servicio comercial completo.
