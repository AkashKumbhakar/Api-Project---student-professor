import React from "react";
import "../components/css/file.css";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { regUser } from "./redux/slice/crudSlice";

const Registration = () => {
  const navigate = useNavigate();
  const form = useForm();
  const { register, handleSubmit, formState } = form;
  const { errors } = formState;
  const dispatch = useDispatch();
  const submitHandler = (data) => {
    console.log("Form Submitted : ", data);
    let formdata = new FormData();
    formdata.append("email", data.email);
    formdata.append("username", data.username);
    formdata.append("first_name", data.first_name);
    formdata.append("last_name", data.last_name);
    formdata.append("password", data.password);
    formdata.append("password_confirm", data.password_confirm);
    formdata.append("role", data.role);

    dispatch(regUser(data))
    // navigate("/");
  };
  const LoginButtonClick = () => {
   navigate("/");
  };
  return (
    <div className="container">
      <h2>User Registration</h2>
      <br />
      <form className="form-cls" onSubmit={handleSubmit(submitHandler)}>
        {/* <label htmlFor="email">Email id : </label> */}
        <input
          className="form-input"
          type="email"
          placeholder="Email"
          id="email"
          {...register("email", {
            required: {
              value: true,
              message: "* Email is required",
            },
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "* Wrong pattern",
            },
          })}
        />
        <p>{errors.email?.message}</p>

        {/* <label htmlFor="uname">User Name: </label> */}
        <input
          className="form-input"
          type="text"
          placeholder="User Name"
          id="uname"
          {...register("username", {
            required: {
              value: true,
              message: "* User name is required",
            },
            minLength: {
              value: 3,
              message: "* Minimum 3 lengths required",
            },
          })}
          autoComplete="off"
        />
        <p>{errors.username?.message}</p>

        {/* <label htmlFor="fname">First Name: </label> */}
        <input
          className="form-input"
          type="text"
          placeholder="First Name"
          id="fname"
          {...register("first_name", {
            required: {
              value: true,
              message: "* First name is required",
            },
            minLength: {
              value: 3,
              message: "* Minimum 3 lengths required",
            },
          })}
          autoComplete="off"
        />
        <p>{errors.firstname?.message}</p>

        {/* <label htmlFor="lname">Last Name: </label> */}
        <input
          className="form-input"
          type="text"
          placeholder="Last Name"
          id="lname"
          {...register("last_name", {
            required: {
              value: true,
              message: "* Last name is required",
            },
            minLength: {
              value: 3,
              message: "* Last name is required",
            },
          })}
          autoComplete="off"
        />
        <p>{errors.lastname?.message}</p>

        {/* <label htmlFor="password">Password : </label> */}
        <input
          className="form-input"
          type="password"
          placeholder="Password"
          id="password"
          {...register("password", {
            required: {
              value: true,
              message: "* Password is required",
            },
            pattern: {
              value: /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z]).{4,12}$/,
              message: "* Wrong pattern",
            },
          })}
        />
        <p>{errors.password?.message}</p>
        {/* <label htmlFor="password">Password : </label> */}
        <input
          className="form-input"
          type="password"
          placeholder="Confirm Password"
          id="confirm_password"
          {...register("password_confirm", {
            required: {
              value: true,
              message: "* Password is required",
            },
            pattern: {
              value: /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z]).{4,12}$/,
              message: "* Wrong pattern",
            },
          })}
        />
        <p>{errors.password?.message}</p>
        {/* <label for="role">Choose role:</label> */}
        <select className="form-input"
          id="role"
          name="role"
          {...register("role", {
            required: {
              value: true,
              message: "* Password is required",
            },
          })}
        >
        <option value="default">Choose Role..</option>
          <option value="professor">Professor</option>
          <option value="student">Student</option>
        </select>
        <button className="submit-btn" type="submit">
          Create Account
        </button>
        <button className="submit-btn" type="button" onClick={LoginButtonClick}>
          Already a User? Sign in
        </button>
      </form>
    </div>
  );
};

export default Registration;
