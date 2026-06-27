//calculator

const display= document .getElementById('display')

function append2displayelement(input){
    display.value += input; 
}

function cleardisplay(){
    display.value="";
}

function calculate(){
    try{
        display.value= eval(display.value);
    }
    catch(anyerror){
display.value= "ERROR";
    }
}