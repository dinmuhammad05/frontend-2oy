import Link from "next/link";

export const Header = () => {
  return (
    <div className="flex p-5 bg-amber-400 justify-center gap-10">
      <Link href={"/"}>Home</Link>
      <Link href={"/users"}>Users</Link>
    </div>
  );
};
