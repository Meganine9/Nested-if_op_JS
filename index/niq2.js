const prompt= require('prompt-sync')();
let day=prompt("Is it the weekend?")
let time = parseInt(prompt("Enter time"))
let age = parseInt(prompt("Enter age"))
if(day == "yes")
{
    console.log("Weekend pricing")
    if(time <=1700)
    {
        console.log("price=$10")
    }
    else{
        console.log("price=$15")
    }
}
else
{
    console.log("price=$8")
}
if(age >=65)
{
    console.log("senior discount-20% off")
}