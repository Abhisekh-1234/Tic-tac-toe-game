let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let newgamebtn = document.querySelector("#msgbtn");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");


let turn0 = true;

const winPatterns = [[0, 1, 2], [0, 3, 6], [0, 4, 8], [1, 4, 7], [2, 5, 8], [2, 4, 6], [3, 4, 5], [6, 7, 8]];


const resetgame = () => {
    turn0 = true;
    enableboxes();
    msgcontainer.classList.add("hide");

}
boxes.forEach((box) =>
{
    box.addEventListener("click", () => 
    {
        if (turn0) {
            box.innerText="0";
            turn0 = false;
        }
        else 
        {
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;

        checkwinner();
    });
});
const disableboxes = () => {
for (let box of boxes) {
    box.disabled = true;
    msgcontainer.classList.remove("hide");
};
}
const enableboxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        msgcontainer.classList.add("hide");
    };

const resetgame = () => {
    turn0 = true;
    enableboxes();
};

};
const showwinner = (winner) => {
    msg.innerText = `Congratulation winner is ${winner}`;
    msgcontainer.classList.remove("hide");
}
const checkwinner = () => {
    for(let pattern of winPatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText; 
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != "")
        {
            if(pos1val === pos2val && pos2val === pos3val) {

             showwinner(pos1val);
        }
    
     }
}
};
newgamebtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
