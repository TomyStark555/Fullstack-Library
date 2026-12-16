import {useEffect, useState} from "react"
import axios from "axios"
import {NumericFormat} from "react-number-format"
import {useNavigate, useParams} from "react-router-dom"
import {urlBase} from "../config"

export default function EditarEmpleado() {
    const {idEmpleado} = useParams()
    const navigate = useNavigate()

    const [nombre, setNombre] = useState("")
    const [departamento, setDepartamento] = useState("")
    const [sueldo, setSueldo] = useState(0)
    const [cargando, setCargando] = useState(true)
    const [enviando, setEnviando] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        const cargar = async () => {
            try {
                const {data} = await axios.get(`${urlBase}/${idEmpleado}`)
                setNombre(data?.nombre ?? "")
                setDepartamento(data?.departamento ?? "")
                setSueldo(Number(data?.sueldo) || 0)
            } catch (e) {
                setError("Error al cargar los datos del empleado.")
            } finally {
                setCargando(false)
            }
        }
        cargar()
    }, [idEmpleado])

    const onSubmit = async (e) => {
        e.preventDefault()
        setError("")

        const nombreOk = nombre.trim()
        const deptoOk = departamento.trim()
        const sueldoOk = Number(sueldo) || 0

        if (!nombreOk || !deptoOk || sueldoOk <= 0) {
            setError("Todos los campos son obligatorios y el sueldo debe ser mayor a cero.")
            return
        }

        try{
            setEnviando(true)
            await axios.put(`${urlBase}/${idEmpleado}`, {
                nombre: nombreOk,
                departamento: deptoOk,
                sueldo: sueldoOk
            })
            navigate("/")
        } catch (e) {
            setError("Error al actualizar los datos del empleado.")
        } finally {
            setEnviando(false)
        }
    }

    if (cargando) return <p className="text-secondary">Cargando datos del empleado...</p>

    return (
        <div className="card">
            <div className="card-header">
                <strong>Editar Empleados #{idEmpleado}</strong>
            </div>
            <div className="card-body">
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={onSubmit} className="row g-3">
                    <div className="col-md-6">
                        <label className="form-label">Nombre</label>
                        <input className="form-control"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Nombre Completo"/>
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Departamento</label>
                        <input className="form-control"
                        value={departamento}
                        onChange={(e) => setDepartamento(e.target.value)}
                        placeholder="Departamento"/>
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Sueldo</label>
                        <NumericFormat
                        className="form-control"
                        value={sueldo}
                        onValueChange={(values) => setSueldo(values.floatValue || 0)}
                        thousandSeparator=","
                        prefix="$"
                        decimalSeparator="."
                        decimalScale={2}
                        fixedDecimalScale
                        allowNegative={false}
                        />
                    </div>

                    <div className="col-12 d-flex gap-2">
                        <button type="submit" className="btn btn-primary" disabled={enviando}>
                            {enviando ? "Guardando..." : "Guardar"}
                        </button>
                        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
                            Regresar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
