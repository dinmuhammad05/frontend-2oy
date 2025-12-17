import { useAppSelector, useAppDispatch } from "../store/hooks";
import { add } from "../store/reducer/product-reducer";

export const Card = () => {
  const { count } = useAppSelector((state) => state.product);
  const dispatch = useAppDispatch();

  const addStore = () => {
    dispatch(add({ id: "awdawd", title: "awdawd" }));
  };
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={addStore}>send</button>
    </div>
  );
};
