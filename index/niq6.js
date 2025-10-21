const prompt= require('prompt-sync')();
let base = 1000;
let age = parseInt(prompt("What's your age?"));
let a = prompt("Have you been in any accidents?");
let e = parseInt(prompt("How many years have you been driving?"));
let c = parseInt(prompt("How many cars do you have?"));
if(age < 25)
{
    
    if(a == "yes")
    {
        
        console.log(base + 500 + 300)
    }
}
else if(e < 5)
{
    console.log(base + 200)
}
if(e > 5 && a == "no")
{
console.log(base - 150)
}
if(base > 1500){
if (c > 1)
{
    base * 0.1
}
}