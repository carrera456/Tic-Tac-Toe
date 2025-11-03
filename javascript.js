//mòdul gameboard
const gameboard = (function (){
    let game = new Array(9);
    let playerTurn = undefined;
    const markPosition = function (player,position){
	//marcar posició del tauler
	if (game[position] == undefined)
	    {
		game[position] = player.mark;
		gameboard.advanceTurn(player1,player2);
	    }
	else{
	    return console.log("no es pot marcar, ja està ocupat");
	}
    
    }
    const checkBoard = function (player1,player2){
	let win = undefined;
	//pendent lògica

	//fila 1-2-3 array 0-1-2
	if(
	    game[0] != undefined && game[0] == game[1] && game[1] == game[2]
	)
	    {
		win = game[0];
	    }
	    //fila 4-5-6 array 3-4-5
	else if(
	    game[3] != undefined && game[3] == game[4] && game[4] == game[5]
	)
	    {
		win = game[3];
	    }
	    //fila 7-8-9 array 6-7-8
	else if(
	    game[6] != undefined && game[6] == game[7] && game[7] == game[8]
	)
	    {
		win = game[6];
	    }
	    //columna 1-4-7 array 0-3-6
	else if(
	    game[0] != undefined && game[0] == game[3] && game[3] == game[6]
	)
	    {
		win = game[0];
	    }
	    //columna 2-5-8  array 1-4-7
	else if(
	    game[1] != undefined && game[1] == game[4] && game[4] == game[7]
	)
	    {
		win = game[1];
	    }
	    //columna 3-6-9 array 2-5-8
	else if(
	    game[2] != undefined && game[2] == game[5] && game[5] == game[8]
	)
	    {
		win = game[2];
	    }
	    //diagonal 1-5-9 array 0-4-8
	else if(
	    game[0] != undefined && game[0] == game[4] && game[4] == game[8]
	)
	    {
		win = game[0];
	    }
	    //diagonal 3-5-7 array 2-4-6
	else if(
	    game[2] != undefined && game[2] == game[4] && game[4] == game[6]
	)
	    {
		win = game[2];
	    }

	else{
	    //mirem si queda alguna cel·la buida, si no n'hi ha cap vol dir que és un empat.
	    if(game.findIndex((elem) => elem === undefined) != -1)
		{
		    win = '';
		}
	    else {
		win = 'draw';
		displayGame.displayWinner("És un empat");
	    }

	}
	//comprovem quin és el jugador que ha guanyat
	if(win != 'draw' && win != '' && win != undefined)
	    {
		if(player1.mark == win)
		    {
			player1.addWin;
			displayGame.displayWinner("El guanyador és... " + player1.name);
			return console.log(player1);
			
		    }
		else
		    {
			player2.addWin;
			displayGame.displayWinner("El guanyador és... " + player2.name);
			return console.log(player2);
			
		    }
	    }
	else{
	    return console.log(win);
      
	}
    
    }
  
    const resetGame = function (){
	this.game = new Array(9);
    }
    const advanceTurn = function(player1,player2){
	if (this.playerTurn === undefined)
	    {
		this.playerTurn = player1;
      
	    }
	else if (this.playerTurn == player1)
	    {
		this.playerTurn = player2;
      
	    }
	else{
	    this.playerTurn = player1;
	}
    
	return this.playerTurn;
    }
    return {game, markPosition, checkBoard, resetGame, advanceTurn,playerTurn}
})();


//factory function per jugador
function createPlayer (name,mark){
    let gamesWon = 0;
    const addWin = () => gamesWon++;
    const getGamesWon = () => gamesWon;
    return { name, mark, addWin, getGamesWon  }
}

//creem 2 jugadors

const player1 = createPlayer('John','X');
const player2 = createPlayer('Pepito','O');

const displayGame = (function(){
    let cellPosition = new Array(9);
    for(let i=0;i < cellPosition.length;i++){
	cellPosition[i] = document.getElementById("c"+(i+1));
    }
  
    const updateBoard = function(){
	for(let i = 0; i < 9;i++)
	    {
		cellPosition[i].textContent = gameboard.game[i];      
	    }
    }
    const displayWinner = function(phrase)
	{
	    const winnerDialog = document.getElementById("winnerDialog");
	    const winnerDialogCloseButton = document.querySelector(".closeWinner");
	    const winnerParagraph = document.getElementById("winnerParagraph");
	    winnerDialog.showModal();
	    winnerParagraph.textContent = phrase;
	    winnerDialogCloseButton.addEventListener("click", () => {
		winnerDialog.close();
		gameboard.resetGame();
		updateBoard();
	    });
	}
    const startGame = function(){
	const startGameButton = document.getElementById("startGame");
	startGame.addEventListener("click",(event) =>{
	    const display = document.getElementById("display");
	    display.remove();
	    const dialog1 = document.getElementById("enterPlayer1");
	    dialog1.showModal();
	    const dialog1Button = document.getElementById("okButtonPlayer1");
	    dialog1Button.addEventListener("click", (event) =>{
		event.preventDefault();
		//creem variable form amb tota la infor del formulari
		var form = new FormData(document.getElementById("enterPlayer1Form"));
		//creem formElement per poder llançar la validació manualment de HTML
		var formElement = document.querySelector("enterPlayer1Form");
		var valid = formElement.reportValidity();
		if (valid == true)
		    {
			dialog1.close();
			const document.player1 = createPlayer(form.get("player1"),'X');
			formElement.reset();
		    }
	    })
	})
	const container = document.querySelector(".container");
	container.addEventListener("click", (event) => {
	    switch (event.target.id){
	    case 'c1' :
		gameboard.markPosition(gameboard.playerTurn,0);
		break;
    
	    case 'c2' :
		gameboard.markPosition(gameboard.playerTurn,1);
		break;
	    case 'c3' :
		gameboard.markPosition(gameboard.playerTurn,2);
		break;
	    case 'c4' :
		gameboard.markPosition(gameboard.playerTurn,3);
		break;
	    case 'c5' :
		gameboard.markPosition(gameboard.playerTurn,4);
		break;
	    case 'c6' :
		gameboard.markPosition(gameboard.playerTurn,5);
		break;
	    case 'c7' :
		gameboard.markPosition(gameboard.playerTurn,6);
		break;
	    case 'c8' :
		gameboard.markPosition(gameboard.playerTurn,7);
		break;
	    case 'c9' :
		gameboard.markPosition(gameboard.playerTurn,8);
		break;
	    }

	    updateBoard();
      	    gameboard.checkBoard(player1,player2);
    }
    )}
    return {cellPosition, updateBoard, displayWinner, startGame}
})();
gameboard.advanceTurn(player1,player2);

