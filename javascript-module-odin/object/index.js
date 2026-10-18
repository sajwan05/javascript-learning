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
