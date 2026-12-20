import { Outlet } from "react-router-dom";
import AuthBanner from "../components/AuthBanner";
import { AuthContext } from "../contexts/AuthContext";
import { useContext } from "react";

export default function AuthLayout() {
  const { isLoading } = useContext(AuthContext);
  return isLoading ? (
    <p className="m-auto text-center text-7xl  text-red-500 mt-96 ">
      is Loading.....
    </p>
  ) : (
    <div className="min-h-screen bg-[#f0f2f5] px-4 py-8 sm:py-12 lg:flex lg:items-center">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-2 sm:gap-8 lg:flex-row lg:items-center lg:justify-between">
        <AuthBanner></AuthBanner>
        <Outlet></Outlet>
      </div>
    </div>
  );
}
