const prompt= require('prompt-sync')();
let i= prompt("is item in stock?");
let p= prompt("what is the payment method?");
let v= prompt("Is it valid");
let s= prompt("Is it Domestic or International?");
let c= prompt("Is that country supported?");
if(i == "yes")
{
    if(p == "credit card")
    {
        if(v == "valid"){
            if(s == International)
            {
                if(c == yes)
                {
                    console.log("Payment approved $100")
                }
            }
            else{
                console.log("Rejected")
            }
        
        }
    else if(v == "valid")
         {
            if(s == International)
            {
                if(c == yes)
                {
                    console.log("Payment approved $100")
                }
                else{
                    console.log("Payment approved $95")
                }
            }
            else{console.log("Rejected")}
         }
    }

    
}
else
{
    console.log("Rejected")
}