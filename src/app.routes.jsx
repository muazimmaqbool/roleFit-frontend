import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Resgister from "./features/auth/pages/Register";

//used inside App.jsx file to render different pages based on the route the user navigates to
export const router=createBrowserRouter([
    {
        path:"/",
        element:<h1>Home Page</h1>
    },
    {
        path:"/login",
        element:<Login/>
    },
    {
        path:"/register",
        element:<Resgister/>
    }
])