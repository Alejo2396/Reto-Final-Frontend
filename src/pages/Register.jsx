import { register} from "../services/api";
export default function Register(){
    return (
        <button onClick={() => register ({email: "test@test.com", password: "123"})}>
                    Registrar
                </button>
            
    );
}