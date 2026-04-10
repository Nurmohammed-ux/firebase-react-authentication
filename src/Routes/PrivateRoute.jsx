import React, { use } from "react";
import { AuthContext } from "../Contexts/AuthContexts/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);
  const location = useLocation();
  console.log(location);

  if (loading) {
    return (
      <p className="text-center">
        <span className="loading loading-spinner loading-xl"></span>
      </p>
    );
  }

  if (user) {
    return children;
  }
  return <Navigate state={location?.pathname} to={"/login"} />;
};

export default PrivateRoute;
