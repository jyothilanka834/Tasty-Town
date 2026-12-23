
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
  const { register, handleSubmit, reset } = useForm();

  const navigate = useNavigate();

  const loginLogics = (loginData) => {
    const registeredUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if (validUser) {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      alert("Login successful!");

      reset();
      navigate("/veg");
    } else {
      alert("Invalid email or password. Please try again!");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(loginLogics)}>
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default Login;
