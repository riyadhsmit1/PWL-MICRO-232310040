import { RequestAPI } from "@/hooks/request-api";

const AUTH_URL =
  process.env.NEXT_PUBLIC_AUTH_SERVICE_URL;

export const LOGIN = (
  email: string,
  password: string
) => {

  return RequestAPI<any>(
    "POST",
    `${AUTH_URL}/api/auth/login`,
    {
      "Content-Type": "application/json"
    },
    {
      email,
      password
    }
  );

};