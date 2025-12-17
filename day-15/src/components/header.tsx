import Link from "next/link";

export const Header = () => {
  return (
    <div className="bg-amber-400 flex gap-10 items-center justify-center p-[30px]">
      <Link href={"/about"}>About</Link>
      <Link href={"/contact"}>Contact</Link>
      <Link href={"/login"}>Login</Link>
      <Link href={"/"}>Home</Link>
    </div>
  );
};
