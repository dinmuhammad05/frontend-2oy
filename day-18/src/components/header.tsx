import Link from "next/link";
import { cookies } from "next/headers";
import { AuthWrapper } from "./auth/auth-wrapper";

export const Header = async () => {
  const userData = await cookies();
  const token = userData.get("token");

  return (
    <header className="bg-amber-300 p-7.5 flex items-center justify-center gap-10">
      <Link href={"/"}>Home</Link>
      <Link href={"/about"}>About</Link>
      {token ? <Link href={"/profile"}>Profile</Link> : <AuthWrapper />}
    </header>
  );
};
