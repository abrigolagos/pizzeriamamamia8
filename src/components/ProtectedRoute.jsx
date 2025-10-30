import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext.jsx";

const ProtectedRoute = ({ children, redirectTo = "/login" }) => {
  const { token } = useUser();
  return token ? children : <Navigate to={redirectTo} />;
};

export default ProtectedRoute;
