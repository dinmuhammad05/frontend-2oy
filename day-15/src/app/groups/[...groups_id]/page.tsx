import { redirect } from "next/navigation";

const Grups = async ({
  params,
}: {
  params: Promise<{ groups_id: string[] }>;
}) => {
  const { groups_id } = await params;
  
  if (groups_id.length > 2) {
    redirect("/not-found");
  }

  return <div>Grups</div>;
};

export default Grups;
