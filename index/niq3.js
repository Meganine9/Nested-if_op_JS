const prompt= require('prompt-sync')();
let bonus = 1000
let year= parseInt(prompt("How many years have you served?"))
let rate =parseInt(prompt("Enter rating 1-5"))
let head = prompt("Are you the department Head?")
if(year >= 5)
{
    bonus * 1.5
    if(rate == 5)
    {
        bonus + 2000
        if(rate == 4){
            bonus + 1000
        }
        else   
        {
            console.log("Preformace not Satifasory")
        }
    }
}
else if(rate == 5)
    {
bonus + 2000
}
if(head == "yes")
{
bonus * 1.25
}
console.log(bonus)