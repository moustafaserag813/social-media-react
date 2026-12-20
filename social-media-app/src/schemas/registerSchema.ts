
import * as zod from "Zod";
import getAge from "../types/typesinput";
import { regex } from "../utilts/regex";


export const registerschema = zod
  .object({
    name: zod.string().nonempty("Full name is required.").min(2, "Name must be at least 2 characters."),

 username: zod
  .string()
  .trim()
  .toLowerCase()
  .transform((val) => (val === "" ? undefined : val))
  .optional()
  .refine(
    (val) => val === undefined || /^[a-z0-9_]{3,30}$/.test(val),
    "Username must be 3-30 chars (a-z, 0-9, _)."
  ),
    email: zod
      .string()
      .nonempty("Email is required.")
      .regex(regex.email, "Please enter a valid email address."),
    gender: zod.string().nonempty("Gender is required."),
    password: zod
      .string()
      .nonempty("Password is required.")
      .regex(
        regex.password,
        "Password must include uppercase, lowercase, number, and special character.",
      ),
    rePassword: zod.string().nonempty("Please confirm your password."),
    dateOfBirth: zod
      .string()
      .nonempty("Date of birth is required.")
      .refine((date) => getAge(date) >= 18, "age must be at least 18 year"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match.",
    path: ["rePassword"],
  });