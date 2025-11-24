from openai import OpenAI
from app.core.config import settings


def format_text(style: str, original_text: str) -> str:
    """
    Formatea un texto usando OpenAI según el estilo especificado.
    
    Args:
        style: El estilo de formateo deseado
        original_text: El texto original a formatear
    
    Returns:
        El texto formateado según el estilo
    """
    client = OpenAI(api_key=settings.OPENAI_API_KEY)
    
    system_prompt = (
        "Eres un asistente que reescribe texto en distintos estilos. "
        "Siempre respondes solo con el texto final, sin explicaciones adicionales. "
        "No agregues prefijos como 'Texto formateado:' o similares. "
        "Solo devuelve el texto transformado directamente."
    )
    
    user_prompt = f"""
Reescribe el siguiente texto en estilo: {style}

Texto original:
{original_text}

Devuelve únicamente el texto reescrito, sin explicaciones ni comentarios adicionales.
"""
    
    try:
        response = client.chat.completions.create(
            model=settings.OPENAI_MODEL_NAME,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.7,
            max_tokens=2000
        )
        
        formatted_text = response.choices[0].message.content.strip()
        return formatted_text
    except Exception as e:
        raise Exception(f"Error al formatear texto con OpenAI: {str(e)}")

