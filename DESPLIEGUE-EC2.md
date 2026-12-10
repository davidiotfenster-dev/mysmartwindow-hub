# Puesta en producción en la EC2 (y cómo actualizarla después)

Guía concreta para la máquina de AWS: Ubuntu, Docker ya instalado, usuario
`deploy`, carpeta `/opt/iotfenster-web`, IP `52.209.147.26`. La parte de
nginx, dominio, DNS y HTTPS no está aquí: ésa la hace el administrador del
servidor después, cuando el sitio ya responda.

La guía general, con la teoría y las alternativas, está en
[`DEPLOY.md`](DEPLOY.md). Esto es la versión corta para esta máquina.

---

## Antes de empezar

Todo esto se hace **una sola vez**. Desde tu PowerShell:

```bash
ssh deploy@52.209.147.26
```

Y ya dentro de la máquina, comprueba que el usuario está preparado:

```bash
docker ps && cd /opt/iotfenster-web && touch prueba.txt && ls -l && rm prueba.txt
```

Si `docker ps` responde sin pedir `sudo` y el `touch` no da error, adelante.

---

## 1 · Bajar el proyecto

```bash
cd /opt/iotfenster-web
git clone https://github.com/davidiotfenster-dev/mysmartwindow-hub.git .
```

El punto final es importante: clona **dentro** de la carpeta que ya existe en
vez de crear otra por debajo.

Si el repositorio es privado, GitHub pedirá usuario y contraseña. La
contraseña normal ya no sirve: hay que generar un *personal access token* en
GitHub (Settings → Developer settings → Tokens) y pegarlo donde pide la
contraseña.

---

## 2 · Los secretos del CMS

No están en el repositorio, y no deben estarlo. Se generan aquí:

```bash
cd /opt/iotfenster-web
cp cms/.env.example cms/.env
node -e "for(let i=0;i<6;i++)console.log(require('crypto').randomBytes(16).toString('base64'))"
```

Ese comando escupe seis líneas. Abre `cms/.env` con `nano cms/.env` y pega
una en cada campo: `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`,
`JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY`. Se guarda con
`Ctrl+O`, `Enter`, y se sale con `Ctrl+X`.

> Si el servidor no tiene `node` fuera de Docker, sirve igual:
> `docker run --rm node:22-alpine node -e "for(let i=0;i<6;i++)console.log(require('crypto').randomBytes(16).toString('base64'))"`

---

## 3 · La dirección del sitio

Ésta es la única parte donde es fácil equivocarse. Hay dos variables que
parecen lo mismo y no lo son:

| Variable | Cuándo se usa | Si la cambias después |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | al **construir** la imagen | hay que **reconstruir** — queda incrustada en el código |
| `STRAPI_URL` | en cada **arranque** | basta reiniciar el contenedor |

Mientras no haya dominio, ponla con la IP. Edita `docker-compose.yml`
(`nano docker-compose.yml`) y deja el servicio `web` así:

```yaml
  web:
    build:
      context: .
      args:
        NEXT_PUBLIC_SITE_URL: http://52.209.147.26:3000
```

Cuando el administrador ponga el dominio real, se cambia esa línea por
`https://manuales.eldominio.com` y se vuelve a construir. Es el paso 6 de
más abajo, cinco minutos.

> Desde el 2026-12-10 las imágenes de producción las construye GitHub
> Actions: el dominio que cuenta es el de `build-args` en
> `.github/workflows/imagenes.yml` (ahora `https://www.iotfenster.com`).
> El de `docker-compose.yml` solo vale para construir en local.

`STRAPI_URL` ya viene bien puesta (`http://cms:1337`, el nombre interno del
contenedor): no la toques.

---

## 4 · Levantarlo

```bash
cd /opt/iotfenster-web
docker compose up -d --build
```

La primera vez tarda varios minutos: construye las dos imágenes. Cuando
termine:

```bash
docker compose ps
```

Tienen que salir `web` y `cms` en estado `running`. Compruébalo desde la
propia máquina antes de mirar nada por fuera:

```bash
curl -I http://127.0.0.1:3000/es
curl -I http://127.0.0.1:1337/admin
```

Los dos deben responder `200`.

> Si desde tu casa no cargan `http://52.209.147.26:3000`, no es el proyecto:
> es el grupo de seguridad de AWS, que tiene que abrir esos puertos. Eso lo
> ve el administrador del servidor.

---

## 5 · Primer arranque del CMS (sólo una vez)

1. Entra en `http://52.209.147.26:1337/admin` y crea el usuario
   administrador. Guarda la contraseña en un gestor, no en un papel.
