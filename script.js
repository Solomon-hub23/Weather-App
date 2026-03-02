
const searchIcon=document.getElementById("searchIcon");
const searchBarInput=document.getElementById("searchBarInput");   
const date=document.getElementById("date");
const city=document.getElementById("city");
const tempImg=document.getElementById("tempImg");
const description=document.getElementById("description");
const temp=document.getElementById("temp");
const tempMax=document.getElementById("tempMax");
const tempMin=document.getElementById("tempMin");

let months=["January","February","March","April","May","June","July","August",
    "September","October","November","December"];

let dateObj=new Date();
let day=dateObj.getDate();
let month=months[dateObj.getMonth()];
let year=dateObj.getFullYear();

date.innerHTML=`${day} ${month}, ${year}`;

async function weatherApp() {
    try{
        const data=searchBarInput.value;
        const fetchData=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${data}&appid=bd200ab693448a122a1d7aceaf16d00a`,{
            headers:{
                Accept:"application/json"
            }
        });
        
        const stringedData=await fetchData.json();
        console.log(stringedData);
        
        city.innerText=stringedData.name;
        tempImg.innerHTML=`<img src="http://openweathermap.org/img/wn/${stringedData.weather[0].icon}.png"/>`;
        description.innerText=`${stringedData.weather[0].main}`
        temp.innerText=`${stringedData.main.temp}°C`;
        tempMax.innerHTML=`<h3>${stringedData.main.temp_max}</h3>`
        tempMin.innerHTML=`<h3>${stringedData.main.temp_min}</h3>`
    }catch(error){
        console.log(error);
    }
}

searchBarInput.addEventListener("keydown", (e)=>{
    if (e.key==="Enter") {
        weatherApp();
    }
});
searchIcon.addEventListener("click", weatherApp);
