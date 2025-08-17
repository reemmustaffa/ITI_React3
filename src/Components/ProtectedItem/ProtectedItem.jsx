import { Children, useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";

Navigate;
export default function ProtectedItem({ children }) {
  let { token } = useContext(UserContext);
  if (!token) {
    return <Navigate to={"/login"} />;
  }

  return children;
}
