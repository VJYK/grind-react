import { useState } from "react";

const useOnlines=()=>{
    const [online,setOnline]=useState(true);
    window.addEventListener('online',()=>{
        setOnline(true);
    })
    window.addEventListener('offline',()=>{
        setOnline(false);
    })

    return online;
}

export default useOnlines;