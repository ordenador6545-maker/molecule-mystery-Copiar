MOLECULE MYSTERY MULTIPLAYER — PUBLICAR GRATIS EN RENDER

Este proyecto es una aplicación web Node.js con Express y Socket.IO. Para que varias personas jueguen juntas desde móviles, debe publicarse como un servicio web (Web Service), no como una página estática.

COSTE
- En Render, selecciona siempre el plan Free ($0/mes).
- No selecciones ningún plan Starter ni añadas servicios de pago.
- El servicio gratuito se duerme tras 15 minutos sin tráfico y puede tardar aproximadamente un minuto en volver a arrancar.
- Render puede reiniciar servicios gratuitos. Las salas activas se guardan en memoria y se pierden cuando el servidor se reinicia. Se puede crear una sala nueva.

PASOS
1. Crea una cuenta gratuita en https://github.com si no tienes una.
2. En GitHub, crea un repositorio nuevo (por ejemplo, molecule-mystery). Puedes hacerlo privado o público si Render tiene acceso al repositorio mediante la conexión de GitHub.
3. Descomprime este ZIP en tu ordenador.
4. Sube al repositorio todos los elementos que contiene el ZIP, manteniendo la carpeta public y sus archivos dentro de ella. En GitHub, usa Add file > Upload files y confirma los cambios con Commit changes.
5. Crea una cuenta gratuita en https://render.com.
6. En Render, selecciona New > Web Service y conecta tu cuenta de GitHub.
7. Selecciona el repositorio molecule-mystery.
8. Configura:
   - Runtime: Node
   - Build Command: npm install
   - Start Command: npm start
   - Instance Type / Plan: Free
9. Pulsa Deploy Web Service.
10. Cuando termine, Render mostrará una URL pública terminada en onrender.com. Ábrela para comprobar el juego y compártela con los jugadores.

IMPORTANTE
- La aplicación usa el puerto asignado por Render automáticamente (process.env.PORT).
- La ruta /health sirve como comprobación de estado.
- El juego admite hasta 12 jugadores por sala y 5 rondas.
- Las salas y puntuaciones viven en memoria del servidor; no son un historial permanente.
- Las estructuras moleculares se cargan desde PubChem y necesitan conexión a Internet.
