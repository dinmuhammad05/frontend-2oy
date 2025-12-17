import React from "react";

const User = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  return <div>User {slug}</div>;
};

export default User;
