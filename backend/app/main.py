from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import FormatRequest, FormatResponse
from app.services.formatter_service import format_text_service
from app.core.config import settings

app = FastAPI(
    title="AI Text Formatter API",
    description="API para formatear texto usando IA",
    version="1.0.0"
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Endpoint de salud de la API"""
    return {
        "name": "AI Text Formatter API",
        "status": "ok",
        "version": "1.0.0"
    }


@app.post("/format", response_model=FormatResponse)
async def format_text_endpoint(request: FormatRequest):
    """
    Endpoint principal para formatear texto.
    
    Recibe un texto y un estilo, y devuelve el texto formateado.
    """
    try:
        result = await format_text_service(request, settings)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error al formatear el texto: {str(e)}"
        )

