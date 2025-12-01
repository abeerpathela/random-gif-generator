import React, { useEffect, useState } from "react";
import axios from 'axios';
import Spinner from "./spinner";

function RandomGifGenerate(){
    const [gif,setGif]=useState('');
    const [loading,setLoading]=useState(false);

    const API_key=import.meta.env.VITE_GIPHY_API_KEY;
    
    
    async function fetchData(){
        setLoading(true);
        const url=`https://api.giphy.com/v1/gifs/random?api_key=${API_key}&t=${Date.now()}`;
        const output=await axios.get(url);
        
        setGif(output.data.data.images.downsized_large.url);
        setLoading(false);
    }

    useEffect(()=>{
        fetchData();
    },[])

    function clickHandler(){
        fetchData();
    }

    return(
        <div className="w-[50%] h-[400px] bg-green-500  mt-10 flex flex-col  items-center space-y-3 rounded-lg">
            <h1 className="text-blue-900 text-2xl"><u>A Random Gif</u></h1>
            <div className="w-[400px] h-[280px] flex justify-center items-center overflow-hidden">
                {
                    loading ? <Spinner/> :
                    gif && (<img src={gif} className="max-h-full w-auto object-contain"></img>)
                }   
            </div>
            <button onClick={clickHandler} className="w-[80%] py-2 text-center text-black font-bold bg-gray-100 rounded-sm">GENERATE</button>
        </div>
    )
}

export default RandomGifGenerate;