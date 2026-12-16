from sqlalchemy import Column, Integer, String
from database import Base

#representa la tabla de libros
class Libro(Base):
    __tablename__= "Libros"

    #ID autoincremental y llave primaria
    id = Column(Integer,primary_key=True,autoincrement=True)

    #Titulo del libro(string obligatoria)
    titulo=Column(String(255), nullable=False)

    #Autor (string)
    autor=Column(String(255), nullable=False)

    #Rating (Integer)
    rating= Column(Integer,nullable=False)