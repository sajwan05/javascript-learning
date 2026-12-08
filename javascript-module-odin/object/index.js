const myObject = {
    property: "Value!",
    otherProperty: 77,
    "obnoxious property": function(){
        // do something
    },
};

console.log(myObject);

// There are two ways to get information out of the object
// 1. dot notation
// 2.bracket notation

console.log(myObject.otherProperty);
console.log(myObject["property"]);
console.log(myObject["obnoxious property"]);

// dot notation is preffered but limited 

const variable = "property";
console.log(myObject.variable);

console.log(myObject[variable]);

// objects as a data structure

// first without objects

{
    const playerOneName = "tim";
    const playerTwoName = "jenn";
    const playerOneMarker = "X";
    const playerTwoMarker = "O";
}

// now using objects 
{
    const playerOne = {
        name: "tim",
        marker: "X",
    };

    const playerTwo = {
        name: "jenn",
        marker: "O",
    };

    console.log(playerOne);
    console.log(playerTwo);

    function gameOver(winningPlayer){
        console.log("Congratulations!");
        console.log(`${winningPlayer.name} (${winningPlayer.marker}) is the winner!`);
    }

    gameOver(playerOne);
}

// objects as design pattern

const car = {
    make: "Volkswagen",
    model: "Golf",
    year: 2026,
    color: "blue",
    priceUSD: 40000,

    applyDiscount: function (discountPercentage){
        const multiplier = 1 - discountPercentage / 100;
       return this.priceUSD *= multiplier ;
    },

    getSummary(){
        return `${this.year} ${this.make} ${this.model} in ${this.color}, priced at $${this.priceUSD} (USD).`;
    }

};

console.log(car);
console.log(car.applyDiscount(20));
console.log(car.getSummary());

{
    const rps = {
        playerScore: 0,
        computerScore: 0,
        playRound(playerChoice){
            // Code to play the round, update score if needed, then return the result
        },

        getWinningPlayer() {
            // return the player with the most points("player", computer or tie)
        },
        reset(){
            // reset both players' scores to 0
        },
    };

    rps.playRound("rock");
    console.log(rps.playerScore);

    rps.playRound("rock");
    console.log(rps.computerScore);

    rps.playRound("scissors");
    console.log(rps.playerScore);
    console.log(rps.getWinningPlayer());
    console.log(rps.reset());
}

{
    // Object literal syntax

    const myObject = {
        property: "Value!",
        otherProperty: 77,
        "obnoxious property": function(){
            // do stuff
        },
    };

    console.log(myObject.property);
    console.log(myObject.otherProperty);

    console.log(myObject["property"]);
    console.log(myObject["otherProperty"]);

    console.log(myObject["obnoxious property"]);
}

{
// You can also not use variable with dot notation
    const variable = "property";

    console.log(myObject.variable);

    console.log(myObject[variable]);

    const secondVar = "obnoxious property";

    console.log(myObject[secondVar]);
}

// Object as a data structure
// tic tac toe game first without objects

{
    const playerOneName = "tim";
    const playerTwoNmae = "jenn";
    const playerOneMarker = "X";
    const playerTwoMarker = "O";

// Now tic tac toe game with objects

    const playerOne = {
        name: "tim",
        marker: "X",
    };

    const playerTwo = {
        name: "jenn",
        marker: "O",
    };

    function gameOver (winningPlayer) {
        console.log("Congratulations!");
        console.log(`${winningPlayer.name} (${winningPlayer.marker}) is the winner!`);
    }

    console.log(gameOver(playerOne));

    console.log(gameOver(playerTwo));
}