2. Dentro: **Settings → API Tokens → Create new API Token**. Nombre `seed`,
   tipo **Full access**. Copia el token: sólo se ve una vez.
3. Carga el catálogo de partida. Esto **se lanza desde tu ordenador**, no
   desde el servidor: la imagen de la web lleva sólo lo necesario para
   servir, sin los scripts ni el catálogo. Abre un túnel en una terminal:

   ```bash
   ssh -L 1337:localhost:1337 deploy@52.209.147.26
   ```

   Y en otra, dentro de tu copia del proyecto:

   ```bash
   STRAPI_URL=http://localhost:1337 STRAPI_API_TOKEN=tu-token node scripts/seed-cms.mjs
   ```

   Mientras el túnel esté abierto, `localhost:1337` es el CMS del servidor.
   Así no hace falta abrir ese puerto a internet.

4. Sube los PDF de los manuales, también desde tu ordenador y por el mismo
   túnel. Primero en seco, para ver que cada fichero encuentra su recurso:

   ```bash
   STRAPI_URL=http://localhost:1337 node scripts/subir-pdfs.mjs ./documentos-es es --simular
   ```

   Y si la lista sale bien, de verdad:

   ```bash
   STRAPI_URL=http://localhost:1337 STRAPI_API_TOKEN=tu-token node scripts/subir-pdfs.mjs ./documentos-es es
   STRAPI_URL=http://localhost:1337 STRAPI_API_TOKEN=tu-token node scripts/subir-pdfs.mjs ./documentos-it it
   ```

4. **Cierra el registro público**, que viene abierto de serie:
   **Settings → Users & Permissions → Advanced settings** y desactiva
   *Enable sign-ups*. Este sitio no tiene usuarios registrados; si se queda
   abierto, cualquiera puede darse de alta.

---

## 6 · Actualizar cuando hagas cambios

Aquí está lo que preguntabas. Hay **dos tipos de cambio** y sólo uno obliga a
tocar el servidor.

### Cambios de contenido → no se despliega nada

Textos, resúmenes, fotos, recursos nuevos, traducciones, subir los PDF
italianos… todo eso se edita en `http://52.209.147.26:1337/admin` y **aparece
solo**. El sitio relee el CMS cada hora, así que como mucho tardas ese rato en
verlo. Si tienes prisa, ejecuta en el servidor `curl -X POST -H "x-revalidate-secret: $(sed -n 's/^REVALIDATE_SECRET=//p' /opt/iotfenster-web/.env)" http://127.0.0.1:3000/api/youtube` para vaciar la caché y sale al momento.

### Cambios de código → las imágenes las construye GitHub

El servidor **ya no construye nada**. Construir la web y el CMS en esta máquina
(3,8 GB de RAM, sin swap) la dejó sin memoria y dos horas caída el 2026-12-09.
Ahora:

1. Subes el código a `main` en GitHub.
2. GitHub Actions construye las dos imágenes (`.github/workflows/imagenes.yml`)
   y las publica en `ghcr.io/davidiotfenster-dev/mysmartwindow-hub-web` y
   `…-cms`. Tarda unos minutos; se sigue en la pestaña **Actions** del
   repositorio. Si sale en rojo, no se despliega nada y la web sigue como
   estaba.
3. Cuando está en verde, en el servidor:

```bash
cd /opt/iotfenster-web
git pull
docker compose pull
docker compose up -d
```

`git pull` trae el `docker-compose.yml` y el `Caddyfile`; `pull` descarga las
imágenes ya hechas (segundos, casi sin memoria); `up -d` cambia los
contenedores. La caída real es de unos segundos. La web espera a que el CMS
esté sano antes de arrancar, y si aun así leyera los datos de respaldo vacía
su caché sola cuando vuelve el CMS: ya no hace falta vaciarla a mano.

Si cambia el `Caddyfile`, además: `docker compose up -d --force-recreate caddy`.

**Volver a la versión anterior** si algo sale mal: cada imagen se guarda
también con la etiqueta `sha-<commit>` (los 7 primeros caracteres del commit,
los ves en GitHub):

```bash
IMAGE_TAG=sha-1a2b3c4 docker compose up -d
```

y para volver a la última, `docker compose up -d` sin `IMAGE_TAG`.

**Preparación, una sola vez:**

- En GitHub → repositorio → Settings → Secrets and variables → Actions →
  **Variables**, crea `NEXT_PUBLIC_GA_ID` con el ID de Google Analytics
  (`G-…`). Se incrusta al construir la web; sin ella la web sale sin GA4.
