// const slides = document.querySelectorAll(".slides img");
// let slideIndex = 0;
// let intervalId = null;

// //initializeSlider()
// document.addEventListener("DOMContentLoaded", initializeSlider)

// function initializeSlider(){
// //1.
//     if(slides.length > 0){
//     slides[slideIndex].classList.add("displaySlide");
//     intervalId = setInterval(nextSlide, 5000);
//     }
// }

// //3.
// function showSlide(index){


//         if (index >= slides.length) {
//     slideIndex = 0;
//         } else if (index < 0) {
//     slideIndex = slides.length - 1;// looping the imgs
//         } else {
//     slideIndex = index;
//         } 
//     slides.forEach(slide => {
//         slide.classList.remove("displaySlide")

//     });
//     slides[slideIndex].classList.add("displaySlide");
// }

// //4. 
// function prevSlide(){
// // clearing the 5 sec timer for prev button 
//     clearInterval(intervalId); // now timer is off for the prev button 
//     slideIndex--;
//     showSlide(slideIndex); // # WORKING 
// }

// //2. 
// function nextSlide(){
//      slideIndex++;
//      showSlide(slideIndex);
// }

//   ========================================




// // ## it's = pokemonSprite not pokemonsprite

// async function fetchData(){
//     try{
// //taking user-ip => and methodChaining to lower case letters 
//         const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
// // and w/in our fetch fnxn = put the url in ``
// // and use a placeholder for the pokemon's name & pass in our pokemon's name var

//         const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
// // so if u type a pokemon's name => we shd get some data on it, if it exists 
// // check in cosole for now 
//            if(!response.ok){
//             throw new Error("Could not fetch resoource")
//            }     
//            const data = await response.json();
//            const pokemonSprite = data.sprites.front_default;
//         // sprites = a prop
//            const imgElmt = document.getElementById("pokemonSprite");

//     //changing the css props of the img element : 
//     imgElmt.src = pokemonSprite;
//     imgElmt.style.display = "block";

//     }

//     catch(error){
//        console.error(error);
//     }
// }




//   ========================================






const weatherForm = document.querySelector(".weatherForm")

const cityInput = document.querySelector(".cityInput") ;
const card = document.querySelector(".card"); 
const apiKey = "8cbe8c540d0fd3a31faf954b5d4bc353";

weatherForm.addEventListener("submit", async event => {   
      event.preventDefault(); 


      const city = cityInput.value;
      if(city){ 
         try{ 
           const weatherData = await getWeatherData(city)
           displayWeatherInfo(weatherData);
        }
           catch(error){
            console.error(error);
            displayError(error); 
            }
      } else {
        displayError("Please enter a city");
      }
    });

async function getWeatherData(city){
   const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
   const response = await fetch(apiUrl);
   console.log(response); 
       if(!response.ok){
        throw new Error("Could not fetch weather data");
      }       
        return await response.json();
}

function displayWeatherInfo(data){
  const {name : city, 
          main : {temp, humidity}, 
          weather : [{description, id}]} = data;

    card.textContent = ""; // if there's any text on the page, we're resetting it
    card.style.display = "flex";

    // now we need ot recreate all the classes we deleted in div elmt
    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city; // and now we need to append it 
// and before appending it, add the css class for citydisplay
    cityDisplay.classList.add("cityDisplay");
    // we have to append the cityDisplay elmt to the card
    card.appendChild(cityDisplay);

    // now use the same routine for all other displays...
     
      tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
      tempDisplay.classList.add("tempDisplay");
      card.appendChild(tempDisplay);

      humidityDisplay.textContent = `humidity : ${humidity}%`;
      humidityDisplay.classList.add("humidityDisplay");
      card.appendChild(humidityDisplay);

      descDisplay.textContent = description;
      descDisplay.classList.add("descDisplay");
      card.appendChild(descDisplay);

      weatherEmoji.textContent = getWeatherEmoji(id)
// to get an emoji of weather, we need to pass an arg
// we are passing the weather id = id var, that we receive from data
// in displayWeatherInfo fnxn 
      weatherEmoji.classList.add("weatherEmoji");
      card.appendChild(weatherEmoji);
    // now we need to fill in the get weatherEmoji fnxn
    
}

function getWeatherEmoji(weatherId){
    // cheack weather conditions in the API, and 
// ... using switch st.s
    switch(true){
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case (weatherId >= 300 && weatherId < 400):
            return "🌦️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "❄️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800 ):
            return "☀️";
        case (weatherId >= 801 && weatherId < 810):
            return "☁️";
        default :
            return "❓;"

    }
}

function displayError(msg){
    const errorDisplay = document.createElement("p"); 
    errorDisplay.textContent = msg;
    errorDisplay.classList.add("errorDisplay");
    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);  
 
}
