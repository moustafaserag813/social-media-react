import { useNavigate } from "react-router-dom";
import {
  Card,
  CardBody,
  Input,
  Select,
  SelectItem,
  Button,
  Tabs,
  Tab,
  Alert,
} from "@heroui/react";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useState } from "react";
import { AtSignIcon } from "../icons/registerIcons";
import { UserIcon, UsersIcon, KeyIcon , CalendarIcon} from './../icons/registerIcons';
import  { authServices } from "../services/AuthServices";
import type { RegisterData } from "../types/RegisterData";

import { registerschema } from './../schemas/registerSchema';




export default function Register() {
  const[errMsg , setErrMsg] = useState('')
  const[successMsg , setSuccessMsg] = useState('')
  const[isLoading , setIsLoading] = useState(false)


  
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    
    resolver: zodResolver(registerschema),
  });
  async function sginup(values: RegisterData) {
setErrMsg('')
setSuccessMsg('')
setIsLoading(true)
    try {
     const data = await authServices.register(values)
     localStorage.setItem('token' , data.data.token)
 
     navigate("/login")
       console.log(data.message)
       setSuccessMsg(data.message)
       setIsLoading(false)
    } 
    catch (error : any)
     {
      console.log(error.response.data.message)
      setErrMsg(error.response.data.message)
      setIsLoading(false)
      
    }
  }
  return (
    <section className="order-1 w-full max-w-107.5 lg:order-2">
      <Card className="rounded-2xl bg-white  sm:p-4 shadow-sm border-none p-4">
        <CardBody className="p-2 sm:p-2">
          {/* Header section for small screens */}
          <div className="mb-4 text-center lg:hidden">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#00298d]">
              Route Posts
            </h1>
            <p className="mt-1 text-base font-medium leading-snug text-slate-700">
              Connect with friends and the world around you on Route Posts.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="mb-5 w-full">
            <Tabs
              fullWidth
              selectedKey="register"
              onSelectionChange={(key) => {
                if (key === "login") navigate("/login");
              }}
              classNames={{
                tabList: "bg-slate-100 p-1 rounded-xl gap-0",
                cursor: "bg-white shadow-sm rounded-lg",
                tab: "h-10 text-sm font-extrabold transition text-slate-600 data-[selected=true]:text-[#00298d]",
                tabContent: "font-extrabold",
              }}
            >
              <Tab key="login" title="Login" />
              <Tab key="register" title="Register" />
            </Tabs>
          </div>

          {/* Form Header */}
          <h2 className="text-2xl font-extrabold text-slate-900">
            Create a new account
          </h2>
          <p className="mt-1 text-sm text-slate-500">It is quick and easy.</p>

          {/* Registration Form */}
      <form
  noValidate
  className="mt-5 space-y-3.5"
  onSubmit={handleSubmit(sginup)}
>
  <Input
    {...register("name")}
    errorMessage={errors.name?.message}
    isInvalid={!!errors.name?.message}
    type="text"
    name="name"
    placeholder="Full name"
    aria-label="Full name"
    variant="bordered"
    startContent={
      <span className="text-slate-400">
        <UserIcon />
      </span>
    } 
    classNames={{
      inputWrapper:
        "bg-slate-50 hover:bg-slate-100 focus-within:!bg-white border border-slate-200  rounded-xl py-3 h-auto",
      input: "text-sm text-slate-800 placeholder:text-slate-400",
    }}
  />

  <Input
    {...register("username")}
    errorMessage={errors.username?.message}
  isInvalid={!!errors.username?.message}
    type="text"
    name="username"
    placeholder="Username (optional)"
    aria-label="Username (optional)"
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

  <Select
    {...register("gender", {
      required: "Gender is required.",
    })}
    errorMessage={errors.gender?.message}
    isInvalid={!!errors.gender?.message}
    name="gender"
    placeholder="Select gender"
    aria-label="Select gender"
    variant="bordered"
    startContent={
      <span className="text-slate-400">
        <UsersIcon />
      </span>
    } 
    classNames={{
      trigger:
        "bg-slate-50 hover:bg-slate-100 data-[open=true]:bg-white border border-slate-200 data-[focus=true]:border-[#00298d] rounded-xl py-3 h-auto min-h-0",
      value: "text-sm text-slate-800",
      innerWrapper: "text-slate-400 text-sm",
    }}
  >
    <SelectItem key="male">Male</SelectItem>
    <SelectItem key="female">Female</SelectItem>
  </Select>

  <Input
    {...register("dateOfBirth")}
    errorMessage={errors.dateOfBirth?.message}
    isInvalid={!!errors.dateOfBirth?.message}
    type="date"
    name="dateOfBirth"
    placeholder="Date of birth"
    aria-label="Date of birth"
    variant="bordered"
    startContent={
      <span className="text-slate-400">
        <CalendarIcon />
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

  <Input
    {...register("rePassword")}
    errorMessage={errors.rePassword?.message}
    isInvalid={!!errors.rePassword?.message}
    type="password"
    name="rePassword"
    placeholder="Confirm password"
    aria-label="Confirm password"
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
    Create New Account
  </Button>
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
