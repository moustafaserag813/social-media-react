
import { useContext, type ReactElement } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
// import { Navigate } from "react-router-dom";




export default function ProtectedRoute({children}:{children : ReactElement}) {
   
const {isUserLoggedIn } =useContext(AuthContext)

  return (
    <div>
     {/* {children} */}
     {isUserLoggedIn ? children : <Navigate to={'/login'}></Navigate> }
    </div>
  )
}
