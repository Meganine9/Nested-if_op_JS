const prompt= require('prompt-sync')();
let bill = parseInt(prompt("What's the bill?"));
let party = parseInt(prompt("How many people was there?"));
let r = prompt("Do they have a rewards card?");
if(bill > 50)
{
    if(party > 6)
    {
        console.log(bill / 0.18)
    }
}
if(bill < 50)
{
    console.log(bill / 0.15)
}
if(r == "yes")
{
    console.log(bill * 0.1)
}