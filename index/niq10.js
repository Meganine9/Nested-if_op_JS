const prompt= require('prompt-sync')();
let base= 100
let r = prompt("What kind of room do you want?")
let s = prompt("What kind of season is it?")
let d = parseInt(prompt("How many days are you staying?"))
let l = prompt("what's your loyalty status")
if(r == "Standard")
{
    if( s == "Peak")
    {
        console.log(base / .5)
        if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
    else if(s == "Normal")
    {
         if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
    else if(s == "Non-Peak")
    {
        console.log( base * .2)
         if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
}
else if(r == "Deluxe")
{
    console.log( base + 50)
     if( s == "Peak")
    {
        console.log(base / .5)
         if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
    else if(s == "Normal")
    {
         if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
    else if(s == "Non-Peak")
    {
        console.log( base * .2)
         if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
}
else if(r == "Suite")  
{
    console.log(base + 150)
     if( s == "Peak")
    {
        console.log(base / .5)
         if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
    else if(s == "Normal")
    {
         if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
    else if(s == "Non-Peak")
    {
        console.log( base * .2)
         if(d >= 7 && d < 14)
        {
            console.log(base * .15)
        }
        else if(d >= 14)
        {
            console.log(base * .25)
        }
    }
}
if(l == "None")
{
    console.log("No exra benifets")
    console.log("$" + base + "per night")
}
else if(l == "Silver")
{
    console.log("Free breakfast")
    console.log("$" + base + "per night")
}
else if(l == "Gold")
{
    console.log("Free breakfast + room upgrade to next tier")
    console.log("$" + base + "per night")
}
else if(l == "Platinum")
{
    console.log(base * .1)
    console.log("Free breakfast + free parking + 10% additional discount")
    console.log("$" + base + "per night")
}
