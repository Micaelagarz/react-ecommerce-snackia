import { Link } from "react-router-dom";
import styles from "./RegisterForm.module.css";

const RegisterForm = ({
  register,
  handleSubmit,
  errors,
  watch,
  firebaseError,
  isValid,
}) => {
  return (
    <div className={`${styles.registerContainer} container`}>
      <h2>Create a new account</h2>
      <form onSubmit={handleSubmit} noValidate autoComplete="off">
        <div className={styles.groupForm}>
          <label htmlFor="email">Enter your email address</label>
          <input
            id="email"
            type="email"
            placeholder="e.g. name@example.com"
            autoComplete="off"
            {...register("email", {
              required: {
                value: true,
                message: "You must enter an email address",
              },
              pattern: {
                value:
                  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com(\.[a-zA-Z]{2})?$/,
                message: "Please, enter a valid email format.",
              },
            })}
          />
          {errors.email && <span>{errors.email.message}</span>}

          <label htmlFor="password">Create a password</label>
          <input
            id="password"
            type="password"
            placeholder="********"
            autoComplete="new-password"
            {...register("password", {
              required: {
                value: true,
                message: "The password is required.",
              },
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-])[A-Za-z\d@$!%*?&.#_-]{8,}$/,
                message:
                  "The password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a symbol.",
              },
              deps: ["confirmPassword"], // Fuerza a re-validar confirmPassword si cambia password
            })}
          />
          {errors.password && <span>{errors.password.message}</span>}

          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="********"
            autoComplete="new-password"
            {...register("confirmPassword", {
              required: {
                value: true,
                message: "Please confirm your password.",
              },
              validate: (value) =>
                value === watch("password") || "The passwords do not match.",
            })}
          />
          {errors.confirmPassword && (
            <span>{errors.confirmPassword.message}</span>
          )}

          {firebaseError && (
            <span className={styles.firebaseError}>{firebaseError}</span>
          )}

          <button type="submit" disabled={!isValid}>
            Sign up
          </button>
          <p>
            Do you already have an account? <Link to="/login">Log in here</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
