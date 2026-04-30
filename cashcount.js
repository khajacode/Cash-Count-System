let note1value;
let note1value1;
let note1value2;
let note1value3;
let note1value4;
let note1value5;
let note1value6;

let note1=document.getElementById("note2000total");
let note2=document.getElementById("note500total");
let note3=document.getElementById("note200total");
let note4=document.getElementById("note100total");
let note5=document.getElementById("note50total");
let note6=document.getElementById("note20total");
let note7=document.getElementById("note10total");



let input1=document.getElementById('input1');
let input2=document.getElementById('input2');
let input3=document.getElementById('input3');
let input4=document.getElementById('input4');
let input5=document.getElementById('input5');
let input6=document.getElementById('input6');
let input7=document.getElementById('input7');

let total=document.getElementById("total");
function inp1() { 
  
  
  if (input1.value != Number(input1.value)) {
    alert('plz enter the number and refresh the page plz')
    input1.disabled="true";
  total.innerHTML="invalid";
    
    
  }else{
  let value=parseInt(input1.value);
  note1.innerHTML=note1value=value*2000;
}
}




function inp2() {
   if (input2.value != Number(input2.value)) {
    alert("plz enter number and refreh the page")
     input2.disabled="true";
     total.innerHTML="invalid";
    
  }else{
    let value1=parseInt(input2.value);
 note2.innerHTML=note1value1=value1*500;

}
  
}

function inp3() {
  if (input3.value != Number(input3.value)) {
    alert("plz enter number and refreh the page")
     input3.disabled="true";
     total.innerHTML="invalid";
    
  }else{
  note1value2=note3.innerHTML=input3.value*200;
}
}

function inp4() {

  if (input4.value != Number(input4.value)) {
    alert("plz enter number and refreh the page")
     input4.disabled="true";
    total.innerHTML="invalid";
    
  }else{
  note1value3=note4.innerHTML=input4.value*100;
  
}
}


function inp5() {
  if (input5.value != Number(input5.value)) {
    alert("plz enter number and refreh the page")
     input5.disabled="true";
     total.innerHTML="invalid";
    
  }else{
  note1value4=note5.innerHTML=input5.value*50;
}
}

function inp6() {
  if (input6.value != Number(input6.value)) {
    alert("plz enter number and refreh the page")
     input6.disabled="true";
     total.innerHTML="invalid";
    
  }else{
  note1value5=note6.innerHTML=input6.value*20;
  
}
}

function inp7() {
  if (input7.value != Number(input7.value)) {
    alert("plz enter number and refreh the page")
     input7.disabled="true";
     total.innerHTML="invalid";
    
  }else{
  note1value6=note7.innerHTML=input7.value*10;
}
}





function clickbtn() {
if (total.innerHTML== "invalid") {
  total.innerHTML="invalid";
  
}else{
  let sum = Number(input1.value*2000) + Number(input2.value*500) + Number(input3.value*200) + Number(input4.value*100)+ Number(input5.value*50)+Number(input6.value*20)+Number(input7.value*10);
  total.innerHTML=sum;
  
}  

   
}