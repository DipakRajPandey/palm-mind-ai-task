import { z } from "zod";
import { mailRex, passwordRex } from "../../constants/regex.js";
import { ADMIN_ROLE, USER_ROLE } from "../../constants/roles.js";

const userSchema = z.object({
  name: z
    .string({ required_error: "User name is required " })
    .trim()
    .min(3)
    .max(50),
  email: z
    .string({ required_error: "Email is required " })
    .trim()
    .regex(mailRex, { message: "Invalid email format " }),
  password: z
    .string({ required_error: "Password is required " })
    .trim().min(8)    .regex(passwordRex, {
      message:
        "Password contain one uppercase one number and one special number",
    }),
  roles: z.array(z.enum([USER_ROLE, ADMIN_ROLE])).default([USER_ROLE]),
});
export default userSchema;
