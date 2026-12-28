let formget=document.getElementById("form");
formget.addEventListener("submit",formsubmit);


let getfield=document.getElementById("field");
let emailget=document.getElementById("email");
let passwordget=document.getElementById("password");
let errorget=document.getElementById("error");

function formsubmit(event)
{
    event.preventDefault();

    console.log(getfield.value);
    if(getfield.value ==="")
    {
    errorget.innerText=("Name is required");
    }
    else if(!emailget.value.includes("@"))
    {
        errorget.innerText=("Invalid Email");
    }
    else if(passwordget.value.length<6)
    {
    errorget.innerText=("Password must be atleast 6 characters");
    }
    else
   {
    errorget.innerText=("Form Submitted Successfully");
   }
}

getfield.addEventListener("input", clearerror);

function clearerror()
{
    if(getfield.value !== "" && errorget.innerText === "Name is required")
    {
        errorget.innerText = "";
    }
}

let getreset=document.getElementById("reset");
getreset.addEventListener("click",resetfn);

function resetfn()
{
    formget.reset();
    errorget.innerText="";
}