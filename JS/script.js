let divs=document.querySelectorAll('.box');
console.log(divs);
for(let i=0;i<divs.length;i++){
    console.log(divs[i].innerText);
}


for(div of divs){
    div.innerText=div.innerText+" - Edited";
    console.log(div.innerText);
}