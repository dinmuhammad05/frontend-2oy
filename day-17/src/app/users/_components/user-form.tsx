"use client";
import { createUser } from "@/service/user-service";
import React from "react";
import { useForm } from "react-hook-form";

interface Users {
  name: string;
  email: string;
  username: string;
  id?: number;
}

export const UserForm = () => {
  const { handleSubmit, register, reset } = useForm<Users>();
  const [startStransition, setTransition] = React.useTransition();

  const submit = (data: Users) => {
    setTransition(async () => {
      try {
        const res = await createUser(data);
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit(submit)}>
        <div className="mb-3">
          <input
            className="p-3 bg-blue-300"
            {...register("name")}
            type="text"
          />
        </div>
        <div className="mb-3">
          <input
            className="p-3 bg-blue-300"
            {...register("email")}
            type="email"
          />
        </div>
        <div className="mb-3">
          <input
            className="p-3 bg-blue-300"
            {...register("username")}
            type="text"
          />
        </div>
        <button className="p-5 bg-amber-300" type="submit">
          {startStransition ? "loading..." : "send"}
        </button>
      </form>
    </div>
  );
};
