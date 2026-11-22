import { Link } from "react-router-dom";
import styles from "./LoginForm.module.css";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const LoginForm = ({ register, handleSubmit, errors }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={`${styles.logInContainer} container`}>
      <h2> Login </h2>
      <form onSubmit={handleSubmit}>
        <div className={styles.inputSection}>
          <label>Enter your email</label>
          <input
            type="email"
            placeholder="e.g. name@example.com"
            {...register("email", {
              required: {
                value: true,
                message: "You must enter an email address",
              },
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Please, enter a valid email format.",
              },
            })}
          />
          {errors.email && <span>{errors.email.message}</span>}
        </div>
        <div className={styles.inputSection}>
          <label>Enter your password</label>
          <div className={styles.passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("password", {
                required: {
                  value: true,
                  message: "The password is required.",
                },
              })}
            />
            <button
              type="button"
              className={styles.togglePasswordBtn}
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <FontAwesomeIcon
                className={styles.eye}
                icon={showPassword ? faEyeSlash : faEye}
              />
            </button>
          </div>
          {errors.password && <span>{errors.password.message}</span>}
        </div>

        <button type="submit">Log in</button>

        <p>
          Don't you have an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
