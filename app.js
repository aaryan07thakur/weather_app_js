const apikey="416e0e4be8ac4067bd6e15b2c61ecbb5";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");

const WeatherIcon=document.querySelector(".weather-icon");

async function checkweather(city) {
    const response= await fetch(apiUrl + city +  `&appid=${apikey}`);
    if(response.status==404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";
    }else{
        let data=await response.json();

        document.querySelector(".city").innerHTML=data.name;
        document.querySelector(".temp").innerHTML=Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
        document.querySelector(".wind").innerHTML=data.wind.speed + " km/h";

        if(data.weather[0].main=="Clouds"){
            WeatherIcon.src="images/clouds.png";

        }else if(data.weather[0].main=="Clear"){
            WeatherIcon.src="images/clear.png";

        }else if(data.weather[0].main=="Rain"){
            WeatherIcon.src="images/rain.png";

        }else if(data.weather[0].main=="Drizzle"){
            WeatherIcon.src="images/drizzle.png";

        }else if(data.weather[0].main=="Mist"){
            WeatherIcon.src="images/mist.png";
        }else if(data.weather[0].main=="Snow"){
            WeatherIcon.src="images/snow.png";
        }
        //hide gare ko displaie  bolck ma rakhe ko yes le garda information display hun x
        document.querySelector(".weather").style.display="block";

        // error laie hide gara x 
        document.querySelector(".error").style.display="none";
    }
            
}

searchBtn.addEventListener("click",()=>{
    checkweather(searchBox.value);
});




