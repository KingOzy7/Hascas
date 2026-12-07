const body = document.getElementById("body");
const ballObj = document.getElementById("ball");
const optionBox = document.getElementById("option");
const selection = document.getElementById("items")
const mover = document.getElementById("round-mover")
const miniMover = document.getElementById("round-object")
const tracker = document.getElementById("tracker")
let screenWidth = window.innerHeight
console.log(screenWidth);
let tellerLeft = 50
let tellerTop = 50
let userTeam;
let otherTeam
let controlled;
let passTime = 1500;
let shootTime = 2500;
let startGame = false;
let playerX = 0;
let playerY = 0;
let touchStartX = 0;
let touchStartY = 0;
let firstPass;





const players = [
  { role: "GK", no: "1", team: "red", hasBall: false, name: "Courtiois", position: [30, 160], direction: "T" },
  { role: "DF", no: "2", team: "red", hasBall: false, name: "Carvajal", position: [80, 80], direction: "T" },
  { role: "DF", no: "3", team: "red", hasBall: false, name: "Raja", position: [80, 200], direction: "T" },
  { role: "DF", no: "4", team: "red", hasBall: false, name: "Varane", position: [140, 20], direction: "T" },
  { role: "DF", no: "5", team: "red", hasBall: false, name: "Mendy", position: [140, 120], direction: "T" },
  { role: "MF", no: "6", team: "red", hasBall: false, name: "Kane", position: [140, 210], direction: "T" },
  { role: "MF", no: "7", team: "red", hasBall: false, name: "Chinagorom Festus", position: [140, 300], direction: "T" },
  { role: "MF", no: "8", team: "red", hasBall: false, name: "Fabinho", position: [230, 50], direction: "T" },
  { role: "MF", no: "9", team: "red", hasBall: false, name: "Thiago", position: [230, 260], direction: "T" },
  { role: "CAP", no: "10", team: "red", hasBall: false, name: "Messi", position: [290, 150], direction: "D" },
  { role: "FW", no: "11", team: "red", hasBall: false, name: "Neymar", position: [230, 150], direction: "T" },
  { role: "GK", no: "1", team: "blue", hasBall: false, name: "Ochoa", position: [570, 160], direction: "D" },
  { role: "DF", no: "2", team: "blue", hasBall: false, name: "Alba", position: [480, 30], direction: "D" },
  { role: "DF", no: "3", team: "blue", hasBall: false, name: "Pique", position: [480, 100], direction: "D" },
  { role: "DF", no: "4", team: "blue", hasBall: false, name: "Sergio Ramos", position: [480, 200], direction: "D" },
  { role: "DF", no: "5", team: "blue", hasBall: false, name: "Kawhi", position: [480, 300], direction: "D" },
  { role: "MF", no: "6", team: "blue", hasBall: false, name: "De Bruyne", position: [400, 30], direction: "D" },
  { role: "MF", no: "10", team: "blue", hasBall: false, name: "Kodi", position: [400, 200], direction: "D" },
  { role: "MF", no: "8", team: "blue", hasBall: false, name: "Pogba", position: [400, 100], direction: "D" },
  { role: "MF", no: "9", team: "blue", hasBall: false, name: "Grealish", position: [400, 300], direction: "D" },
  { role: "CAP", no: "7", team: "blue", hasBall: false, name: "Ronaldo", position: [320, 80], direction: "R" },
  { role: "FW", no: "11", team: "blue", hasBall: false, name: "Lewandowski", position: [320, 200], direction: "L" }
]


const ball = {
    possesor:null,
    speed:0,
    direction:null,
    position:[null,null],
    holdingTeam:null,
    
}

//chooseTeam func
function chooseTeam() {
 userTeam = selection.value
 if(userTeam === "red"){
     otherTeam = "blue"
   }
  else{
   otherTeam = "red"   
  }
  
  players.forEach(player =>{
    if (player.team === userTeam && player.role === "CAP"){
        let firstPlayer;
        ball.possesor = player.name
ball.holdingTeam = player.team
        player.hasBall = true;
        controlled = player
        firstPlayer = controlled
        
        
        ball.position[0] = firstPlayer.position[0]
        ball.position[1] = firstPlayer.position[1]
        ball.direction = firstPlayer.direction  
        ballObj.style.transform = `translateY(${ball.position[0] + 20}px)  translateX(${ball.position[1] + 10}px)`
        tracker.style.transform = `translateY(${ball.position[0] - 20}px)  translateX(${ball.position[1] + 10}px)`
        
        }
})

optionBox.style.display = "none"       
}
//End of chooseTeam func

