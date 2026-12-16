import {useState} from "react"
import axios from "axios"
import {urlBase} from "../config"
import {NumericFormat} from "react-number-format"
import {useNavigate} from "react-router-dom"

export default function AgregarEmpleado() {
    const [nombre, setNombre] = useState("")
    const [departamento, setDepartamento] = useState("")
    const [sueldo, setSueldo] = useState(0)
    const [enviando, setEnviando] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const onSubmit = async (e) => {
        e.preventDefault()
        setError("")

        const nombreOk = nombre.trim()
        const deptoOk = departamento.trim()
        const sueldoOk = Number(sueldo) || 0

        if (!nombreOk || !deptoOk || sueldoOk <= 0) {
            setError("Todos los campos son obligatorios y el sueldo debe ser mayor a cero.");
            return;
        }

        try {
            setEnviando(true);

            await axios.post(urlBase, {
                nombre: nombreOk,
                departamento: deptoOk,
                sueldo: sueldoOk
            });

            navigate("/");
        } catch (e) {
            setError("Error al agregar el empleado.");
        } finally {
            setEnviando(false);
        }
    }
    return (
        <div className="card">
            <div className="card-header">
                <strong>AGREGAR EMPLEADO</strong>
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
                        thousandSeparator=","
                        decimalSeparator="."
                        decimalScale={2}
                        fixedDecimalScale
                        allowNegative={false}
                        prefix="$"
                        onValueChange={({floatValue}) => setSueldo(floatValue ?? 0)}
                        />
                    </div>

                    <div className="col-12">
                        <button type="submit" className="btn btn-success" disabled={enviando}>
                            {enviando ? "Guardando..." : "Guardar"}       
                        </button>    
                    </div>
                </form>
            </div>
        </div>
    )
}



        