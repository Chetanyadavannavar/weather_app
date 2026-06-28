const apikey = "7d5e74e7b112e34001dc87b79a2fc7c3";
const apiurl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weathericon = document.querySelector(".weather-icon");

async function checkweather(city) {
  const response = await fetch(apiurl + city + `&appid=${apikey}`);

  if (response.status == 404 || city === "") {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    const data = await response.json();

 
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

   
    const mainWeather = data.weather[0].main;

    if (mainWeather === "Clouds") {
      weathericon.src = "img/clouds.png";
    } else if (mainWeather === "Clear") {
      weathericon.src = "img/clear.png";
    } else if (mainWeather === "Rain") {
      weathericon.src = "img/rain.png";
    } else if (mainWeather === "Drizzle") {
      weathericon.src = "img/drizzle.png";
    } else if (mainWeather === "Mist") {
      weathericon.src = "img/mist.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}


searchbtn.addEventListener("click", () => {
  checkweather(searchbox.value);
});
