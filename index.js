
function winnerIs () {
    const Player1 = Math.floor(Math.random() * 6)
    const Player2 = Math.floor(Math.random() * 6)
    const dices = [`
        <div class="1"> </div>
        <div class="2"> </div>
        <div class="3"> </div>
        <div class="4"> </div>
        <div class="number 5"> </div>
        <div class="6"> </div>
        <div class="7"> </div>
        <div class="8"> </div>
        <div class="9"> </div>
        `, 
        `
        <div class="number 1"> </div>
        <div class="2"> </div>
        <div class="3"> </div>
        <div class="4"> </div>
        <div class="5"> </div>
        <div class="6"> </div>
        <div class="7"> </div>
        <div class="8"> </div>
        <div class="number 9"> </div>
        `,
        `
        <div class="number 1"> </div>
        <div class="2"> </div>
        <div class="3"> </div>
        <div class="4"> </div>
        <div class="number 5"> </div>
        <div class="6"> </div>
        <div class="7"> </div>
        <div class="8"> </div>
        <div class="number 9"> </div>       
        `,
        `
        <div class="number 1"> </div>
        <div class="2"> </div>
        <div class="number 3"> </div>
        <div class="4"> </div>
        <div class="5"> </div>
        <div class="6"> </div>
        <div class="number 7"> </div>
        <div class="8"> </div>
        <div class="number 9"> </div>
        `,
        `
        <div class="number 1"> </div>
        <div class="2"> </div>
        <div class="number 3"> </div>
        <div class="4"> </div>
        <div class="number 5"> </div>
        <div class="6"> </div>
        <div class="number 7"> </div>
        <div class="8"> </div>
        <div class="number 9"> </div>
        `,
        `
        <div class="number 1"> </div>
        <div class="2"> </div>
        <div class="number 3"> </div>
        <div class="number 4"> </div>
        <div class="5"> </div>
        <div class="number 6"> </div>
        <div class="number 7"> </div>
        <div class="8"> </div>
        <div class="number 9"> </div>
        `,]
    
        document.querySelector("#p1").innerHTML = dices[Player1]
        document.querySelector("#p2").innerHTML = dices[Player2]
        
        if (Player1 > Player2){
            document.querySelector("#header").innerHTML = 
            `
            <img src="./images/redflag.png" alt="red flag">
            <h1 class="header p1">Player 1 Wins!</h1>
            `
        } else if (Player2 > Player1){
            document.querySelector("#header").innerHTML =
            `
            <h1 class="header p2">Player 2 Wins!</h1>
            <img src="./images/blueflag.png" alt="blue flag">
            `
        } else{
            document.querySelector("#header").innerHTML =
            `<h1 class="header">It's a Tie!</h1>`
        }
    
};

document.querySelector("button").addEventListener("click", winnerIs)

