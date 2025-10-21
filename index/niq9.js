const prompt= require('prompt-sync')();
let base = 50;
let mem = prompt("Select memberment type");
let s =prompt("Are you a student?");
let a = prompt("Are you signing an anual contract?");
if(mem == "Basic")
{
    console.log("No change") 
    if(a == "yes")
    {
        console.log("First two months free")
    }
}
else if(mem == "Premium")
{
    console.log( base + 30)
    console.log("Group classes inclued")
    if(a == "yes")
    {
        console.log("First two months free")
        console.log("Free gym bag")
    }
}
else if(mem == "VIP")
{
    console.log(base + 70)
    console.log("Inclueds personal trainer")
    if(a == "yes")
    {
        console.log("First two months free")
        console.log("Free gym bag")
    }
}
if(s == "yes")
{
    console.log("Student discount--20% off")
    console.log(base * .2)
}