import z from "zod";

const PatientRegistrationZodSchema = z.object({
    name : z.string().min(3).max(30),
    email : z.email().
              min(8,"Email must be at least 8 characters long"),
    password : z.string().min(8,"Password must be at least 8 characters long")
                .regex(/[A-Z]/,"Password must contain at least one uppercase letter")
                .regex(/[a-z]/,"Password must contain at least one lowercase letter")
                .regex(/[0-9]/,"Password must contain at least one number")
                .regex(/[^A-Za-z0-9]/,"Password must contain at least one special character"),
                
    patient : z.object({
        contactNumber : z.string().optional(),
    }).optional()
})

const EmailVerifyZodSchema = z.object({
    email : z.email().
              min(8,"Email must be at least 8 characters long"),
    otp : z.string().length(6)
})



const LoginZodSchema = z.object({
    email : z.email().
              min(8,"Email must be at least 8 characters long"),
    password : z.string().min(8,"Password must be at least 8 characters long")
                .regex(/[A-Z]/,"Password must contain at least one uppercase letter")
                .regex(/[a-z]/,"Password must contain at least one lowercase letter")
                .regex(/[0-9]/,"Password must contain at least one number")
                .regex(/[^A-Za-z0-9]/,"Password must contain at least one special character")
})


const ForgotPasswordZodSchema = z.object({
    email: z.email()
})

const ResetPasswordZodSchema = z.object({
     email : z.email().
              min(8,"Email must be at least 8 characters long"),
    newPassword : z.string().min(8,"Password must be at least 8 characters long")
                .regex(/[A-Z]/,"Password must contain at least one uppercase letter")
                .regex(/[a-z]/,"Password must contain at least one lowercase letter")
                .regex(/[0-9]/,"Password must contain at least one number")
                .regex(/[^A-Za-z0-9]/,"Password must contain at least one special character"),
    otp : z.string()
})

export const PatientValidation = {
    PatientRegistrationZodSchema,
    EmailVerifyZodSchema,
    LoginZodSchema,
    ForgotPasswordZodSchema,ResetPasswordZodSchema
}


