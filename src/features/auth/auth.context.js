//Used to manage the logged in user data
//also to show loading state during auth api calls

import { useState,createContext } from "react";

export const AuthContext=createContext()

// it's basically a context which will give user data to it's child components
export const AuthProvider=({children})=>{
    const [user, setuser] = useState();
    const [loading, setloading] = useState(false);

    return(
       <AuthContext.Provider value={{user,setuser,loading,setloading}}>
        {children}
       </AuthContext.Provider>
    )
}