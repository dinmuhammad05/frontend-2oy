"use server";

import { cookies } from "next/headers";

interface RegisterData {
  name?: string;
  email: string;
  password: string;
}

interface ResponceRegister {
  accessToken: string;
  user: { email: string; name: string; id: number };
}

export const registerUser = async (userData: RegisterData) => {
  try {
    const registerHandler = await cookies();
    const res = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    const data: ResponceRegister | string = await res.json();

    if (typeof data === "object") {
      registerHandler.set("token", data.accessToken);

    } else {

      throw new Error(data);
    }

    return data;
  } catch (error) {
    const err = error as Error;
    throw new Error(err.message);
  }
};





export const loginUser = async (userData: RegisterData) => {
  try {
    const registerHandler = await cookies();
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    const data: ResponceRegister | string = await res.json();

    if (typeof data === "object") {
      registerHandler.set("token", data.accessToken);

    } else {

      throw new Error(data);
    }

    return data;
  } catch (error) {
    const err = error as Error;
    throw new Error(err.message);
  }
};
