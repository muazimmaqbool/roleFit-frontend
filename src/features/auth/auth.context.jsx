//Used to manage the logged in user data
//also to show loading state during auth api calls

import { useState,createContext, useEffect } from "react";
import { getMe } from "./services/auth.api";

//used inside useAuth.js
export const AuthContext=createContext()

// it's basically a context which will give user data to it's child components
//whole application is wrapped around this AuthProvider, so that we have access to user,setuser,loading,setloading throughout of our app
//used inside App.jsx
export const AuthProvider=({children})=>{
    const [user, setuser] = useState(null);
    const [loading, setloading] = useState(true);

    
//   useEffect(() => {
//     const getAndSetUser = async () => {
//       setloading(true);
//       try {
//         const data = await getMe();
//         // console.log("user data received:", data);
//         setuser(data.user);
//       } catch (err) {
//         console.log("handleGetUser error:", err);
//       } finally {
//         setloading(false);
//       }
//     };

//     getAndSetUser();
//   }, []);
//Note: useEffect is commented because we are calling getMe api inside useAuth.js hook, so no need to call it again here.

    return(
       <AuthContext.Provider value={{user,setuser,loading,setloading}}>
        {children}
       </AuthContext.Provider>
    )
}