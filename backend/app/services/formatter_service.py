from app.schemas import FormatRequest, FormatResponse
from app.core.config import Settings
from app.core.ai_client import format_text


async def format_text_service(
    request: FormatRequest,
    settings: Settings
) -> FormatResponse:
    """
    Servicio que formatea un texto según el estilo especificado.
    
    Args:
        request: Request con el texto y estilo
        settings: Configuración de la aplicación
    
    Returns:
        Response con el texto original, formateado y estilo usado
    
    Raises:
        ValueError: Si el texto está vacío
        Exception: Si hay un error al formatear con OpenAI
    """
    if not request.text or not request.text.strip():
        raise ValueError("El texto no puede estar vacío")
    
    if not request.style or not request.style.strip():
        raise ValueError("El estilo no puede estar vacío")
    
    formatted_text = format_text(request.style, request.text.strip())
    
    return FormatResponse(
        original_text=request.text,
        formatted_text=formatted_text,
        style=request.style
    )

