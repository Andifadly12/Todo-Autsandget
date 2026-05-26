import { useState } from "react";
import { useAuthStore } from "../store/AuthStore";
import { users } from "../data/login";

export const useLogin = () => {
  const Login = useAuthStore((state) => state.login);
  const [error, setError] = useState("");

  const handleLogin = (email: string, password: string) => {
    const user = users.find(
      (item) => item.email === email && item.password === password,
    );

    if (!user) {
      setError("Email atau password salah");
      return false;
    }

    Login(user, user.token);
    setError("");

    return true;
  };

  return {
    error,
    handleLogin,
  };
};
