const getColor = () => {
    const RndNum = Math.floor(Math.random() * 16777215);
    const RndClr = "#" + RndNum.toString(16);
    document.body.style.backgroundColor = RndClr;
    document.getElementById("color_code").innerText = RndClr;
 
const rnd = document.getElementById("color_code");
rnd.style.color = RndClr;  
  
const shakeElement = document.querySelector('.shake-element');

// To trigger the shake
shakeElement.classList.add('active');

// To remove the shake class after the animation completes (optional, for re-triggering)
setTimeout(() => {
  shakeElement.classList.remove('active');
}, 500); // Matches the animation duration 

}
 
document.getElementById("btn").addEventListener("click" , getColor );  

const code = document.getElementById("color_code");
const copyBtn = document.getElementById("copyBtn");

async function copyContent(){    
    const originalContent = copyBtn.innerHTML; // save original (SVG + whatever)
    try {
        await navigator.clipboard.writeText(code.innerText);
        copyBtn.innerText = "Copied!"; // temporary text
        copyBtn.style.color = "black" ;
        copyBtn.style.filter = "invert(0)";
    } 
    catch(e) { 
        copyBtn.innerText = "Failed"; 
        copyBtn.style.color = "red"; 
        copyBtn.style.filter = "invert(0)";
    }

    copyBtn.classList.add("active"); 

    setTimeout(() => {
        copyBtn.classList.remove("active");
        copyBtn.innerHTML = originalContent; // restore original button
        copyBtn.style.color = "";     // reset to default
        copyBtn.style.filter = "";
    }, 1500); 
}

copyBtn.addEventListener('click', () => { 
    if(code.innerText){ 
        copyContent();
    }
});


getColor(); 

