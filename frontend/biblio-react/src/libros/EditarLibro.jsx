import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { obtenerLibroPorId, actualizarLibro } from "../api/libros.js";

function mensajeDeError(error) {
    const detail = error.response?.data?.detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) {
        return detail.map((d) => `${d.loc?.join(".")}: ${d.msg}`).join("\n");
    }
    return error.message;
}

function EditarLibro() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [rating, setRating] = useState("");

    useEffect(() => {
        async function cargarLibro() {
            try {
                const libro = await obtenerLibroPorId(id);
                setTitulo(libro.titulo ?? "");
                setAutor(libro.autor ?? "");
                setRating(libro.rating ?? "");
            } catch (error) {
                console.error("Error al cargar el libro:", error);
                alert(mensajeDeError(error));
            }
        }
        cargarLibro();
    }, [id]);

    async function manejarSubmit(e) {
        e.preventDefault();
        try {
            await actualizarLibro(id, { titulo, autor, rating: Number(rating) });
            alert("Libro actualizado correctamente");
            navigate("/");
        } catch (error) {
            alert(mensajeDeError(error));
        }
    }

    return (
        <div className="col-12 col-md-8 col-lg-6 mx-auto">
            <h2 className="text-warning text-center mb-4">
                <i className="bi bi-book-half me-2"></i>
                Editar Libro
            </h2>

            <form onSubmit={manejarSubmit}>
                <div className="mb-3">
                    <label className="form-label text-light">Título</label>
                    <input type="text" className="form-control"
                        value={titulo} onChange={(e) => setTitulo(e.target.value)} />
                </div>

                <div className="mb-3">
                    <label className="form-label text-light">Autor</label>
                    <input type="text" className="form-control"
                        value={autor} onChange={(e) => setAutor(e.target.value)} />
                </div>

                <div className="mb-3">
                    <label className="form-label text-light">Rating (1-5)</label>
                    <input type="number" className="form-control" min="1" max="5"
                        value={rating} onChange={(e) => setRating(e.target.value)} />
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">Guardar Cambios</button>
                    <Link to="/" className="btn btn-secondary">Cancelar</Link>
                </div>
            </form>
        </div>
    );
}

export default EditarLibro;