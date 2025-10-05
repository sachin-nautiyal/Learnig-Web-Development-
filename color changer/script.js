const body = document.querySelector("body");

const boxes = document.querySelectorAll(".box")

function changeBgColor(color){
     body.className = "";       
    body.setAttribute("id",color);
}

boxes.forEach((box)=>{
    box.addEventListener("click",(e)=>{
    if(e.target.id === "grey"){
        changeBgColor("grey");
    }
    else if(e.target.id === "white"){
        changeBgColor("white");
    }
    else if(e.target.id === "blue"){
        changeBgColor("blue");
    }
    else if(e.target.id === "yellow"){
        changeBgColor("yellow");
    }
    });
});


