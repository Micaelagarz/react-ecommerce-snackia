import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import RegisterForm from "./RegisterForm";
import { toast } from "sonner";

const RegisterContainer = () => {
  const navigate = useNavigate();
  const [firebaseError, setFirebaseError] = useState(null);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleRegister = async (data) => {
    setFirebaseError(null);
    const auth = getAuth();

    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      toast.success("Account created successfully! Welcome.");
      navigate("/");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        const wantsToLogIn = window.confirm(
          "This email address is already registered. Would you like to try logging in?",
        );
        if (wantsToLogIn) {
          navigate("/login");
        } else {
          navigate("/");
        }
      } else {
        setFirebaseError(
          "An error occurred while registering the user. Please check the information and try again.",
        );
        console.error("Registration error:", error.message);
      }
    }
  };

  return (
    <RegisterForm
      register={register}
      handleSubmit={handleSubmit(handleRegister)}
      errors={errors}
      watch={watch}
      firebaseError={firebaseError}
      isValid={isValid}
    />
  );
};

export default RegisterContainer;
