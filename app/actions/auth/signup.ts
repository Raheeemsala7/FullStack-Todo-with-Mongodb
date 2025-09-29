"use server"

import { auth, ErrorCode } from "@/lib/auth";
import { APIError } from "better-auth/api";


interface IProps {
    name: string;
    email: string;
    password: string;
}

export async function signUpWithEmail({ email, name, password }: IProps) {


    try {
        console.log("=== ATTEMPTING SIGNUP ===");

        const result = await auth.api.signUpEmail({
            body: {
                name,
                email,
                password,
            },
        })

        console.log("=== SIGNUP SUCCESS ===");
        console.log("Result:", result);

        return {
            status: "success",
            message: "User Created Successfully go to login"
        }
    } catch (err) {

        if (err instanceof APIError) {


            const errorCode = err.body ? (err.body.code as ErrorCode) : "UNKNOWN";

            switch (errorCode) {
                case "USER_ALREADY_EXISTS":
                    return {
                        status: "error",
                        message: "User already exists with this email"
                    }
                case "INVALID_EMAIL":
                    return {
                        status: "error",
                        message: "Invalid email format"
                    }
                default:
                    return {
                        status: "error",
                        message: err.message || `Registration failed: ${errorCode}`
                    }
            }
        }

        // للأخطاء العادية
        if (err instanceof Error) {
            console.error("Standard Error stack:", err.stack);
            return {
                status: "error",
                message: `Registration failed: ${err.message}`
            }
        }

        // للأخطاء غير المعرّفة
        console.error("Unknown error type");
        return {
            status: "error",
            message: `Registration failed: ${String(err)}`
        }
    }
}