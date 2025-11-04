let player1
let player2

//mòdul gameboard
const gameboard = (function (){
    let game = new Array(9);
    let playerTurn = undefined;
    const markPosition = function (player,position){
	//marcar posició del tauler
	if (this.game[position] == undefined)
	    {
		this.game[position] = player.mark;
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
	    this.game[0] != undefined && this.game[0] == this.game[1] && this.game[1] == this.game[2]
	)
	    {
		win = this.game[0];
	    }
	    //fila 4-5-6 array 3-4-5
	else if(
	    this.game[3] != undefined && this.game[3] == this.game[4] && this.game[4] == this.game[5]
	)
	    {
		win = this.game[3];
	    }
	    //fila 7-8-9 array 6-7-8
	else if(
	    this.game[6] != undefined && this.game[6] == this.game[7] && this.game[7] == this.game[8]
	)
	    {
		win = this.game[6];
	    }
	    //columna 1-4-7 array 0-3-6
	else if(
	    this.game[0] != undefined && this.game[0] == this.game[3] && this.game[3] == this.game[6]
	)
	    {
		win = this.game[0];
	    }
	    //columna 2-5-8  array 1-4-7
	else if(
	    this.game[1] != undefined && this.game[1] == this.game[4] && this.game[4] == this.game[7]
	)
	    {
		win = this.game[1];
	    }
	    //columna 3-6-9 array 2-5-8
	else if(
	    this.game[2] != undefined && this.game[2] == this.game[5] && this.game[5] == this.game[8]
	)
	    {
		win = this.game[2];
	    }
	    //diagonal 1-5-9 array 0-4-8
	else if(
	    this.game[0] != undefined && this.game[0] == this.game[4] && this.game[4] == this.game[8]
	)
	    {
		win = this.game[0];
	    }
	    //diagonal 3-5-7 array 2-4-6
	else if(
	    this.game[2] != undefined && this.game[2] == this.game[4] && this.game[4] == this.game[6]
	)
	    {
		win = this.game[2];
	    }

	else{
	    //mirem si queda alguna cel·la buida, si no n'hi ha cap vol dir que és un empat.
	    if(this.game.findIndex((elem) => elem === undefined) != -1)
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
			player1.addWin();
			displayGame.displayWinner("El guanyador és... " + player1.name);
			return console.log(player1);
			
		    }
		else
		    {
			player2.addWin();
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
	displayGame.displayTurn(this.playerTurn)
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


const displayGame = (function(){
    const player1Display = document.getElementById("player1Display");
    const player2Display = document.getElementById("player2Display");
    const display = document.getElementById("display");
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
		displayPlayer(player1Display,player1);
		displayPlayer(player2Display,player2);
	    });
	}
    const startGameButton = document.getElementById("startGame");
    startGameButton.addEventListener("click",(event) =>{
	startGame();
    })
    const startGame = function(){
	display.removeChild(display.firstChild);
	const dialog1 = document.getElementById("enterPlayer1");
	dialog1.showModal();
	const dialog1Button = document.getElementById("okButtonPlayer1");
	dialog1Button.addEventListener("click", (event) =>{
	    event.preventDefault();
	    //creem variable form amb tota la infor del formulari
	    let form = new FormData(document.getElementById("enterPlayer1Form"));
	    //creem formElement per poder llançar la validació manualment de HTML
	    let formElement = document.getElementById("enterPlayer1Form");
	    let valid = formElement.reportValidity();
	    if (valid == true)
		{
		    dialog1.close();
		    player1 = createPlayer(form.get("player1"),'X');
		    displayPlayer(player1Display,player1);
		    formElement.reset();
		    const dialog2 = document.getElementById("enterPlayer2");
		    dialog2.showModal();
		    const dialog2Button = document.getElementById("okButtonPlayer2");
		    dialog2Button.addEventListener("click", (event) =>{
			event.preventDefault();
			//creem variable form amb tota la infor del formulari
			var form = new FormData(document.getElementById("enterPlayer2Form"));
			//creem formElement per poder llançar la validació manualment de HTML
			var formElement = document.getElementById("enterPlayer2Form");
			var valid = formElement.reportValidity();
			if (valid == true)
			    {
				dialog2.close();
				player2 = createPlayer(form.get("player2"),'O');

				displayPlayer(player2Display,player2);
				formElement.reset();
				gameboard.advanceTurn(player1,player2);
				
			    }
		    })
		}
	})


    }
    const displayPlayer = function(element,player){
	const playerName = element.querySelector(".playerName");
	playerName.textContent = player.name;
	const playerWon = element.querySelector(".playerWonLabel");
	playerWon.textContent = "Rounds won:" + player.getGamesWon();	
    }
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
    })
    const displayTurn = function(player) {
	display.textContent = player.name + " turn";
    }
    return {cellPosition, updateBoard, displayWinner, startGame, displayTurn}
})
();