//createGame function
function createGame(){
    players.forEach(player => {
        const playerObj = document.createElement("img");
        playerObj.style.fontSize = "2rem"
        playerObj.style.position = "absolute"
        playerObj.classList.add(player.team)
        playerObj.id = player.name
        if(player.team === "red") {
           playerObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) ` 
            playerObj.src = "red.png"
          }
          else{
                  playerObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(180deg)`
                  playerObj.src = "blue.png"
                  }
        body.appendChild(playerObj)
        
            if (player.direction === "D"){
                      playerObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(180deg)  `
                 }
                 if (player.direction === "T"){
                      playerObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(0deg)  `
                 }
                 if (player.direction === "R"){
                      playerObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(270deg)  `
                 }
                 if (player.direction === "L"){
                      playerObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(90deg)  `
                 }
              
                 
        
    })
    
}
//End of createGame Function
createGame()
//pass Func
function passBall(holder,direction,position){
    firstPass = true
setTimeout(()=>{ 
      if(!startGame){ 
 startGame = true
 }
},3000);
if(holder.hasBall){
    if(direction === "T"){ 
          updateBallPass(12,0.8,0)
     }
     else if(direction === "D"){
         updateBallPass(12,-0.8,0)
  }
     else if(direction === "R"){  
     updateBallPass(12,0,0.8)
     }
     else if(direction === "L" ){ 
     updateBallPass(12,0,-0.8)
      }
     else if(direction === "LT"){ 
     updateBallPass(12,-0.8,-0.8)
      }
      else if(direction === "LD"){ 
     updateBallPass(12,0.8,-0.8)
      }
     else if(direction === "RT"){ 
     updateBallPass(12,-0.8,0.8)
      }
     else if(direction === "RD"){ 
     updateBallPass(12,0.8,0.8)
      }
  }
  
  //Demaca
}

//Shoot function
function shootBall(holder,direction,position){ 
firstPass = true

setTimeout(()=>{ 
      if(!startGame){ 
 startGame = true
 }
},3000);

if(holder.hasBall){
    if(direction === "T"){ 
        updateBallPass(3,0.7,0) 
     }
     else if(direction === "D"){
         updateBallPass(3,-0.7,0)
  }
     else if(direction === "R"){  
     updateBallPass(3,0,0.7)
     }
     else if(direction === "L" ){ 
     updateBallPass(3,0,-0.7)
      }
     else if(direction === "LT"){ 
     updateBallPass(3,-0.6,-0.3)
      }
      else if(direction === "LD"){ 
     updateBallPass(3,0.6,-0.3)
      }
     else if(direction === "RT"){ 
     updateBallPass(3,-0.6,0.3)
      }
     else if(direction === "RD"){ 
     updateBallPass(3,0.6,0.3)
      }
  }
  
  //Demaca
}


//Update ball pass function
function updateBallPass(non,y,x){
    
  ball.possesor = null
  ball.holdingTeam = null
  players.forEach(player=>{
      player.hasBall = false
  })
     const interval = setInterval(()=>{
         
             
             if(passTime === 0){ 
                  clearInterval(interval)
                  
         }
         else{
         passTime = passTime - non;
             ball.position[0] = ball.position[0] + y,
             ball.position[1] = ball.position[1] + x
             ballObj.style.transform = `translateY(${ball.position[0] + 20 }px)  translateX(${ball.position[1] + 10}px)`
          const newArray = players.filter((player)=>  player.name !== ball.possesor
          )
          newArray.forEach((element) => {
  const myx = Math.round(ball.position[1]);
  const myy = Math.round(ball.position[0]);
  if (
  (myx === element.position[1] && myy === element.position[0])) {
  clearInterval(interval);
  // ... rest of your catch code


    
    players.forEach(player =>{
        if(player.name !== element.name){
             player.hasBall = false
        }
        else{ 
           player.hasBall = true;
            ball.possesor = player.name
ball.holdingTeam = player.team;
             
             player.team === userTeam ? controlled = player :moveAi();
              tracker.style.transform = `translateY(${ball.position[0] - 20}px)  translateX(${ball.position[1] + 10}px)`
          }
          
    })
  }
});
          
          }
          
          
        
             
         },1)
    if(passTime ===0){ 
    passTime = 1500
     }
}

