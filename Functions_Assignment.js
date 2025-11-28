function userprofile(name)
{
    let text= `Hello ${name}`
    console.log(text);
    
    
}

userprofile("Sudarsan")


let double = () => {


console.log(typeof(double));

}
double("2222")


function getUserData(callback)
{

setTimeout(() => {
      
        callback();          
    }, 
    
    3000);
}



function call_back_function()
{
    
    console.log("print after 3 seconds");
    
}

getUserData(call_back_function)

function string1()

{
    
    let s=" Hello World"

    let arraywords=s.split("")

    console.log(arraywords);

    len= arraywords.length-1
    console.log(len);

   
          
    }
    


string1()