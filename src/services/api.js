const API="http://localhost:3000/api";
export async function register (data) {
    const res = await fetch(`${API}/auth/register`, {
        method:"POST",
        headers:{"Content-Type":
            "application/json"},
            body:JSON.stringify(data),
        });
        return res.json();
    }
        
export async function login (data) {
     const res = await fetch(`${API}/auth/login`, {
        method:"POST",
        headers:{"Content-Type":
            "application/json"},
            body:JSON.stringify(data),
        });
        return res.json();
    }
        
export async function crearReserva (data) {
     const res = await fetch(`${API}/reservas`, {
        method:"POST",
        headers:{"Content-Type":
            "application/json"},
            body:JSON.stringify(data),
        });
        return res.json();
    }

    export async function misReservas (userId) {
     const res = await fetch(`${API}/reservas/${userId}`);
        return res.json();
    }

