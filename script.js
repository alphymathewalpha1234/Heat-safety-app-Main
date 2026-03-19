async function checkHeat(){

let apiKey = "9f1e94f2648a5edbec04fc9ee7188652";

let response = await fetch(
"https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=" + apiKey + "&units=metric"
);

let data = await response.json();

let temp = data.main.temp;
let humidity = data.main.humidity;

document.getElementById("temp").innerText =
"Temperature: " + temp + " °C";

document.getElementById("humidity").innerText =
"Humidity: " + humidity + " %";

let risk = "";
let color = "";

if(temp < 35){
risk = "LOW";
color = "green";
}
else if(temp < 40){
risk = "MEDIUM";
color = "orange";
}
else if(temp < 45){
risk = "HIGH";
color = "red";
}
else{
risk = "EXTREME";
color = "darkred";
}

let riskText = document.getElementById("risk");

riskText.innerText = "Heat Risk: " + risk;
riskText.style.color = color;

}