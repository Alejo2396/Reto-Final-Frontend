import {misReservas} from "../services/api";
import {useEffect,useState} from "react";
export default function MisReservas(){
    const[data , setData]=useState([]);
    const user=
    JSON.parse(localStorage.getItem("user")
    ||"{}");
    useEffect(()=>{
        if(user.id)
            misReservas(user.id).then(setData);
        },[]);
        return <pre>{JSON.stringify(data,null,2)}</pre>;
    };
    