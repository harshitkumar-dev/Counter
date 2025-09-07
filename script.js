const number=document.querySelector('#num');

 function increment(){
let value=parseInt(number.textContent);
value+=1;
number.textContent=value
}
function decrement(){
    let value=parseInt(number.textContent);
    value--;
    number.textContent=value;
}