from pydantic import BaseModel, Field


class FormatRequest(BaseModel):
    text: str = Field(..., min_length=1, description="Texto original a formatear")
    style: str = Field(..., min_length=1, description="Estilo de formateo deseado")


class FormatResponse(BaseModel):
    original_text: str
    formatted_text: str
    style: str

