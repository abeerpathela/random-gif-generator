import React from "react";
import { useState,useEffect} from "react";
import axios from "axios";
import Spinner from "./spinner";

function TagGifGenerate(){
    const [tag,setTag]=useState('tom');
    const [gif,setGif]=useState('');
    const [loading,setLoading]=useState(false);

    const API_key=import.meta.env.VITE_GIPHY_API_KEY;

    const randomOffset = Math.floor(Math.random() * 50);  

    
    
    async function fetchData(){
        setLoading(true);
        const url=`https://api.giphy.com/v1/gifs/search?api_key=${API_key}&q=${tag}&limit=1&offset=${randomOffset}&t=${Date.now()}`;
        const output=await axios.get(url);
        
        setGif(output.data.data[0].images.downsized_large.url);
        setLoading(false);
    }

    useEffect(()=>{
        fetchData();
    },[])

    function changeHandler(event){
        setTag(event.target.value);
    }

    return(
       <div className="w-[50%] h-[400px] bg-blue-500  mt-10 flex flex-col  items-center space-y-3 rounded-lg">
            <h1 className="text-black text-2xl"><u>Random Gif</u></h1>
            <div className="w-[400px] h-[280px] flex justify-center items-center overflow-hidden">
                {
                    loading ? <Spinner/> :
                    gif && (<img src={gif} className="max-h-full w-auto object-contain"></img>)
                }   
            </div>
            <div className="flex justify-center items-center w-[90%]">
                <input type="text" className="bg-white w-[90%] outline-none py-2 rounded-lg text-center font-semibold" onChange={changeHandler} ></input>
            </div>
            <button onClick={fetchData} className="w-[80%] py-2 text-center text-black font-bold bg-gray-100 rounded-sm">GENERATE</button>
        </div>
    )
}

export default TagGifGenerate;