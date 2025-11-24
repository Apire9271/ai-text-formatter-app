# AI Text Formatter - Backend

Backend desarrollado con FastAPI para formatear texto usando OpenAI.

## 🚀 Instalación

1. Crear un entorno virtual:
```bash
python -m venv venv
```

2. Activar el entorno virtual:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. Instalar dependencias:
```bash
pip install -r requirements.txt
```

4. Configurar variables de entorno:
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env y agregar tu API key de OpenAI
OPENAI_API_KEY=tu_api_key_real_aqui
OPENAI_MODEL_NAME=gpt-4o-mini
```

## 🏃 Ejecutar

Desde la raíz del proyecto:
```bash
uvicorn app.main:app --reload --port 8000
```

O desde la carpeta backend:
```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

La API estará disponible en `http://localhost:8000`

## 📚 Documentación

Una vez ejecutando el servidor, puedes acceder a:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 🔌 Endpoints

### GET /
Endpoint de salud de la API.

### POST /format
Formatea un texto según el estilo especificado.

**Request Body:**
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

## 🏗️ Estructura

```
backend/
├── app/
│   ├── core/
│   │   ├── config.py          # Configuración y settings
│   │   └── ai_client.py       # Cliente de OpenAI
│   ├── services/
│   │   └── formatter_service.py  # Lógica de negocio
│   ├── schemas.py             # Modelos Pydantic
│   └── main.py                # Aplicación FastAPI
├── requirements.txt
├── .env.example
└── README-backend.md
```

