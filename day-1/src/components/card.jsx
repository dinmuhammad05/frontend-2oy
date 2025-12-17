import { deleteUser } from "../store/reducer/user-reducer";
import { useDispatch } from "react-redux";

export const Card = ({ userName, id }) => {
  const dispatch = useDispatch();

  const deleteItem = () => {
    dispatch(deleteUser({ id }));
  };
  return (
    <>
      <h1>{userName}</h1>
      <button onClick={deleteItem}>delete</button>
    </>
  );
};
