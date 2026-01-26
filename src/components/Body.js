import { BASE_URL } from "../utils/baseurl";
import RestaurentCard from "./RestaurentCard";
import Shimmer from "./Shimmer";
import { useState, useEffect } from "react";

const Body = () => {
  const [restaurentList, setRestaurentList] = useState([]);
  const [searchText, setSearchText] = useState("");
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(`${BASE_URL}/listRestaurants`);
    const json = await data.json();
    setRestaurentList(
      json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
  };

  if (restaurentList.length === 0) {
    return (
      <>
        <Shimmer />
        <Shimmer />
        <Shimmer />
        <Shimmer />
        <Shimmer />
        <Shimmer />
      </>
    );
  }

  return (
    <div className="body-container">
      <button
        onClick={() => {
          const filteredList = restaurentList.filter((res) => res.rating >= 4);
          setRestaurentList(filteredList);
        }}
      >
        buttons for filter
      </button>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for restaurants, cuisines or a dish"
          className="search-box"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button
          className="search-btn"
          onClick={() => {
            const filetedRestaurent = restaurentList.filter((res) =>
              
            res.info.name.toLowerCase().includes(searchText.toLowerCase())
            );
            setRestaurentList(filetedRestaurent);
          }}
        >
          Search
        </button>
        </div>
        <div className="restaurant-list">
          {restaurentList.map((restaurent, index) => (
            <RestaurentCard key={index} restaurent={restaurent} />
          ))}
        </div>
      
    </div>
  );
};
export default Body;
