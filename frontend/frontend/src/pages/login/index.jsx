import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

export default function Login(){

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e){
        e.preventDefault()
        setError("")
        setLoading(true)

        try{
            await login(email, password);
            navigate('/dashboard')
        }catch(e){
            setError("email ou senha errado", e);
        }finally{
            setLoading(false);
        }
        console.log({email, password}); 
    }

    return(
        <div className="login-page">
            <form onSubmit={handleSubmit}>
                <h1 className="title">Login</h1>
                <input type="email" placeholder="E-mail" value={email} onChange={(e)=> setEmail(e.target.value)}/>
                <input type="password" placeholder="Senha" value={password} onChange={(e)=> setPassword(e.target.value)}/>

                {error && <p>{error}</p>}
                <button className="buttonProgress" type="submit" disabled={loading}>{loading ? 'entrando...': "Entrar"}</button>
            </form>
        </div>
    )
}