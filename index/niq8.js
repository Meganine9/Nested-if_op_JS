const prompt= require('prompt-sync')();
let d = prompt("Do they have the Degree?");
let e = parseInt(prompt("How many years of Experience do they have?"));
let c = prompt("Do they have certifications?");
let r = prompt("Are they willing to relocate?");

if(d == "yes"){
    if(e >= 2)
    {
        if(c == "yes")
        {
            console.log("Strong candidate")
            if(r == "yes")
            {
                console.log("Priority review")
            }
        }
        else
        {
            console.log("Qualified candidate")
            if(r == "yes")
            {
                console.log("Priority review")
            }
        }
    }
    else
    {
        console.log("Entry-level consideration")

    }
}
else
{
    console.log("Not of Interest")
}