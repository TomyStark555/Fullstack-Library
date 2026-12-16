from pydantic import BaseModel, Field, field_validator
from typing import Optional

class LibroBase(BaseModel):

    titulo: str = Field(...,min_length=1, description="Título del libro")
    autor: str = Field(...,min_length=1,description="Autor del Libro")
    rating: int = Field(
        ...,ge=1, le=5,
        description="Calificacion del 1 al 5"
    )

    @field_validator("titulo","autor")
    def no_vacios(cls, valor):
        if not valor.strip():
            raise ValueError("El campo no puede estar vacío")
        return valor

class LibroCreate(LibroBase):
    pass

class LibroUpdate(BaseModel):

    titulo: Optional[str] = Field(None, min_length=1)
    autor: Optional[str] = Field(None, min_length=1)
    rating: Optional[int] = Field(None, ge=1, le=5)

    @field_validator("titulo", "autor")
    def no_vacios_opcional(cls, valor):
        if valor is not None and not valor.strip():
            raise ValueError("El campo no puede estar vacío")
        return valor


class LibroRead(BaseModel):

    id: int
    titulo: str
    autor: str
    rating: int

    model_config = {
        "from_attributes": True
    }



