const prompt= require('prompt-sync')();
let age= parseInt(prompt("Enter age"))
let income = parseInt(prompt("Enter income"))
let credit = parseInt(prompt("Enter credit score"))
if(age > 21)
{
    console.log ("Vaild age")
    if(income >= 30000)
    {
        console.log("Vaild income")
        if(credit >= 650)
        {
            console.log('Vaild credit');
            console.log("Approved");
        }
        else
        {
            console.log("Rejected-Invaild credit score")
        }
        }
        else
        {
            console.log("Rejected-Invalid income")
        }
    }

else{
    console.log("Rejected-Invalid age")
}