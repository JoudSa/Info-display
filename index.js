const containerEl = document.querySelector(".container");

const info = ["Joud Alsaweed","Computer Science","Qassim University"];

let infoIndex = 0;

let charIndex = 0;

updateInfo()

function updateInfo(){
 charIndex++;
containerEl.innerHTML = `
<h1>${info[infoIndex].slice(0,charIndex)}</h1>
`;

if(charIndex === info[infoIndex].length){
    infoIndex++;
    charIndex = 0;
}

if(infoIndex === info.length){
    infoIndex = 0;
}
    setTimeout(updateInfo,300);
}