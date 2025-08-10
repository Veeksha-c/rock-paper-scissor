let images=document.querySelectorAll(".choice");
let msg=document.querySelector("#answer");
let user=document.querySelector("#user-count");
let com=document.querySelector("#comp-count");
let userinput;
let compinput;
let userwin;
let userscore=0;
let compscore=0;
images.forEach((choice)=>
{
    choice.addEventListener("click",()=>
    {
    {
        userinput=choice.getAttribute("id");
        console.log("user",userinput)
        comp();
        winner();
        
    }
    }) ;   
});
const comp=()=>
{
    let arr=["paper","rock","scissor"];
    compinput=arr[Math.floor(Math.random()*3)];
    console.log("compinput",compinput);
}
const winner=()=>
{
     if(userinput==compinput)
    {
        console.log("its draw");
        msg.innerText=`its draw`;
        msg.style.backgroundColor = "yellow";
    }else 
        {if (userinput=="paper")
    {
        if(compinput=="rock")
        {
           userwin=true;
        }
        else{
            userwin=false;
        }
    }else if(userinput=="rock")
    {
        if(compinput=="scissor")
        {
            userwin=true;
        }
        else{
            userwin=false;
        }
    }
    else{
        if(compinput=="paper")
        {
            userwin=true;
        }
        else{
            userwin=false;
        }
    }
    showwinner();
}
}

const showwinner=()=>
{
    if(userwin)
    {
        userscore++;
        user.innerText=`${userscore}`
        msg.innerText=`User won played ${userinput} beats ${compinput}`;
        msg.style.backgroundColor = "green";

    }
    else{
        compscore++;
        com.innerText=`${compscore}`
        msg.innerText=`Computer won played ${compinput} beats ${userinput}`;
        msg.style.backgroundColor = "red";
    }
}
