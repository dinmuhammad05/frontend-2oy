import React from "react";

let user = null;

const Contact = () => {
  if (!user) {
    throw new Error("lorem");
  }
  return <div>Contact</div>;
};

export default Contact;
