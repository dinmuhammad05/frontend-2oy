import { getUsersList } from "@/service/user-service";
import { UserForm } from "./_components/user-form";
import { UserHandler } from "./_components/user-handler";
import { request } from "@/service/fetcher";
interface Users {
  name: string;
  email: string;
  username: string;
  id?: number;
}

const Users = async () => {
  const data = await request.get<Users[]>("/users", {
    next: { revalidate: 3600 },
  });

  return (
    <div className="container">
      <UserForm />
      {data.map((item) => (
        <div key={item.id}>
          <h2 className="text-4xl text-blue-300">{item.name}</h2>
          <p>{item.email}</p>
          <p>{item.username}</p>
          <UserHandler id={item.id} />
        </div>
      ))}
    </div>
  );
};

export default Users;
