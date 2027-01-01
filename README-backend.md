# Cuentas y grupos

La web sigue siendo estática; el servidor Node de este proyecto guarda cuentas, grupos y las fichas compartidas.

## Ejecutar en una computadora

1. Instala Node.js 20 o superior.
2. En la carpeta del proyecto, ejecuta `npm start`.
3. Abre `http://localhost:3000/` en el navegador. `server.mjs` sirve tanto la web como la API; no abras `index.html` directamente ni uses Live Server, porque puede recargar la página cuando se guarda una tirada.
4. En «Dirección del servidor», deja `http://localhost:3000`. Para una API alojada, escribe su URL pública HTTPS.

Para que tus amigos entren desde otras redes, despliega el servidor Node en un hosting que mantenga el proceso activo y tenga almacenamiento persistente. El repositorio guarda el código, pero no ejecuta el servidor por sí mismo.

Las cuentas no usan correo y no tienen recuperación de contraseña: el servidor almacena una derivación scrypt con sal, nunca la contraseña original. Si se borra `data/accounts.json`, se pierden las cuentas, personajes, grupos, mensajes y fichas compartidas. Conserva una copia de ese archivo.

Las sesiones duran 30 días y sobreviven al reinicio del proceso; al cerrar sesión se revoca el token actual. Las contraseñas y los tokens de sesión se guardan como hashes. Las escrituras del servidor se procesan en orden y reemplazan el archivo de datos de forma atómica para evitar perder mensajes si varias personas actúan a la vez. Hay que iniciar sesión para crear y editar personajes; se guardan en la cuenta y se pueden abrir desde distintos equipos. Los personajes que ya estaban guardados en el navegador se importan automáticamente a la primera cuenta que inicie sesión; si un ID ya existe en esa cuenta, se conserva la versión de la cuenta. Para compartir una ficha con un grupo, cada jugador todavía debe pulsar «Compartir personaje guardado». En la sala se puede elegir entre las fichas propias y las que compartieron otros miembros; estas últimas son de solo lectura. La sala se actualiza sin recargar la página e incluye chat, tiradas y las acciones del personaje propio. Si el navegador recarga la página mientras una sala está abierta, al volver a iniciar sesión se recupera esa sala. Solo quien creó el grupo puede borrarlo; los demás miembros pueden salir.