function switchPlayer(){
   if(startGame){  
        const array = [];
        let ballDir = Math.round(ball.position[0] + ball.position[1])
        let diffDistance;
        let nearestPlayer;
        let chosen;
        let chosenObj;
        let chosenDirection;
         const  bombis = []
          players.forEach(player => {
                if(player.team !== ball.holdingTeam && player.team === controlled.team && player.name !== controlled.name){  
                   let playerPosition = Math.round(player.position[0] + player.position[1])
                  diffDistance = Math.abs(ballDir - playerPosition)
                  bombis.push(player.name)
                  array.push(diffDistance)
                }      
          })
          let smalest  = Math.min(...array)
           for(let increaser = 0;increaser<array.length;increaser++){ 
                if(smalest === array[increaser]){ 
                      nearestPlayer = bombis[increaser]
                      players.forEach(player => {
                           if(nearestPlayer === player.name){  
                               chosen = player
                               controlled = player
                                 console.log(player.name);
                  
                            }
                      })
                     break
                 }
            }
}
}
//end of updateBallPass

//moveAi() function

function moveAi(){ 
players.forEach(player => {
    if(player.name === ball.possesor){ 
    let counter = 1000;
     
     const playerInterval = setInterval(()=>{
        counter--;
        if(counter === 0){  
     //   players.forEach()
      let  nearestPositionY = findNearestTeammate(players,player).position[0]
      let  nearestPositionX = findNearestTeammate(players,player).position[1]
      let passDirection;
      
       player.position[0] < nearestPositionY && player.position[1] < nearestPositionX ? passDirection = "RD":
       player.position[0] > nearestPositionY && player.position[1] < nearestPositionX ? passDirection = "RT":
       player.position[0] < nearestPositionY && player.position[1] > nearestPositionX ? passDirection = "LD":
      player.position[0] > nearestPositionY && player.position[1] > nearestPositionX ? passDirection = "LT":
      player.position[0]  === nearestPositionY && player.position[1] > nearestPositionX ? passDirection = "L":
      player.position[0]  === nearestPositionY && player.position[1] < nearestPositionX ? passDirection = "R":
      player.position[0] < nearestPositionY && player.position[1] === nearestPositionX ? passDirection = "T":
      passDirection = "D";
      
        passBall(player,passDirection,player.position);
        clearInterval(playerInterval)
        }else{
         const aiPlayer = document.getElementById(player.name);
         if (player.team ==="red"){
             player.position[0] = player.position[0] + 0.3
             player.position[1] = player.position[1]
             ball.position[0] = ball.position[0] + 0.3
             ball.position[1] = ball.position[1]
         }
         else{
              player.position[0] = player.position[0] - 0.3
              player.position[1] = player.position[1]
              ball.position[0] = ball.position[0] - 0.3
              ball.position[1] = ball.position[1]
         }
        ballObj.style.transform = `translateY(${player.position[0]-15}px)  translateX(${player.position[1]}px)`
        aiPlayer.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px)`
        }
     },1)
     }
}
)
}





function findNearestTeammate(players, chosenPlayer) {
  const teammates = players.filter((player) => player.team === chosenPlayer.team && player !== chosenPlayer);
  let nearestTeammate = null;
  let minDistance = Infinity;

  teammates.forEach((teammate) => {
    const distance = Math.sqrt(
      Math.pow(teammate.position[0] - chosenPlayer.position[0], 2) +
      Math.pow(teammate.position[1] - chosenPlayer.position[1], 2)
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearestTeammate = teammate;
    }
  });

  return nearestTeammate;
}

//MOVE PLAYER

function movePlayer(user,direction,speed){
    if(firstPass){  
    if(speed){  
      if(direction === "T"){
        updatePlayer(user,"D",-speed,0)
     }
     else if(direction === "D"){
         updatePlayer(user,"T",speed,0)
  }
    else if(direction === "R"){  
     updatePlayer(user,direction,0,speed)
     }
     else if(direction === "L" ){ 
     updatePlayer(user,direction,0,-speed)
      }
      
     else if(direction === "LT"){ 
     updatePlayer(user,direction,-speed,-speed)
      }
      else if(direction === "LD"){ 
     updatePlayer(user,direction,speed,-speed)
      }
     else if(direction === "RT"){ 
     updatePlayer(user,direction,-speed,speed)
      }
     else if(direction === "RD"){ 
     updatePlayer(user,direction,speed,speed)
      }
    }
    else {
        if(direction === "T"){
        updatePlayer(user,"D",-2,0)
        }
     else if(direction === "D"){
         updatePlayer(user,"T",2,0)
        }
    else if(direction === "R"){  
     updatePlayer(user,direction,0,2)
         }
     else if(direction === "L" ){ 
     updatePlayer(user,direction,0,-2)
         }
      
     else if(direction === "LT"){ 
     updatePlayer(user,direction,-2,-2)
         }
      else if(direction === "LD"){ 
     updatePlayer(user,direction,2,-2)
         }
     else if(direction === "RT"){ 
     updatePlayer(user,direction,-2,2)
         }
     else if(direction === "RD"){ 
     updatePlayer(user,direction,2,2)
         }
         }}
    }
   

function updatePlayer(user,direction,y,x){ 
const userObj = document.getElementById(user.name);
   players.forEach(player => {
            
            if (user.name === player.name){
                player.direction = direction
                
                player.position[0] = player.position[0] + y
                player.position[1] = player.position[1] + x
                if (direction === "D"){
                      userObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(180deg)  `
                 }
                 if (direction === "T"){
                      userObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(0deg)  `
                 }
                 if (direction === "R"){
                      userObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(270deg)  `
                 }
                 if (direction === "L"){
                      userObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) rotate(90deg)  `
                 }
                 
                if(user.team === userTeam && user.name === controlled.name){  
               tracker.style.transform = `translateY(${player.position[0] - 20}px)  translateX(${player.position[1] + 10}px)` 
                 }
                //setTimeout(
                        //function(){ userObj.style.transform = `translateY(${player.position[0]}px)  translateX(${player.position[1]}px) `
          //      },100);
                
                if(user.name === ball.possesor){
                    ball.position[0] = ball.position[0] + y
                   ball.position[1] = ball.position[1] + x 
                    if (direction ==="T"){
                       ballObj.style.transform = `translateY(${ball.position[0] + 20}px)  translateX(${ball.position[1] +10}px) `
                      }
                      if (direction ==="D"){
                       ballObj.style.transform = `translateY(${ball.position[0] - 5}px)  translateX(${ball.position[1] +10}px) `
                      }
                        if (direction ==="L"){
                       ballObj.style.transform = `translateY(${ball.position[0]+7}px)  translateX(${ball.position[1] - 5}px) `
                      }
                       if (direction ==="R"){
                       ballObj.style.transform = `translateY(${ball.position[0]+7}px)  translateX(${ball.position[1] + 20}px) `
                      }
                    
                  }
                  else{
                        if(Math.round(ball.position[0]) === Math.round(player.position[0]) && Math.round(ball.position[1]) === Math.round(player.position[1])){ 
                            ball.possesor = player.name
                            ball.holdingTeam = player.team
                            player.hasBall = true
                            if(user.team === otherTeam){  
                            moveAi()
                            }
                            
                            players.forEach(player=>{
                                if(player.name !== ball.possesor){
                                    player.hasBall = false
                                  }
                             })
                         }
                    }
            }
        })
        const newArray = players.filter((player)=>  player.name !== ball.possesor
          )
          newArray.forEach((element) => {
  const myx = Math.round(ball.position[1]);
  const myy = Math.round(ball.position[0]);
  if (myx === element.position[1] && myy === element.position[0]) {
//clearInterval(interval)
    
    players.forEach(player =>{
        if(player.name !== element.name){
             player.hasBall = false
        }
        else{ 
           player.hasBall = true;
            ball.possesor = player.name
ball.holdingTeam = player.team;
             
             player.team === userTeam ? controlled = player :moveAi();
          }
    })
  }
});
}

mover.addEventListener('touchstart', (event) => {
  touchStartX = event.touches[0].clientX;
  touchStartY = event.touches[0].clientY;
});

mover.addEventListener('touchmove', (event) => {
  const touch = event.touches[0];
  const deltaX = touch.clientX - touchStartX;
  const deltaY = touch.clientY - touchStartY;
  const threshold = 40; // adjust this value to change the sensitivity

  if (Math.abs(deltaX) > threshold) {
    if (deltaX > 0) {
      // move player right
      miniMover.style.left =` ${tellerLeft+ 20}px`
      movePlayer(controlled, 'R',0.4);
    } else {
      // move player left
       miniMover.style.left =` ${tellerLeft - 20}px`
      movePlayer(controlled, 'L',0.4);
    }
  }

  if (Math.abs(deltaY) > threshold) {
    if (deltaY > 0) {
      // move player down
      miniMover.style.top =` ${tellerTop + 20}px`
      movePlayer(controlled, 'D',0.4);
    } else {
      // move player up
      miniMover.style.top =` ${tellerTop - 20}px`
      movePlayer(controlled, 'T',0.4);
    }
  }

  event.preventDefault();
});

//Moving players
   
function followBall(){
    if(startGame){  
        const array = [];
        let ballDir = Math.round(ball.position[0] + ball.position[1])
        let diffDistance;
        let nearestPlayer;
        let chosen;
        let chosenObj;
        let chosenDirection;
         const  bombis = []
          players.forEach(player => {
                if(player.team !== ball.holdingTeam){  
                   let playerPosition = Math.round(player.position[0] + player.position[1])
                  diffDistance = Math.abs(ballDir - playerPosition)
                  bombis.push(player.name)
                  array.push(diffDistance)
                }      
          })
          let smalest  = Math.min(...array)
           for(let increaser = 0;increaser<array.length;increaser++){ 
                if(smalest === array[increaser]){ 
                      nearestPlayer = bombis[increaser]
                      players.forEach(player => {
                           if(nearestPlayer === player.name){  
                               chosen = player
                                 //console.log(player.name);
                  
                            }
                      })
                     break
                 }
            }
            players.forEach(player=>{
               if( player.name === chosen.name){
                    player.position[0] < ball.position[0] && player.position[1] < ball.position[1] ? chosenDirection = "RD":
                    player.position[0] > ball.position[0] && player.position[1] < ball.position[1] ? chosenDirection = "RT":
                    player.position[0] < ball.position[0] && player.position[1] > ball.position[1] ? chosenDirection = "LD":
                    player.position[0] > ball.position[0] && player.position[1] > ball.position[1] ? chosenDirection = "LT":
                    player.position[0]  === ball.position[0] && player.position[1] > ball.position[1] ? chosenDirection = "L":
                    player.position[0]  === ball.position[0] && player.position[1] < ball.position[1] ? chosenDirection = "R":
                    player.position[0] < ball.position[0] && player.position[1] === ball.position[1] ? chosenDirection = "T":
                    player.position[0] === ball.position[0] && player.position[1] === ball.position[1] ? (ball.possesor = chosen.name, holdingTeam = chosen.team, moveAi()):
                    chosenDirection = "D";
                    if(player.position[0] === ball.position[0] && player.position[1] === ball.position[1]){ 
                        ball.possesor = chosen.name
                        holdingTeam = chosen.team
                        moveAi()
                     }
                   movePlayer(chosen,chosenDirection,0.5)
      
               }
               else if(player.name !== ball.possesor){
                   
                if (ball.position[0] > player.position[0] && player.role !== "GK") {
                   movePlayer(player,"D",0.2)
               }
               else if (ball.position[0] < player.position[0] && player.role !== "GK") {
                   movePlayer(player,"T",0.2)
               }
               else if(ball.position[1] > player.position[1]&& player.role === "GK"){ 
               movePlayer(player,"R",0.4)
                }
                else if(ball.position[1] < player.position[1]&& player.role === "GK"){ 
               movePlayer(player,"L",0.4)
                }
              
              }
            
             })
    }
  
  
}

  setInterval(
  ()=>{
      followBall()
  }
  ,50)
  
  
 
