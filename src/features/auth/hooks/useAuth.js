import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login } from "../services/auth.api";

export const useAuth=()=>{
    const context=useContext(AuthContext);
    const {user,setuser,loading,setloading}=context;

    const handleLogin=async({email,password})=>{
        setloading(true);
        try{
            const data=await login({email,password})
            console.log("login data:",data)
            setuser(data.user)
        }catch(err){
            console.log("handleLogin error:",err)
        }finally{
            setloading(false)
        }
    }
}