import { useEffect} from "react";
import { useState } from "react";

function TimeShowing(){
    let [time,setTime]=useState(new Date().toLocaleTimeString());
    useEffect(()=>{
        const Timer=setInterval(()=>{
            setTime(new Date().toLocaleTimeString());
        },1000);
        return ()=> clearInterval(Timer);
    },[])
    return<>
    <h1>{time}</h1>
    </>
}
export default TimeShowing;