import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import { AuthContext } from "../contexts/AuthContext";
import { useContext } from "react";
//
export default function MainLayout() {
  const { isLoading } = useContext(AuthContext);
  return isLoading ? (
    <h1 className="m-auto text-center text-5xl  text-red-500 mt-96">
      is Loading.....
    </h1>
  ) : (
    <div>
     
    <div className="fixed w-full bg-[#FEFEFE] z-50"> <NavBar></NavBar></div>
     <div className="bg-[#F0F2F5] pt-17">
       <Outlet></Outlet>
     </div>
    </div>
  );
}
