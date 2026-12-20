import { Link } from "react-router-dom";
import {
  Card,
  CardBody,
  Input,
  Button,
  Alert,
} from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useContext, useState } from "react";
import {  KeyIcon , AtSignIcon} from './../icons/registerIcons';
import { authServices } from "../services/AuthServices";
import type { logInData } from "../types/logInData";
import { loginschema } from './../schemas/logInSchema';
import { AuthContext } from "../contexts/AuthContext";







export default function LogIn() {
  const[errMsg , setErrMsg] = useState('')
  const[successMsg , setSuccessMsg] = useState('')
  const[isLoading , setIsLoading] = useState(false)

    const{setIsUserLoggedIn} = useContext(AuthContext)
 

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
  
    resolver: zodResolver(loginschema),
  });
  async function login(values: logInData) {

setErrMsg('')
setSuccessMsg('')
setIsLoading(true)
    try {
     const data =await  authServices.login (values)
     localStorage.setItem('token' , data.data.token)
     setIsUserLoggedIn(true)
    
       setSuccessMsg(data.data.message)
       setIsLoading(false)
    } 
    catch (error : any)
     {
   
      setErrMsg(error.response.data.message)
      setIsLoading(false)
      
    }
  }
  return (
  <section className="order-1 w-full max-w-107.5   lg:order-2">
      <Card className="rounded-2xl p-9 sm:p-6">
        <CardBody className="p-2 sm:p-2">
           {/* <div className="rounded-2xl bg-white p-4 sm:p-6"> */}
        <div className="mb-4 text-center lg:hidden">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#00298d]">
            Route Posts
          </h1>
          <p className="mt-1 text-base font-medium leading-snug text-slate-700">
            Connect with friends and the world around you on Route Posts.
          </p>
        </div>
        <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            className="rounded-lg py-2 text-sm font-extrabold transition bg-white text-[#00298d] shadow-sm"
          >
             <Link to='/login'>Login
            </Link>
          </button>
          <button
            type="button"
            className="rounded-lg py-2 text-sm font-extrabold transition text-slate-600 hover:text-slate-800"
          >
          
            <Link to='/Register'> Register
            </Link>
       
          </button>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">
          Log in to Route Posts
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Log in and continue your social journey.
        </p>
          {/* Registration Form */}
      <form
  noValidate
  className="mt-5 space-y-3.5"
  onSubmit={handleSubmit(login)}
>



  <Input
    {...register("email")}
    errorMessage={errors.email?.message}
    isInvalid={!!errors.email?.message}
    type="email"
    name="email"
    placeholder="Email address"
    aria-label="Email address"
    variant="bordered"
    startContent={
      <span className="text-slate-400">
        <AtSignIcon />
      </span>
    }
    classNames={{
      inputWrapper:
        "bg-slate-50 hover:bg-slate-100 focus-within:!bg-white border border-slate-200  rounded-xl py-3 h-auto",
      input: "text-sm text-slate-800 placeholder:text-slate-400",
    }}
  />


  

  <Input
    {...register("password")}
    errorMessage={errors.password?.message}
    isInvalid={!!errors.password?.message}
    type="password"
    name="password"
    placeholder="Password"
    aria-label="Password"
    variant="bordered"
    startContent={
      <span className="text-slate-400">
        <KeyIcon />
      </span>
    }
    classNames={{
      inputWrapper:
        "bg-slate-50 hover:bg-slate-100 focus-within:!bg-white border border-slate-200  rounded-xl py-3 h-auto",
      input: "text-sm text-slate-800 placeholder:text-slate-400",
    }}
  />

  <Button
    type="submit"
    isLoading={isLoading}
    aria-label="Create New Account"
    className="w-full rounded-xl py-6 text-base font-extrabold text-white bg-[#00298d] hover:bg-[#001f6b] transition disabled:opacity-60"
  >
   Log in
  </Button>
  <button type="button" className="mx-auto block text-sm font-semibold text-[#00298d] transition hover:underline">Forgot password?</button>

  {errMsg && (
    <Alert
    hideIcon
    color="danger"
    title={errMsg}
      variant='faded'
      className="={{base : ' py-0 capitalize text-center}}"
    />
)}
  {successMsg && (
    <Alert
    hideIcon
    color="success"
    title={successMsg}
      variant='faded'
      className="={{base : ' py-0 capitalize text-center}}"
    />
  )}
</form>
        </CardBody>
      </Card>
    </section>
  );
}
