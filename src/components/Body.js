import { Link } from "react-router-dom";
import { BASE_URL } from "../utils/baseurl";
import RestaurentCard from "./RestaurentCard";
import Shimmer from "./Shimmer";
import { useState, useEffect } from "react";
import useOnlines from "../utils/useOnline";

const Body = () => {
  const [restaurentList, setRestaurentList] = useState([]);
  const [searchText, setSearchText] = useState("");
  useEffect(() => {
    fetchData();
  }, []);
  const isOnline = useOnlines();
  if(!isOnline){
    return <h1>🔴 Please check your internet connection!! You are offline</h1>
  }

  const fetchData = async () => {
    const data = await fetch(`${BASE_URL}/listRestaurants`);
    const json = await data.json();
    setRestaurentList(
      json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
    console.log(restaurentList)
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
           <Link key={restaurent.info.id} to={'restaurent/'+restaurent.info.id}> <RestaurentCard restaurent={restaurent} /></Link>
          ))}
        </div>
      
    </div>
  );
};
export default Body;
