"use server";

import { updateTag } from "next/cache";

interface Users {
  name: string;
  email: string;
  username: string;
  id?: number;
}

export const getUsersList = async () => {
  const res = await fetch("http://localhost:3600/users", {
    next: { tags: ["user_list"] ,revalidate:3600},
  });
  const data: Users[] = await res.json();
  return data;
};

export const createUser = async (userData: Users) => {
  try {
    const res = await fetch("http://localhost:3600/users", {
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
      method: "POST",
    });
    updateTag("user_list");
    const data: Users = await res.json();
    return data;
  } catch (error) {
    const err = error as Error;
    throw new Error(err.message);
  }
};
