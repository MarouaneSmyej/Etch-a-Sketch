let gridsize = document.querySelector("#gridsize")
let size;
let container = document.querySelector(".container");
let clear = document.querySelector("#clear");
let randomize = false;
let darken = false;
let random = document.querySelector("#random")
let dark = document.querySelector("#darkening");

clear.addEventListener("click", (e) => {
    container.innerHTML= '';
});

random.addEventListener("click", (e)=> {
    randomize = !randomize;
    if (randomize){
        random.innerHTML = "Randomized !";
        random.style.backgroundColor = "rgba(218, 195, 96, 1)";
    }
    else {
        random.innerHTML = "Randomize!";
        random.style.backgroundColor = "buttonface";
    }
});

dark.addEventListener("click", (e)=> {
    darken = !darken;
    if (darken){
        dark.innerHTML = "Darkening !";
        dark.style.backgroundColor = "rgba(218, 195, 96, 1)";
    }
    else {
        dark.innerHTML = "Make it progressively darker!";
        dark.style.backgroundColor = "buttonface";
    }
});

function getRandomColor() {
    const hexa = "0123456789ABCDEF";
    let color = "#";
    for (i = 0; i<6; i++)
        color += hexa[Math.floor(Math.random()*16)];
    return color;
}

function creategrid(size) {
    for (let i = 0; i<size**2; i++){
        const div = document.createElement("div");
        div.setAttribute("style", `width: ${(1/size)*100}%; height: ${(1/size)*100}%; flex: 0 0 auto; border: 1px solid rgba(114, 112, 101, 0.76); box-sizing: border-box`);
        container.appendChild(div);
    }
    let divs = document.querySelectorAll(".container>div")
    divs.forEach(div => {
        div.addEventListener("mouseenter", (e)=>{
            if (randomize){
                if (!darken){
                    let hue = Math.floor(Math.random() * 360);
                    let lightness = 80;
                    div.dataset.lightness= lightness;
                    div.dataset.hue= hue;
                    div.style.backgroundColor = `hsl(${hue}, 100%, ${lightness}%)`;
                    div.classList.add("colored");
                }
                else {
                    if (div.classList.contains("colored")){
                        let light = Number(div.dataset.lightness);
                        div.dataset.lightness = light - 10;
                        div.style.backgroundColor= `hsl(${div.dataset.hue}, 100%, ${div.dataset.lightness}%)`
                    }
                    else {
                        let hue = Math.floor(Math.random() * 360);
                        let lightness = 80;
                        div.dataset.lightness= lightness;
                        div.dataset.hue= hue;
                        div.style.backgroundColor = `hsl(${hue}, 100%, ${lightness}%)`;
                        div.classList.add("colored");
                    }
                }
            }
            else {
                div.style.backgroundColor = "black";
             }
        });
    });
}

gridsize.addEventListener("click", (e) => {
    size = prompt("please choose a size for your grid :")
    container.innerHTML = '';
    creategrid(size);
});
