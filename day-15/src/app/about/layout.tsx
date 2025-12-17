import Link from "next/link";
import React from "react";

const AboutLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex gap-5 ">
      <div className="bg-amber-400 w-[300px] p-5 h-screen">
        <p className="mb-[30px]">
          <Link href={"/about"}>About</Link>
        </p>
        <p className="mb-[30px]">
          <Link href={"/about/news"}>News</Link>
        </p>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default AboutLayout;
