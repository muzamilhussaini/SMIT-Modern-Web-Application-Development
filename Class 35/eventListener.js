let btn1 = document.querySelector("#turnOn");
let btn2 = document.querySelector("#turnOff");
let myImg = document.querySelector("#myImg");
let toggleBtn = document.querySelector("#toggleBtn")

btn1.addEventListener("click", ()=> {
    myImg.src = "pic_bulbon.gif";
});
btn2.addEventListener("click", ()=> {
    myImg.setAttribute("src", "pic_bulboff.gif")
});

btn1.addEventListener("mouseover", ()=> {
    btn1.style.cursor = "pointer"
});

btn2.addEventListener("mouseout", ()=> {
    btn2.style.cursor = "pointer";
    console.log("Hi");
});

toggleBtn.addEventListener("click", ()=> {
    const isOn = myImg.src.includes("pic_bulbon.gif");
    myImg.src = isOn ? "pic_bulboff.gif" : "pic_bulbon.gif" 
});