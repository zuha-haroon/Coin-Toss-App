function tossCoin(){
    let result = document.getElementById("result");
    let tossResult = Math.random() < 0.5 ? "Head" : "Tails";
    result.textContent = "Result:" + tossResult;
}


let colors = ["#ABDEE6" , "#CCE2CB" , "#97C1A9" , "#B6CfB6" , "#D2F0D5" , "#D4F0F0"];
let div = document.getElementById("div");

function bgChange(){
    let random = Math.floor(Math.random() * colors.length);
    div.style.backgroundColor = colors[random];
}
