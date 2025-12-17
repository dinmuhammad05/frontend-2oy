import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "./components/card";
import { ShadcnExamples } from "./components/shadcn-examples";

const inputs = z.object({
  userName: z.string(),
  password: z.string().min(6, { error: "error 12321414" }),
});

function App() {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof inputs>>({
    resolver: zodResolver(inputs),
  });

  const submit = (data: z.infer<typeof inputs>) => {
    console.log(data);
    reset();
  };
  return (
    <>
      {/* <form onSubmit={handleSubmit(submit)}>
        <input className="bg-amber-200" {...register("userName")} type="text" />
        <input className="bg-amber-200" {...register("password")} type="text" />
        {errors.password ? (
          <p className="text-red-400 text-[12px]">{errors.password.message}</p>
        ) : (
          ""
        )}
        <button className="bg-amber-200" type="submit">
          send
        </button>
      </form> */}
      <ShadcnExamples />
      <Card />
    </>
  );
}

export default App;
