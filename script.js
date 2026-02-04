const apiKey = "YOUR_API_KEY";

async function getWeather() {
    const city = document.getElementById("cityInput").value;
    if(city === "") return alert("Enter City")

    const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  );

  if( !res.ok) {
    alert("City Not Found");
    return;
  }

  const data = await res.json();

  document.getElementById("city").innerHTML=data.name;
  document.getElementById("temp").innerHTML = "Temp : " + data.main.temp + "°C";
  document.getElementById("desc").innerHTML=data.weather[0].description;
    
}