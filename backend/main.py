from fastapi import FastAPI
from api.libros import router as libros_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Biblioteca Personal",
    description="Backend REST con FASTAPI para gestión de libros",
    version="1.0.0"
)

origins = [
    "http://localhost:4200",#ANGULAR
    "http://localhost:5173"  #REACT VITE
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


#Endpoint Raiz
@app.get("/")
def home():
    return {"mensaje":"API biblioteca funciona correctamente"}

app.include_router(libros_router)
