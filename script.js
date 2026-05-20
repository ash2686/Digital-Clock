let mainContainer = document.querySelector(".main-container");
let clockContainer = document.querySelector(".clock-container");
let optionsContainer = document.querySelector(".options");
let mainClock = document.querySelector(".main-clock");
let dateBlock = document.querySelector(".date-block");
let sSpan = document.querySelector("#seconds");
let fSpan = document.querySelector("#ampm");
let mtSpan = document.querySelector("#mt");
let dateSpan = document.querySelector("#cDate");
let daySpan = document.querySelector("#cDay");

let clockColor = document.getElementById("color");
let clockFont = document.getElementById("font");
let mainBackground = document.getElementById("background");

// console.log(clockContainer.style.color.value);
// console.log(getComputedStyle(clockContainer).color);
// console.log(clockColor[value="black"]);

console.log(getComputedStyle(mainContainer).backgroundColor);

if(getComputedStyle(mainContainer).backgroundColor === "black" || getComputedStyle(mainContainer).backgroundColor === "rgb(0, 0, 0)"){
    clockColor.querySelector('option[value="black"]').hidden = true;
    clockColor.querySelector('option[value="white"]').hidden = false;
} else if(getComputedStyle(mainContainer).backgroundColor === "white" || getComputedStyle(mainContainer).backgroundColor === "rgb(255, 255, 255)"){
    clockColor.querySelector('option[value="black"]').hidden = false;
    clockColor.querySelector('option[value="white"]').hidden = true;
}

mainBackground.addEventListener("change",e=>{

    mainContainer.style.backgroundColor = e.target.value;
    if(e.target.value === "black"){

        clockColor.querySelector('option[value="black"]').hidden = true;
         clockColor.querySelector('option[value="white"]').hidden = false;

        if(getComputedStyle(clockContainer).color === "black" || getComputedStyle(clockContainer).color === "rgb(0, 0, 0)"){
                    clockContainer.style.color = "white";
        }
         optionsContainer.style.color = "white";
         optionsContainer.style.border = "2px solid white";
      
    } else if(e.target.value === "white"){
            console.log(e.target.value);
        clockColor.querySelector('option[value="white"]').hidden = true;
        clockColor.querySelector('option[value="black"]').hidden = false;

           if(getComputedStyle(clockContainer).color === "white" || getComputedStyle(clockContainer).color === "rgb(255, 255, 255)"){
                    clockContainer.style.color = "black";
           }
        optionsContainer.style.color = "black";
        optionsContainer.style.border = "2px solid black";
        
    }else{
        return;
    }

})

clockColor.addEventListener("change",(e)=>{
    console.log(e.target.value);
    clockContainer.style.color = e.target.value;
})

clockFont.addEventListener("change",e=>{
    console.log(e.target.value)
    clockContainer.style.fontFamily = e.target.value;
})


// mainClock.appendChild(mtSpan);
// mainClock.appendChild(sSpan);
// mainClock.appendChild(fSpan);

// dateBlock.appendChild()

// clockContainer.appendChild(mainClock);
// clockContainer.appendChild(dateBlock);



let interval =  setInterval(()=>{

let dt = new Date();

const dayName = dt.toLocaleDateString("en-US", {
    weekday: "long"
});

// let date = dt.toDateString();

const options = { day: 'numeric', month: 'long', year: 'numeric' };

// Outputs: "20 May 2026" (assuming you're using a standard en-GB locale)
const date = new Intl.DateTimeFormat('en-GB', options).format(dt);
// console.log(formatted);

let time = dt.toLocaleTimeString();

let hours = String(dt.getHours()).padStart(2,"0");
let mins = String(dt.getMinutes()).padStart(2, "0");
let secs = String(dt.getSeconds()).padStart(2, "0");

let tf = time.slice(-2).toUpperCase();

mt.textContent = `${hours}:${mins} `;
sSpan.textContent = secs;
fSpan.textContent = tf;

dateSpan.textContent = date;
daySpan.textContent = dayName;


},1000)