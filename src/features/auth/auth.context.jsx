//Used to manage the logged in user data
//also to show loading state during auth api calls

import { useState,createContext } from "react";

//used inside useAuth.js
export const AuthContext=createContext()

// it's basically a context which will give user data to it's child components
//whole application is wrapped around this AuthProvider, so that we have access to user,setuser,loading,setloading throughout of our app
//used inside App.jsx
export const AuthProvider=({children})=>{
    const [user, setuser] = useState(null);
    const [loading, setloading] = useState(false);

    return(
       <AuthContext.Provider value={{user,setuser,loading,setloading}}>
        {children}
       </AuthContext.Provider>
    )
}