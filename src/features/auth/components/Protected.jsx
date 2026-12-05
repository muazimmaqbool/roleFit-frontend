import React from 'react'
import {useAuth} from '../hooks/useAuth'
import {useNavigate} from 'react-router'

//used to check whether the user is logged in or not and if not then redirect the user to login page
//used inside app.routes.jsx file to protect the routes that require authentication
const Protected = ({children}) => {
    const {loading,user}=useAuth();
    const navigation=useNavigate();
    if(loading){
        return (<main><h1>Loading.......</h1></main>)
    }
    if(!user){
        navigation('/login')
    }
  return children
}

export default Protected