import React, { use, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Contexts/AuthContexts/AuthContext";
import { Eye, EyeClosed } from "lucide-react";

const Register = () => {
  const { createUser } = use(AuthContext);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    console.log(email, password);

    createUser(email, password)
      .then((result) => console.log(result.user))
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
    });
  };

  const handleToggle = (event) => {
    event.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="card bg-base-100 mx-auto mt-24 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold text-center">Register Now!</h1>
        <form onSubmit={handleRegister}>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />
            <div className="relative">
              <label className="label">Password</label>
              <input
                type= {showPassword ? "text" : "password"}
                name="password"
                className="input mt-2.5"
                placeholder="Password"
              />
              <button
                onClick={handleToggle}
                className="btn btn-xs absolute top-9 right-6"
              >
                {showPassword ? <EyeClosed  /> : <Eye/>}
              </button>
            </div>
            <button className="btn btn-neutral mt-4">Register</button>
          </fieldset>
        </form>
        <p>
          Already have an Account? Please{" "}
          <Link className="text-blue-400 underline" to={"/login"}>
            Login
          </Link>{" "}
        </p>
        {error && <p className="text-red-400">{error}</p>}
      </div>
    </div>
  );
};

export default Register;
