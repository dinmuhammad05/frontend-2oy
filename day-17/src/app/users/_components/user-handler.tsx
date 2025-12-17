"use client";
import React from "react";

export const UserHandler = ({ id }: { id?: number }) => {
  return (
    <div>
      <button className="p-3 bg-red-400">Delete</button>
      <button className="p-3 bg-green-300">edit</button>
    </div>
  );
};
