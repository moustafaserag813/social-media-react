import { useContext, type ReactElement } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function ProtectedAuthRouted({
  children,
}: {
  children: ReactElement;
}) {
  const { isUserLoggedIn } = useContext(AuthContext);
  return (
    <div>{isUserLoggedIn ? <Navigate to={"/"}></Navigate> : children}</div>
  );
}
