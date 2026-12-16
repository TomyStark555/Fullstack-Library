#router encargado de exponer las rutas relacionadas con Libros.


from fastapi import APIRouter, Depends, HTTPException, Path
from typing import List
from sqlalchemy.orm import Session

from database import get_db
from services.libro_service import (listar_libros,
                                    crear_libro,
                                    obtener_libro_por_id,
                                    actualizar_libro,
                                    eliminar_libro
                                    )
from schemas import LibroRead, LibroCreate, LibroUpdate

#crear un router con prefijo y etiqueta

router = APIRouter(
    prefix="/api/libros",
    tags=["Libros"]
)

@router.get("/", response_model=List[LibroRead])
def obtener_libros(db: Session = Depends(get_db)):
    #endpoint que devuelve la lista completa de libros
    #utiliza la capa de servicios para acceder a la base de datos.

    libros = listar_libros(db)
    return libros

#Peticion de tipo POST /api/libros
@router.post("/", response_model=LibroRead, status_code=201)
def crear_libro_endpoint(datos: LibroCreate, db: Session = Depends(get_db)):

    #crea un libro nuevo en la base de datos
    #Recibe un cuerpo JSON validado con LibroCreate

    nuevo_libro = crear_libro(db, datos)
    return nuevo_libro

@router.get("/{id}", response_model=LibroRead)
def obtener_libro_endpoint(
    id: int = Path(...,gt=0, description="ID del libro"),
    db: Session = Depends(get_db)
):
    libro = obtener_libro_por_id(db, id)
    if not libro:
        raise HTTPException(
            status_code=404,
            detail=f"Libro con id: {id} no encontrado"
        )

    return libro

#PUT /api/libro/{id}
@router.put(
    "/{id}",
    response_model=LibroRead,
    status_code=200
)
def actualizar_libro_endpoint(
        id: int = Path(...,gt=0,description="Id del libro a actualizar"),
        datos: LibroUpdate = None,
        db: Session = Depends(get_db)
):
    libro_actualizado = actualizar_libro(db, id, datos)

    if not libro_actualizado:
        raise HTTPException(
            status_code=404,
            detail=f"Libro con id:{id} no encontrado"
        )

    return libro_actualizado

#DELETE /api/libros/{id}
@router.delete(
    "/{id}",
    status_code=204
)

def eliminar_libro_endpoint(
    id:int = Path(...,gt=0, description="ID del libro a eliminar"),
    db: Session = Depends(get_db)
):
    #Elimina un libro por su ID, devuelve 204 si se eliminó o 404 si no existe
    resultado = eliminar_libro(db, id)

    if not resultado:
        raise HTTPException(
            status_code=404,
            detail=f"Libro con id {id} no encontrado"
        )
    return None

