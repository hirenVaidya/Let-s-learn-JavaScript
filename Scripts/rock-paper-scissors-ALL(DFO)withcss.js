let score = JSON.parse(localStorage.getItem('score')) ||  {
            wins : 0,   
            losses : 0,
            ties : 0
};
                    
    function playGame(playerMove){
        let computerMove = pickComputerMove();
            if (playerMove === 'Scissors'){   // scissors logic 
                    if (computerMove === 'Rock'){
                        result = 'Lose';
                        playandcomputermove();
                    }
                    else if (computerMove == 'Paper'){
                        result = 'Win';
                        playandcomputermove();
                    }
                    else if (computerMove === 'Scissors'){
                        result = 'Tie';
                        playandcomputermove();
                    }
                    
            }else if (playerMove === 'Rock') {  // rock logic
                if (computerMove === 'Rock'){
                    result = 'Tie';
                    playandcomputermove();
                }
                else if (computerMove == 'Paper'){
                    result = 'Lose';
                    playandcomputermove();
                }
                else if (computerMove === 'Scissors'){
                    result = 'Win';
                    playandcomputermove();
                }
    
            }else if (playerMove === 'Paper'){     //paper logic
                if (computerMove === 'Rock'){
                    result = 'Win';
                    playandcomputermove();
                }
                else if (computerMove == 'Paper'){
                    result = 'Tie';
                    playandcomputermove();

                }
                else if (computerMove === 'Scissors'){
                    result = 'Lose';  
                    playandcomputermove(); 
                }   
            }
            
            function playandcomputermove(){
                document.querySelector('.bothMove').innerHTML = `  You <img src="Image/${playerMove}.png"   class="move-icon">  <img src="Image/${computerMove}.png" class="move-icon"> Computer`;
            }

            document.querySelector('.Result').innerHTML = 'You ' + result ; 

            if (result === 'Win'){
                score.wins += 1;
            }else if (result === 'Lose'){
                score.losses += 1;
            }else if (result === 'Tie'){
                score.ties += 1;
            }

            localStorage.setItem('score',JSON.stringify(score,));

            updatescoreElement();
    }

    function pickComputerMove (){
        const ramdomNumber = Math.random();
        if (ramdomNumber >= 0 &&  ramdomNumber < 1/3 ){
            computerMove = 'Rock';
        }
        else if (ramdomNumber >= 1/3 && ramdomNumber < 2/3){
            computerMove = 'Paper';
        }
        else if (ramdomNumber >= 2/3 && ramdomNumber < 1){
            computerMove = 'Scissors';
        }
        return computerMove;

    }
    function updatescoreElement(){
            document.querySelector('.js-score')
    .innerHTML = `Wins : ${score.wins}, Losses ${score.losses}, Ties : ${score.ties}`;   
    } 
    function Resetplayandcomputermove(){
            document.querySelector('.bothMove').innerHTML = " ";
            document.querySelector('.Result').innerHTML= " ";
    }
            