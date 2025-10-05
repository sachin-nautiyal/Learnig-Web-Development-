const boxes = document.querySelectorAll(".box");
let win = document.querySelector(".win");
let reset = document.querySelector(".reset");
console.log(win);
win.classList.add("hidden");

//list of all pattern that need to statisfied to win
const winPatterns = [[0,1,2],
                    [0,4,8],
                    [0,3,6],
                    [3,4,5],
                    [6,7,8],
                    [1,4,7],
                    [2,5,8],
                    [2,4,6]];

let turn = 1;

//add eventListener to every box
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("hii");
        if(turn){
            box.innerText = "X";
            turn = !turn;
        }
        else{
            box.innerText = "O";
            turn = !turn;
        }
        box.disabled = true;
        checkWinner()
    });
});

// checks winner 
function checkWinner(){
    for(let pattern of winPatterns){
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;
        if(val1 != "" && val2 != "" && val3 != ""){
            if(val1 === val2 && val2 === val3){
                const span = document.querySelector(".win span");
                span.innerText = val1;
                win.classList.remove("hidden");
                disableAllButton();
            }
        }
    }
}

//disable all the button in the game
let disableAllButton = ()=>{
    boxes.forEach((box)=>{
        box.disabled = true;
    });
}

//Reset the game to initail state
reset.addEventListener("click",()=>{
    turn = 1;
    console.log("hii");
    boxes.forEach((box)=>{
        box.disabled = false;
        box.innerText = "";
        win.classList.add("hidden");
    });
});