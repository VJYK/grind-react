// const heading = document.createElement('h1');
// heading.innerHTML ="Hello, World!";
// document.getElementById('root').appendChild(heading);
import React from "react";
import ReactDOM from "react-dom/client";

const Header =()=>{
  return (
    <div className="header">
      <div className="logo-container">
        <img src="https://media.istockphoto.com/id/981368726/vector/restaurant-food-drinks-logo-fork-knife-background-vector-image.jpg?s=612x612&w=0&k=20&c=9M26CBkCyEBqUPs3Ls5QCjYLZrB9sxwrSFmnAmNCopI=" alt="Logo" className="logo" />
      </div>
      <div className="nav-menu">
        <ul className="nav-items">
          <li><a href="#"> Home</a></li>
          <li><a href="#about"> About</a></li>
          <li><a href="#cart">Cart</a></li>
        </ul>
      </div>
    </div>
)}
const RestaurentCard =(prop)=>{
  console.log(prop);
  const {resName, cuisine,rating,cost}=prop;
  return(
    <div className="restaurant-card">
      <img src="https://marketplace.canva.com/EAFpeiTrl4c/2/0/1600w/canva-abstract-chef-cooking-restaurant-free-logo-a1RYzvS1EFo.jpg" alt="Restaurant" className="restaurant-image"/>
      <h3 className="restaurant-name">{resName}</h3>
      <p className="cuisine-type">{cuisine}</p>
      <p>Rating: {rating}*</p>
      <p className="average-cost">Average Cost: {cost}</p>
    </div>
  )
}

const Body =()=>{
  return(
    <div className="body-container">
      <div className="search-bar">
        <input type="text" placeholder="Search for restaurants, cuisines or a dish" className="search-box"/>
        <button className="search-btn">Search</button>
      </div>
      <div className="restaurant-list">
      <RestaurentCard resName="Master Chef" cuisine="Indian, Chinese, Continental" rating="3.5" cost="$20 for two"/>
      <RestaurentCard resName="Foodies Hub" cuisine="Italian, Mexican" rating="4.2" cost="$25 for two"/>
      <RestaurentCard resName="Spice Villa" cuisine="Indian, Thai" rating="4.0" cost="$30 for two"/>
      <RestaurentCard resName="Burger Point" cuisine="Fast Food, American" rating="3.8" cost="$15 for two"/>
      </div>
    </div>
  )
}

const AppLayout = () => {
  return (
    <>
      <Header/>
      <Body/>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>);
