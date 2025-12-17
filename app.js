let string = "";
let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click', (e)=>{
    if(e.target.innerHTML == '='){
        let result =  eval(string);
        document.querySelector('.input').value = string + "=" + result;
        string = result.toString();
    }    
    else if(e.target.innerHTML === 'AC'){
        string = " ";
        document.querySelector('.input').value = string;
    }    
    else if(e.target.innerHTML === 'X'){
        string = string.slice(0, -1);
        document.querySelector('.input').value = string;
    }    
    else{
    string = string + e.target.innerHTML;
    document.querySelector('.input').value = string;
    }     
    })
})