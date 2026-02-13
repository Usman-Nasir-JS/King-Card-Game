console.log("Hello world!");


let firstImage = document.getElementById("img-1");
let secondImage = document.getElementById("img-2");
let thirdImage = document.getElementById("img-3");

let message = document.getElementById("message");
let isFlipped = false;


function cardChange(userNumber) {

    if (!isFlipped) {

        let kingNumber = Math.ceil(Math.random() * 3);
        
        let gameWin = document.getElementById("gameWin");
        let gameLoss = document.getElementById("gameLoss");


        if (kingNumber === 1) {
            firstImage.src = "./images/king-card.jpg";
            secondImage.src = "./images/jocker-card.jpg";
            thirdImage.src = "./images/jocker-card.jpg";
        }
        
        else if (kingNumber === 2) {
            firstImage.src = "./images/jocker-card.jpg";
            secondImage.src = "./images/king-card.jpg";
            thirdImage.src = "./images/jocker-card.jpg";
        }

        else if (kingNumber === 3) {
            firstImage.src = "./images/jocker-card.jpg";
            secondImage.src = "./images/jocker-card.jpg";
            thirdImage.src = "./images/king-card.jpg";    
        }

        isFlipped = true

        if (userNumber === kingNumber) {
            message.innerHTML = "You Won!";
            message.style.color = "green";
            message.style.color = "64px";

            gameWin.innerHTML++
        }
        else{
            message.innerHTML = "You Loss...!";
            message.style.color = "red";
            message.style.color = "64px";

            gameLoss.innerHTML++
        }

    }

};


function resetGame() {
 
    firstImage.src = "./images/back-card.png";
    secondImage.src = "./images/back-card.png";
    thirdImage.src = "./images/back-card.png";    

    isFlipped = false;
    message.innerHTML = "";

};
