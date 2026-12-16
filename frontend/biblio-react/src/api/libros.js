import axios from 'axios';

const urlBase = "http://localhost:8080/api/libros";

const api = axios.create({
    baseURL: urlBase,
});

async function listarLibros() {
    try {
        const respuesta = await api.get('/');
        return respuesta.data;
    }catch (error){
        console.error('Erro al listar libros:',error);
        throw error;
    }
}


async function crearLibro(libro) {
    if (!libro.titulo ||  libro.titulo.trim() === '') {
        throw new Error("El título del libro es obligatorio");
    }
    if (!libro.autor || libro.autor.trim() === '') {
        throw new Error("El autor del libro es obligatorio");
    }

    const rating = Number(libro.rating);
    if (isNaN(rating) || rating < 1 || rating > 5) {
        throw new Error("El rating del libro debe ser un número entre 1 y 5");
    }

    try{
        const respuesta = await api.post('/', libro);
        return respuesta.data;
    } catch (error) {
        console.error('Error al crear libro:', error);
        throw error;

    }
}

async function obtenerLibroPorId(id) {
    try {
        const respuesta = await api.get(`/${id}`);
        return respuesta.data;
    } catch (error) {
        console.error(`Error al obtener libro por ID ${id}:`, error);
        throw error;
    } 

}

async function actualizarLibro(id, libro) {

    if (!libro.titulo || libro.titulo.trim() === '') {
        throw new Error("El título del libro es obligatorio");
    }

    if (!libro.autor || libro.autor.trim() === '') {
        throw new Error("El autor del libro es obligatorio");
    }

    const rating = Number(libro.rating);

    if (isNaN(rating) || rating < 1 || rating > 5) {
        throw new Error("El rating del libro debe ser un número entre 1 y 5");
    }
    
    try{
        const respuesta = await api.put(`/${id}`, libro);
        return respuesta.data;
    }catch (error) {
        console.error(`Error al actualizar libro con ID ${id}:`, error);
        throw error;
    }
}

async function eliminarLibro(id) {
    try {
        const respuesta = await api.delete(`/${id}`);   
        return respuesta.data;
    } catch (error) {
        console.error(`Error al eliminar libro con ID ${id}:`, error);
        throw error;
    }
}


export {api, urlBase, listarLibros,crearLibro, obtenerLibroPorId, actualizarLibro, eliminarLibro};


