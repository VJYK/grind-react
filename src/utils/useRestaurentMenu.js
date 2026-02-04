import { useEffect, useState } from "react";
import {BASE_URL} from "../utils/baseurl";

const useRestaurentMenu = (menuId) => {
    const [resInfo,setInfo]=useState(null);

    useEffect(()=>{
        fetchData();
    },[])    
    const fetchData= async ()=>{
        const data= await fetch(`${BASE_URL}/listRestaurantMenu/${menuId}`);
        const json = await data.json();
        setInfo(json?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR.cards);
    }
    return resInfo
}

export default useRestaurentMenu;