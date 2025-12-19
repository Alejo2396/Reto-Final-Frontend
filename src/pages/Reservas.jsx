import {crearReserva} from "../services/api";
export default function Reservas(){
    const user=
    JSON.parse(localStorage.getItem("user") || "{}");
    if (!user.id) {
        return <p>Debes iniciar sesion para reservar</p>;
    }
    return (
        <button onClick={()=>
            crearReserva({userId:user.id,fecha:
                "2025-01-01"})}>
                    Reservar
                    </button>
    );
};