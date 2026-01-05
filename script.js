const button = document.querySelectorAll("button");
const input = document.querySelector("input");

let string = "";

button.forEach(button => {
  button.addEventListener("click", function(e) { 
    let val = e.target.innerHTML;              
    let last = string.slice(-1);
    let ops = "+-*/%";

    if(ops.includes(val) && ops.includes(last)) return;

    if(val == "=") {
      input.value = string;
      string = string.match(/[^+\-*/%]+|[+\-*/%]/g) ? eval(string).toString() : "";
    }
    else if(val == "AC"){
       string="";
       input.value = string;
    }    
    else if(val == "DEL") {
        string = string.slice(0,-1);
        input.value = string;
    }
    else {
        string += val;
        input.value = string;
    }
  });
});