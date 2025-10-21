const prompt= require('prompt-sync')();
let gpa=parseFloat(prompt("What's your GPA?"));
let sat=parseInt(prompt("Enter SAT score"));
let e=prompt("extracurricular activities?");
let l=prompt("do you have a leadership positain?");
if(gpa >= 3)
{
    if(sat >= 1200)
    {
        if(e == "yes")
        {
            if(l == "yes"){
                console.log("Admitted with Honors")
            }
            else{
                console.log("Admmited")
            }
        }
        
    }
   else if(sat > 1400)
    {
        console.log("Admmited on probation")
    }
    else{
        console.log("Rejected--Low SAT score")
    }
}
else{
    console.log("Rejected--Low GPA")
}