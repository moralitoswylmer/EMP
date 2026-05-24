# NOVA — Landing Page

Landing page premium para NOVA, empresa de desarrollo de software.

## Stack

- React 19 + Vite 8
- Tailwind CSS v4
- Framer Motion
- React Three Fiber (Three.js)
- Lucide React
- Groq IA (gratis, opcional)

## Inicio rápido

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

## Personalización

Edita `src/config/site.js` para cambiar:

- Nombre, textos y datos de contacto
- Número de WhatsApp
- Redes sociales
- Información del desarrollador (nombre, bio, tecnologías)
- Duración del loader (ms)

### Foto personal

En `site.js`, asigna la ruta de tu imagen:

```js
developer: {
  photo: '/tu-foto.jpg', // o import desde assets
}
```

### Proyectos y servicios

- `src/data/services.js`
- `src/data/projects.js`

## Chat de IA (Groq — gratis)

1. Crea cuenta en [console.groq.com](https://console.groq.com) y genera una API key.
2. Crea `.env` en la raíz (Vite **no** lee `.env.example`):

```env
VITE_GROQ_API_KEY=gsk-tu-clave-aqui
VITE_GROQ_MODEL=llama-3.3-70b-versatile
```

3. Reinicia: `npm run dev`

En el chat verás **"Groq listo"** y al responder **"IA activa · Groq"**.

- **Producción (Vercel):** variable `GROQ_API_KEY` + función `api/chat.js`.
- **Sin clave:** modo local inteligente (respuestas predefinidas).

> No subas `.env` a GitHub.

## Desplegar en Vercel (gratis)

### 1. Subir a GitHub

No subas `.env`. Solo el código.

### 2. Importar en Vercel

1. [vercel.com](https://vercel.com) → **Add New** → **Project** → tu repo.
2. Si el repo es la carpeta padre, en **Root Directory** pon: `Empresa_Nova`.
3. Framework: **Vite** (detectado solo).

### 3. Variable de entorno (obligatorio para el chat IA)

Antes del deploy (o después, pero luego **Redeploy**):

| Nombre | Valor | Entornos |
|--------|--------|----------|
| `GROQ_API_KEY` | `gsk_xxxxxxxx` (tu clave de [console.groq.com/keys](https://console.groq.com/keys)) | Production, Preview, Development |

- El nombre debe ser exactamente **`GROQ_API_KEY`** (sin `VITE_` en producción).
- No uses comillas ni espacios al pegar la clave.
- Después de guardar: **Deployments** → los tres puntos del último deploy → **Redeploy**.

### 4. Comprobar

Abre tu sitio → chat → pregunta algo. No debe salir el error naranja de la API key.

Si sigue fallando:

- Confirma que la clave empieza por `gsk_`.
- Revisa que el **Root Directory** sea `Empresa_Nova` (donde está la carpeta `api/`).
- Haz **Redeploy** tras cambiar variables.

## Build producción

```bash
npm run build
npm run preview
```

## Estructura

```
src/
├── components/     # UI reutilizable (Loader, Navbar, Button…)
├── sections/       # Secciones de la landing
├── hooks/          # Lógica (scroll, chat)
├── data/           # Contenido estático
├── config/         # Configuración global
└── img/            # Video loader (nova.mp4)
```
