import useRestaurentMenu from "../utils/useRestaurentMenu";
import { useParams } from "react-router";

const RestaurentDetail = () => {
  const {resId} = useParams();
  debugger
 const resInfo = useRestaurentMenu(resId);
 console.log(resInfo)
  return (
    <div className="menu">
      <h1>Restaurent Name</h1>
      <ul>
        <li>Dish 1</li>
        <li>Dish 2</li>
        <li>Dish 3</li>
        <li>Dish 4</li>
        <li>Dish 5</li>
      </ul>
    </div>
  );
};
export default RestaurentDetail;
