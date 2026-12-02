import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { getMe, login, logout, register } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setuser, loading, setloading } = context;

  const handleLogin = async ({ email, password }) => {
    setloading(true);
    try {
      const data = await login({ email, password });
      console.log("login data received:", data);
      setuser(data.user);
    } catch (err) {
      console.log("handleLogin error:", err);
    } finally {
      setloading(false);
    }
  };

  const handleRegister = async ({ username, email, password }) => {
    setloading(true);
    try {
      const data = await register({ username, email, password });
      console.log("register data received:", data);
      setuser(data.user);
    } catch (err) {
      console.log("handleRegister error:", err);
    } finally {
      setloading(false);
    }
  };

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
        console.log("user data received:", data);
        setuser(data.user);
      } catch (err) {
        console.log("handleGetUser error:", err);
      } finally {
        setloading(false);
      }
    };

    getAndSetUser();
  }, []);
  return { user,loading,handleLogin, handleRegister, handleLogout };
};
