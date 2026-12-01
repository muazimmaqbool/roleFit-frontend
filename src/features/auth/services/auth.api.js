import axios from "axois";

export async function register({ username, email, password }) {
 try{
     const response = axios.post("http://localhost:300/api/auth/register", {
    username,
    email,
    password,
  },{
    //by default axios doesn't give cookies access to server, so we made withCredentials:true
    //now server can read and set data in cookies
    withCredentials:true,
  });
  return response.data;
 }catch(err){
    console.log("error while registering the user:",err)
 }
}