- El servidor tiene que poder descargar las imágenes. Si los paquetes de GHCR
  son privados, crea en GitHub (Settings de tu usuario → Developer settings →
  Personal access tokens → Tokens (classic)) un token con **solo**
  `read:packages`, y en el servidor:

  ```bash
  docker login ghcr.io -u davidiotfenster-dev
  ```

  pegando el token como contraseña. Queda guardado; no hay que repetirlo
  hasta que caduque el token.

**Si GitHub Actions no estuviera disponible**, se puede seguir construyendo
en el servidor como antes, pero por partes y mirando la memoria entre medias
(`free -m`): `docker compose build cms`, luego `docker compose build web`,
luego `docker compose up -d`.

**Lo que NO se pierde al actualizar:** todo el contenido del CMS y las
imágenes subidas. Viven en volúmenes de Docker (`strapi-data`,
`strapi-uploads`), fuera de los contenedores.

**Lo único que sí borra los datos** es `docker compose down -v`. Esa `-v` es
la que se lleva los volúmenes por delante. No la uses salvo que quieras
empezar de cero a propósito.

**Espacio en disco:** las imágenes viejas se acumulan. De vez en cuando,
`docker image prune -f` borra las que ya no usa ningún contenedor (no toca
datos).

---

## 7 · Comprobar que sigue todo bien

Después de cada actualización, desde la propia máquina:

```bash
docker compose ps                    # los dos en 'running'
curl -I http://127.0.0.1:3000/es     # 200
curl -s http://127.0.0.1:3000/sitemap.xml | head -5
```

En el sitemap tiene que salir la dirección real del sitio. Si sale
`localhost`, se construyó sin `NEXT_PUBLIC_SITE_URL`: la imagen que se usa en
producción la construye GitHub, así que corrige el `build-args` de
`.github/workflows/imagenes.yml` (y el de `docker-compose.yml`, para las
construcciones en local), sube el cambio y despliega como en el paso 6.

---

## 8 · Copia de seguridad

Merece la pena antes de cada cambio grande, y como tarea semanal:

```bash
cd /opt/iotfenster-web
docker compose exec cms tar czf - .tmp public/uploads > ~/backup-$(date +%F).tar.gz
```

Guarda ese fichero fuera de la máquina. Es todo el contenido editable del
sitio: si algún día se borra el servidor entero, con eso y el repositorio lo
levantas otra vez.

---

## Si algo falla

| Síntoma | Casi siempre es |
| --- | --- |
| El sitio carga pero sin fotos ni textos del CMS | el contenedor `cms` no está arriba: `docker compose ps` y `docker compose logs cms` |
| No carga nada desde fuera, pero `curl` local responde | puertos cerrados en el grupo de seguridad de AWS |
| El sitemap dice `localhost` | se construyó sin `NEXT_PUBLIC_SITE_URL` (paso 3) |
| `git pull` se queja de cambios locales | alguien editó ficheros en el servidor: `git status` para ver cuáles |
| Todo carga lentísimo (segundos por página, el panel del CMS no termina de abrir) con la máquina sin carga | la red interna de Docker degradada: ver abajo |

Para ver qué está pasando en cualquier momento:

```bash
docker compose logs -f web    # o cms
```

### La web va a goteo

Pasó el 2026-11-03, tras 42 días sin reiniciar: páginas de 13 s, el panel del
CMS en 12 minutos, y la máquina parada (CPU, memoria y disco bien). Lo lento
era la red interna de Docker que comparten Caddy, la web, el CMS y el panel:
todo lo que la cruzaba iba a 7-25 KB/s. No se sabe por qué se degradó.

Para confirmarlo, pide el mismo fichero grande a la web por dentro y por la red
de Docker (uno pequeño no sirve: esos iban rapidos incluso con la red mal):

```bash
docker exec iotfenster-web-web-1 node -e "const t=Date.now();fetch('http://127.0.0.1:3000/sitemap.xml').then(r=>r.text()).then(()=>console.log(Date.now()-t+'ms'))"
docker exec iotfenster-web-caddy-1 sh -c 'time wget -q -O /dev/null http://web:3000/sitemap.xml'
```

Si lo primero va en milisegundos y lo segundo tarda segundos, es esto. Se
arregla volviendo a crear la red. El panel interno (`/home/deploy/panel-iotfenster`)
está enganchado a esa misma red, así que se para primero y se arranca el
último; si no, `down` no puede borrar la red y no sirve de nada:

```bash
cd /home/deploy/panel-iotfenster && docker compose down
cd /opt/iotfenster-web && docker compose down     # sin -v: los datos no se tocan
docker compose up -d
cd /home/deploy/panel-iotfenster && docker compose up -d
```

En el `down` del sitio tiene que salir `Network iotfenster-web_default Removed`.
La caída es de uno o dos minutos.
