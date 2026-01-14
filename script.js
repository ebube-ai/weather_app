var weather ={
    "apiKey": "035c82ba5dfc44f151503044404bcb6f",
    fetchWeather:function(city){
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${this.apiKey}`)
        .then((response) => response.json())
        .then((data) => this.displayWeather(data))
    },
    displayWeather:function(data){
        const {name} = data;
        const {icon, description} = data.weather[0]
        const {temp, humidity} = data.main
        const {speed} = data.wind

        //let us target the html elements
        document.querySelector(".city").innerHTML =`Weather in ${name}`
        document.querySelector(".temp").innerHTML = `${temp}<sup>o</sup>C`
        document.querySelector(".icon").src =`https://openweathermap.org/img/wn${icon}.png`
        document.querySelector(".description").innerHTML=`${description}`
        document.querySelector(".humidity").innerHTML=`Humidity : ${humidity}%`
         document.querySelector(".wind").innerHTML =`Windspeed : ${speed}km/h`
    },
    search:function(){
        this.fetchWeather(document.querySelector(".search_bar").value)
    }

}

var searchButton = document.querySelector(".searchbtn");
searchButton.addEventListener("click", function(){
    weather.search()
})

document.querySelector(".search_bar").addEventListener("keyup", function(){
    if(event.key == "Enter"){
        weather.search()
    }
})