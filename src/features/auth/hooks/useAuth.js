import { useContext, useEffect } from "react";

import { getMe, login, logout, register } from "../services/auth.api";
import { AuthContext } from "../auth.context";

//used to manage the api layer and state layer
//i.e here we will get data from api's which are defined inside auth.api file and put the
//    response inside context data i.e user definded inside auth.context file

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  const { user, setuser, loading, setloading } = context;

  //used inside Login.jsx function
  const handleLogin = async ({ email, password }) => {
    setloading(true);

    try {
      const result = await login({ email, password });

      if (!result.success) {
        return result;
      }

      // Your existing authentication logic
      setuser(result.data.user);

      return result;
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong. Please try again.",
      };
    } finally {
      setloading(false);
    }
  };

  //used inside Register.jsx function
  const handleRegister = async ({ username, email, password }) => {
    setloading(true);
    try {
      const data = await register({ username, email, password });
      // console.log("user registered:", data);
      setuser(data.user);
      return true;
    } catch (err) {
      console.log("handleRegister error:", err);
      return false;
    } finally {
      setloading(false);
    }
  };

  //used inside Header.jsx
  const handleLogout = async () => {
    setloading(true);
    try {
      const data = await logout();
      console.log("logout data received:", data);
      setuser(null);
    } catch (err) {
      console.log("handleLogout error:", err);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    const getAndSetUser = async () => {
      setloading(true);
      try {
        const data = await getMe();
        // console.log("user data received:", data);
        setuser(data.user);
      } catch (err) {
        console.log("handleGetUser error:", err);
      } finally {
        setloading(false);
      }
    };

    getAndSetUser();
  }, []);

  return { user, loading, handleLogin, handleRegister, handleLogout };
};
