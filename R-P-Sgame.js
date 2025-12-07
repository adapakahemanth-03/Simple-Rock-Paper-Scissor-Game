
        let score=JSON.parse(localStorage.getItem("score"));
        
        if(score===null){
            score={
                wins:0,
                losses:0,
                draws:0,
            };
        }
       updateScore();

        localStorage.setItem("score",JSON.stringify(score));

        function updateScore(){
         document.querySelector(".js-score").innerText = ` Wins: ${score.wins} Losses: ${score.losses} Draws: ${score.draws}`;

        }


        function game(move){
            const computer=rockPaperScissor();
            let result='';

            const imgMP={
                Rock:'rock.png',
                Paper:'images.png',
                Scissors:'scis.jpg',
             };

            if(move === 'Rock'){
               if(computer === 'Rock')
               {
               result='DRAW';
               }
                else if(computer === 'Paper')
                {
                result='YOU LOST';
                }
                else if(computer === 'Scissors')
                {
                    result='YOU WON';
                }

            }
            else if(move === 'Paper'){
                if(computer === 'Rock')
                {
                    result='YOU WON';
                }
                else if(computer === 'Paper')
                {
                    result='DRAW';
                }
                else if(computer === 'Scissors'){
                    result='YOU LOST';
                }
            }
            else if(move === 'Scissors'){

                if(computer === 'Rock'){
                    result='YOU LOST';
                }
                else if(computer === 'Paper'){
                    result='YOU WON';
                }
                else if(computer === 'Scissors'){
                    result='DRAW';
                }
            }

            if(result === 'YOU WON'){
                score.wins+=1;
            }
            else if(result === 'YOU LOST'){
                score.losses+=1;
            }
            else if(result === 'DRAW'){
                score.draws+=1;
            }

            localStorage.setItem("score",JSON.stringify(score));
            

            document.querySelector(".js-move").innerHTML = `YOU <img class="move-img" src="images/${imgMP[move]}"> COMPUTER <img  class="move-img" src="images/${imgMP[computer]}">`;
            document.querySelector(".js-result").innerText = result;
            updateScore();

           // alert(`You picked ${move} and Computer picked ${computer}  \n ${result} \n Wins: ${score.wins} Losses: ${score.losses} Draws: ${score.draws}`);
                    
        }
       
        function rockPaperScissor(){
         const Number=Math.random();
        
         if(Number>=0 && Number<1/3){
            computer='Rock';
         }
         else if(Number>=1/3 && Number<2/3){
            computer='Paper';
         }
         else if(Number>=2/3 && Number<1){
            computer='Scissors';
         }

         return computer;


        }