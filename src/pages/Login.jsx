import {login} from "../services/api";
export default function Login(){
    const handleLogin = async () => {
    const user = await
        login({email:"test@test.com",
            password:"123"});
            localStorage.setItem("user" , JSON.stringify(user));
        alert("Login correcto")};
                return <button onClick={handleLogin}>Iniciar Sesión
            </button>;
    }