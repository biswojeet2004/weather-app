import React from 'react'
import { useState } from 'react'
import cloud from "../images/Cloud.jpg"
import clear from "../images/Clear.jpg"
import err from "../images/Error.jpeg"
import mist from "../images/mist.jpg"
import rainy from "../images/rainy.jpg"


const Myapp = () => {

    const [search, setSearch] = useState("");
    const [data, setData] = useState(null)
    const [error,setError] = useState("");

    const API_KEY = "450ddba7e467488cc911e1327640bab5"
    const API = "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}"

    const getWeatherIcon = (main) => {
        switch (main) {
            case "Clouds": 
                return cloud;
            case "Rain": 
                return rainy;
            case "Clear": 
                return clear;
            case "Mist":
                return mist;
            case "Haze": 
                return mist;
            default: 
                return cloud;
        }
    };

    const myFun = async () =>{

        if(search.trim() == "")
        {
            setError("Please Enter city Name");
            setData(null);
            return;
        }

        try
        {
            const get = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`);
            const jsonData = await get.json();

            if(jsonData.cod == '404')
            {
                setError("City not found. Please enter a valid city name !");
                setData(null);
            }
            else
            {
                setError("");
                setData(jsonData);
                setSearch("");
            }
        }
        catch (e)
        {
            setError("Something went wrong. Try again later.");
        }
    }

    return (
        <>
         <div className='container' >
            <div className='inputs'>
                <input placeholder='Enter city name' value={search} onChange={(e) => setSearch(e.target.value)} 
                onKeyDown={(e) => e.key === 'Enter' && myFun()}/>
                <button onClick={myFun}>⛅</button>
            </div>
            <div className='data'>
            {
                error ? 
                <div className='errorPage'>
                    <h2>Oops</h2>
                    <p>{error}</p>
                    <img src={err}/>
                </div> : ""
            }
            {
                data && data.weather && !error ?
                <div className='weathers'>
                    <h2 className='cityName'>{data.name}</h2>
                    <img src={getWeatherIcon(data.weather[0].main)} alt={data.weather[0].main}/>
                    <h2 className='temprature'>{Math.trunc(data.main.temp)}°C</h2>
                    <p className='climate'>{data.weather[0].description}</p>
                </div> : ""
            }
            </div>

         </div>
        </>
    )
}

export default Myapp