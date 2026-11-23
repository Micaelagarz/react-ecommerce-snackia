import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext"; // Ajustá esta ruta si es distinta
import LoginForm from "./LoginForm";

const LoginContainer = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [authError, setAuthError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLogin = async (data) => {
    setAuthError(""); // Limpia el error anterior al reintentar

    try {
      await login(data.email, data.password);
      navigate("/");
    } catch (error) {
      console.error("Login error:", error.code, error.message);

      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setAuthError("Invalid email or password.");
      } else if (error.code === "auth/too-many-requests") {
        setAuthError("Too many failed attempts. Please try again later.");
      } else {
        setAuthError("An error occurred. Please try again.");
      }
    }
  };

  return (
    <LoginForm
      register={register}
      handleSubmit={handleSubmit(handleLogin)}
      errors={errors}
      authError={authError}
    />
  );
};

export default LoginContainer;
