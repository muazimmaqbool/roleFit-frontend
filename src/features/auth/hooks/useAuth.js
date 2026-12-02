import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register } from "../services/auth.api";

export const useAuth=()=>{
    const context=useContext(AuthContext);
    const {user,setuser,loading,setloading}=context;

    const handleLogin=async({email,password})=>{
        setloading(true);
        try{
            const data=await login({email,password})
            console.log("login data received:",data)
            setuser(data.user)
        }catch(err){
            console.log("handleLogin error:",err)
        }finally{
            setloading(false)
        }
    }

    const handleRegister=async({username,email,password})=>{
        setloading(true);
        try{
            const data=await register({username,email,password})
            console.log("register data received:",data);
            setuser(data.user)
        }catch(err){
            console.log("handleRegister error:",err)
        }finally{
            setloading(false)
        }
    }

    
}