const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const gameOverScreen = document.getElementById("gameOver");

/* POSIÇÃO PLAYER */
let playerX = window.innerWidth / 2;
let playerY = window.innerHeight - 200;

/* FÍSICA */
let velocityY = 0;
let gravity = 0.8;
let jumping = false;

/* SCORE */
let score = 0;

/* GAME */
let gameRunning = true;

/* CONTROLES */
const keys = {};

/* ARRAYS */
const rocks = [];
const platforms = [];

/* TECLADO */
document.addEventListener("keydown", (e)=>{

    keys[e.key.toLowerCase()] = true;

    /* PULO */
    if(
        (e.key === "w" ||
        e.key === "ArrowUp" ||
        e.key === " ")
        && !jumping
    ){
        velocityY = -18;
        jumping = true;
    }
});

document.addEventListener("keyup", (e)=>{
    keys[e.key.toLowerCase()] = false;
});

/* CRIAR PLATAFORMAS */
function createPlatforms(){

    for(let i=0;i<8;i++){

        const platform = document.createElement("div");

        platform.classList.add("platform");

        const x = Math.random() * (window.innerWidth - 250);

        const y = window.innerHeight - (i * 130) - 100;

        platform.style.left = x + "px";
        platform.style.top = y + "px";

        game.appendChild(platform);

        platforms.push({
            element: platform,
            x,
            y,
            width:220,
            height:40
        });
    }
}

/* CRIAR PEDRA */
function createRock(){

    const rock = document.createElement("div");

    rock.classList.add("rock");

    const x = Math.random() * (window.innerWidth - 70);

    rock.style.left = x + "px";
    rock.style.top = "-100px";

    game.appendChild(rock);

    rocks.push({
        element: rock,
        x,
        y:-100,
        speed: 5 + Math.random() * 4
    });
}

/* PLAYER */
function updatePlayer(){

    /* MOVIMENTO */
    if(keys["a"] || keys["arrowleft"]){
        playerX -= 8;
    }

    if(keys["d"] || keys["arrowright"]){
        playerX += 8;
    }

    /* LIMITES */
    if(playerX < 0){
        playerX = 0;
    }

    if(playerX > window.innerWidth - 90){
        playerX = window.innerWidth - 90;
    }

    /* GRAVIDADE */
    velocityY += gravity;

    playerY += velocityY;

    /* COLISÃO PLATAFORMAS */
    platforms.forEach(platform => {

        if(
            playerX + 70 > platform.x &&
            playerX < platform.x + platform.width &&

            playerY + 90 > platform.y &&
            playerY + 90 < platform.y + platform.height &&

            velocityY >= 0
        ){
            playerY = platform.y - 90;

            velocityY = 0;

            jumping = false;
        }
    });

    /* CAIU */
    if(playerY > window.innerHeight){
        endGame();
    }

    /* APLICAR */
    player.style.left = playerX + "px";
    player.style.top = playerY + "px";
}

/* PEDRAS */
function updateRocks(){

    for(let i = rocks.length - 1; i >= 0; i--){

        const rock = rocks[i];

        rock.y += rock.speed;

        rock.element.style.top = rock.y + "px";

        /* COLISÃO */
        if(
            playerX < rock.x + 70 &&
            playerX + 90 > rock.x &&

            playerY < rock.y + 70 &&
            playerY + 90 > rock.y
        ){
            endGame();
        }

        /* REMOVE */
        if(rock.y > window.innerHeight){

            rock.element.remove();

            rocks.splice(i,1);

            score++;

            scoreText.innerText = "PONTOS: " + score;
        }
    }
}

/* LOOP */
function gameLoop(){

    if(!gameRunning) return;

    updatePlayer();

    updateRocks();

    requestAnimationFrame(gameLoop);
}

/* GAME OVER */
function endGame(){

    gameRunning = false;

    gameOverScreen.style.display = "block";
}

/* RESTART */
function restartGame(){

    location.reload();
}

/* SPAWN PEDRAS */
setInterval(()=>{

    if(gameRunning){
        createRock();
    }

}, 700);

/* START */
createPlatforms();

gameLoop();