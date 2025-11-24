# AI Text Formatter App

Una aplicación web minimalista y elegante que utiliza inteligencia artificial para transformar texto en distintos estilos (profesional, informal, resumen, tweet, storytelling, etc.).

## 🎯 Características

- ✨ Interfaz limpia y moderna con Tailwind CSS
- 🤖 Integración con OpenAI para formateo inteligente
- 📋 Historial de las últimas transformaciones
- 📱 Diseño responsive
- ⚡ Backend rápido con FastAPI
- 🎨 Múltiples estilos de formateo disponibles

## 🏗️ Arquitectura

El proyecto está dividido en dos partes principales:

### Backend (FastAPI)
- API REST con FastAPI
- Integración con OpenAI
- Validación con Pydantic
- CORS configurado para desarrollo

### Frontend (React + Vite + TypeScript)
- React 18 con TypeScript
- Vite para desarrollo rápido
- Tailwind CSS para estilos
- Componentes modulares y reutilizables

## 🚀 Instalación y Uso

### Prerrequisitos

- Python 3.8+
- Node.js 18+
- API Key de OpenAI

### Backend

1. Navegar a la carpeta del backend:
```bash
cd backend
```

2. Crear entorno virtual:
```bash
python -m venv venv
```

3. Activar entorno virtual:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

4. Instalar dependencias:
```bash
pip install -r requirements.txt
```

5. Configurar variables de entorno:
```bash
# Crear archivo .env en la carpeta backend/
OPENAI_API_KEY=tu_api_key_aqui
OPENAI_MODEL_NAME=gpt-4o-mini
```

6. Ejecutar el servidor:
```bash
uvicorn backend.app.main:app --reload --port 8000
```

El backend estará disponible en `http://localhost:8000`

### Frontend

1. Navegar a la carpeta del frontend:
```bash
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar en modo desarrollo:
```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## 📚 Documentación de la API

Una vez ejecutando el backend, puedes acceder a:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Endpoints

#### `GET /`
Endpoint de salud de la API.

#### `POST /format`
Formatea un texto según el estilo especificado.

**Request:**
```json
{
  "text": "Texto original a formatear",
  "style": "Profesional"
}
```

**Response:**
```json
{
  "original_text": "Texto original a formatear",
  "formatted_text": "Texto formateado...",
  "style": "Profesional"
}
```

## 🎨 Estilos Disponibles

- Profesional
- Informal / cercano
- Resumen corto
- Estilo email formal
- Estilo tweet (máx. 280 caracteres)
- Bullet points
- Storytelling / narrativo
- Motivacional

## 📁 Estructura del Proyecto

```
.
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── ai_client.py
│   │   ├── services/
│   │   │   └── formatter_service.py
│   │   ├── schemas.py
│   │   └── main.py
│   ├── requirements.txt
│   ├── .env.example
│   └── README-backend.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TextInputPanel.tsx
│   │   │   ├── StyleSelector.tsx
│   │   │   ├── ResultPanel.tsx
│   │   │   └── HistoryPanel.tsx
│   │   ├── lib/
│   │   │   └── api.ts
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   └── tsconfig.json
├── .gitignore
└── README.md
```

## 🛠️ Tecnologías Utilizadas

### Backend
- FastAPI
- OpenAI API
- Pydantic
- Python-dotenv
- Uvicorn

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- PostCSS

## 📝 Notas

- Asegúrate de tener una API key válida de OpenAI
- El modelo por defecto es `gpt-4o-mini` (puedes cambiarlo en el `.env`)
- El historial guarda las últimas 5 transformaciones
- El frontend está configurado para conectarse a `http://localhost:8000`

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso en portfolios y proyectos personales.

