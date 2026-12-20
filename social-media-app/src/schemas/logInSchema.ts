
import * as zod from "Zod";
import { regex } from "../utilts/regex";


export const loginschema = zod
  .object({
  
    email: zod
      .string()
      .nonempty("Email is required.")
      .regex(regex.email, "Please enter a valid email address."),
   
    password: zod
      .string()
      .nonempty("Password is required.")
      .regex(
        regex.password,
        "Password must include uppercase, lowercase, number, and special character.",
      ),
  })