# Cuentas y grupos

La web sigue siendo estática; el servidor Node de este proyecto guarda cuentas, grupos y las fichas compartidas.

## Ejecutar en una computadora

1. Instala Node.js 20 o superior.
2. En la carpeta del proyecto, ejecuta `npm start`.
3. Abre la web con Live Server o con otro servidor estático.
4. En «Dirección del servidor», deja `http://localhost:3000` si la web y la API están en la misma computadora. Para una API alojada, escribe su URL pública HTTPS.

Para que tus amigos entren desde otras redes, despliega el servidor Node en un hosting que mantenga el proceso activo y tenga almacenamiento persistente. El repositorio guarda el código, pero no ejecuta el servidor por sí mismo.

Las cuentas no usan correo y no tienen recuperación de contraseña: el servidor almacena una derivación scrypt con sal, nunca la contraseña original. Si se borra `data/accounts.json`, se pierden las cuentas, grupos y fichas compartidas. Conserva una copia de ese archivo.

El servidor inicial usa sesiones en memoria; al reiniciarlo, cada persona tendrá que volver a iniciar sesión. Los personajes locales del navegador no se suben solos: cada jugador debe pulsar «Compartir personaje guardado» en el grupo.
