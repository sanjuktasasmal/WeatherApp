const apikey ="5ce659186caf7e2fb4b1a67d9bb39967"
const weatherDataEle =document.querySelector(".Weather_data");
const cityNameEle =document.querySelector("#city_name");
const formEle =document.querySelector("form");
const imgIcon=document.querySelector(".icon");

formEle.addEventListener("submit" ,(e)=>{
    e.preventDefault()
  const  cityValue= cityNameEle.value  
  getWeatherData(cityValue)
})

  async function getWeatherData(cityValue) {
    try{
        const response=  await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apikey}&units=metric`)
        if(!response.ok){
            throw new Error("response is not ok!")
        }

       const data= await response.json()
     //console
      const temprature=  Math.floor(data.main.temp) 

      const description =data.weather[0].description

      const icon=data.weather[0].icon
     
      const details =[
        `Feels Like: ${Math.floor(data.main.feels_like)}°C`,
        `Humidity:${data.main.humidity}%`,
        `Wind Speed:${data.wind.speed}m/s`
      ]



      weatherDataEle.querySelector(".temp").textContent=`${temprature}°C`
      weatherDataEle.querySelector(".desc").textContent=`${description}`

      imgIcon.innerHTML=` <img src="https://openweathermap.org/img/wn/${icon}.png">`

      weatherDataEle.querySelector(".details").innerHTML=details.map((detail)=>{
        return ` <div>${detail}</div>`
      }).join("")

    }catch(err){
        weatherDataEle.querySelector(".temp").textContent=""
        imgIcon.innerHTML=""
        weatherDataEle.querySelector(".desc").textContent="An Error Occurred!"
    }


  
}



