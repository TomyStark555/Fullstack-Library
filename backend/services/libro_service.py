#capa de servicios encargada de la logica relacionada con los libros

from sqlalchemy.orm import Session
from models.libro import Libro
from schemas import LibroCreate, LibroUpdate


def listar_libros(db: Session):

    #Devuelve lista con todos los libros en la bd
    #parametros: db(Session) : Sesion de la bd proporcionada por FASTAPI
    #retorna: lista de instancias del modelo Libro


    return db.query(Libro).all()

def crear_libro(db: Session, datos: LibroCreate):
    #crea un nuevo libro en la base de datos usando los datos validados del esquema LibroCreate

    #crear instancia del modelo usando los datos recibidos
    nuevo_libro = Libro(
        titulo = datos.titulo,
        autor = datos.autor,
        rating = datos.rating
    )
    db.add(nuevo_libro)
    db.commit()
    db.refresh(nuevo_libro)

    return nuevo_libro

def obtener_libro_por_id(db:Session, id: int):
    #obtiene libro por ID , RETORNA libro si existe , de lo contrario NONE

    return db.query(Libro).filter(Libro.id == id).first()

def actualizar_libro(db: Session, id: int, datos: LibroUpdate):

    libro = obtener_libro_por_id(db, id)
    if not libro:
        return None

    if datos.titulo is not None:
        libro.titulo = datos.titulo

    if datos.autor is not None:
        libro.autor = datos.autor

    if datos.rating is not None:
        libro.rating = datos.rating

    db.commit()
    db.refresh(libro)
    return libro

def eliminar_libro(db:Session, id: int):
    #Elimina un libro de la base de datos si existe.
    #Retorna True si se elimino o None si no existe

    libro = obtener_libro_por_id(db,id)
    if not libro:
        return None

    db.delete(libro)
    db.commit()
    return True

