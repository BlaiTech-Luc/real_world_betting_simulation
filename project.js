

//the different stepps to follow and realize this projecct are highlighted below

// 1- Deposit money
// 2- Determine the number of times to  bet on
// 3- collect a bet amount
// 4- spine the slot machine
// 5- check if the user won
// 6- give the user their winning
// 7- play aainn option


//deposit some money
const prompt = require("prompt-sync")();

const ROWS = 3;
const COLS = 3;

const SYMBOLS_COUNT = {
   A: 2,
   B: 4,
   C: 6,
   D: 8
}
const SYMBOLS_VALUE = {
   A: 5,
   B: 4,
   C: 3,
   D: 2
}

const deposit = () => {

    while(true){
    const depositAmount = prompt("Enter a deposit amount: ");
    const numberDepositAmount = parseFloat(depositAmount);

    if(isNaN(numberDepositAmount) || numberDepositAmount < 0){
        console.log("Invalid deposit amount, try again!");
     }

     else{
        return numberDepositAmount;
     }
    }
};


//Determine number of lines on bet
const getNumberOfLines = ()=>{
     while(true){
    const lines = prompt("Enter number of lines (1-3): ");
    const numberOfLines = parseFloat(lines);

    if(isNaN(numberOfLines) || numberOfLines < 0 ||numberOfLines > 3){
        console.log("Invalid number of lines, try again!");
     }

     else{
        return numberOfLines;
     }
    }
};


//collets a bet amount
const getBet = (balance, lines)=>{
     while(true){
    const bets = prompt("Enter total bets per line: ");
    const numberBets = parseFloat(bets);

    if( isNaN(numberBets) || numberBets < 0 || numberBets > (balance / lines)){
        console.log("Invalid bet, try again!");
     }

     else{
        return numberBets;
     }
    }
};


//spinn the slot machine.

const spin = ()=>{
   const symbols = [];

   for(const [symbol, count] of Object.entries(SYMBOLS_COUNT)){
     for(let i = 0; i < count; i++){
      symbols.push(symbol);
     }
   }


   const reels = [];

   for(let i = 0; i < COLS; i++){
      reels.push([]);
      const reelSymbols = [...symbols];
      for(let j = 0; j < ROWS; j++){
         const randomIndex = Math.floor(Math.random() * reelSymbols.length);
         const selectedReel = reelSymbols[randomIndex];
         reels[i].push(selectedReel);
         reelSymbols.splice(randomIndex, 1);
      }
   }
   return reels;
};

//Now we are tryna check if the user has won or not.

//The following is written to transpose the given form of matrix that is formed by the math.random function above.

 const transposeFunction = (reels)=>{

   const  rows = [];

   for( let i = 0; i < ROWS; i++){
      rows.push([]);
      for( let j = 0; j < COLS; j++){
         rows[i].push(reels[j][i]);
      }
   }
     return rows
 };

 //Next function is to print rows

 const printRows = (rows) => {
     
   for( const row of rows){
      let rowString = " ";
      for(const [i, symbol] of row.entries()){
         rowString += symbol;
         if(i != row.length - 1){
            rowString += (" | ");
         }
      }
      console.log(rowString)
   }
 };

 //function to check a win

 const getWinning = (rows, bet, lines)=>{
   let winnings = 0;

   for(let row = 0; row < lines; row++){
      const symbols = rows[row];

      let allSame = true;


      for(const symbol of symbols){
         if(symbol != symbols[0]){
            allSame = false;
            break;
         }
      }

      if(allSame){
         winnings += bet * SYMBOLS_VALUE[symbols[0]];
      }
   }

   return winnings;
 }


function game(){
   
   let balance = deposit();

   while(true){
     const numberOfLines = getNumberOfLines();
     const bet = getBet(balance, numberOfLines);

     balance -= bet * numberOfLines;
     console.log("You have a balance of $" + balance);

     const reels = spin();
     const rows = transposeFunction(reels);
     printRows(rows);
     const winnings = getWinning(rows, bet, numberOfLines);

     balance += winnings
     console.log("You won, $" + winnings.toString());

     if(balance <= 0){
      console.log("You ran out of money!");
      break;
     }
     
     const playAgain = prompt("Do you want to play again (y/n)?: ");
     if(playAgain != "y") break;
   };
}

game();