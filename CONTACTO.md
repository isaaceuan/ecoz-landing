# Cotizaciones por correo

El formulario envía JSON a `POST /api/contacto` en el mismo dominio. La función de Node.js usa Nodemailer con TLS en `smtp.hostinger.com:465`. El destinatario siempre es el correo de ventas de `src/lib/contact.js`. La dirección del cliente se utiliza en Reply-To. WhatsApp sigue funcionando por separado.

## Activación

1. Antes de publicar, configura `SMTP_PASS` como variable privada del entorno correspondiente en Vercel. Por defecto se autentica con el buzón de ventas. Para usar un buzón de envío independiente, configura también `SMTP_USER` y usa su contraseña. Evita el prefijo `VITE_` y nunca subas las credenciales al repositorio.
2. Despliega después de configurar el entorno. Si falta la contraseña, la API devuelve 503 y el cliente conserva sus datos. No hay reenvío automático a Formspree.
3. Comprueba la recepción de una solicitud autorizada en Hostinger y el destinatario de la opción Responder. La aceptación SMTP no garantiza la entrega en la bandeja principal.

## Pruebas

Vercel BotID Basic protege únicamente los envíos POST a `/api/contacto`. El cliente inicia el desafío invisible en la compilación de producción. El servidor verifica la solicitud antes de usar SMTP. Si la comprobación falla, el cliente conserva los datos y puede elegir WhatsApp. La detección real se comprueba en un despliegue de Vercel. En `vercel dev`, BotID simula un visitante humano.

`node --test` usa un servidor SMTP local sin credenciales reales. Para probar la función junto con el sitio usa `vercel dev`. El servidor de Vite por sí solo no ejecuta las funciones de Vercel.

La protección en memoria limita a cinco intentos por IP y minuto y bloquea solicitudes idénticas durante un minuto por instancia. El estado se pierde al reiniciar y no se comparte entre instancias. Para imponer una cuota global se necesita un control compartido.
