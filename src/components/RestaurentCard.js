const RestaurentCard =(prop)=>{
    console.log(prop);
    const {name, cuisines,avgRating,costForTwo}=prop.restaurent.info;
    console.log(prop);
    return(
      <div className="restaurant-card">
        <img src="https://marketplace.canva.com/EAFpeiTrl4c/2/0/1600w/canva-abstract-chef-cooking-restaurant-free-logo-a1RYzvS1EFo.jpg" alt="Restaurant" className="restaurant-image"/>
        <h3 className="restaurant-name">{name}</h3>
        <p className="cuisine-type">{cuisines.join(',')}</p>
        <p>Rating: {avgRating}*</p>
        <p className="average-cost">Average Cost: {costForTwo}</p>
      </div>
    )
  }

  export default RestaurentCard;