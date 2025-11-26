import { Enemy } from "./enemy.js";
import { Img } from "./img.js";
import { Player } from './player.js'


const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const spritesheet = document.getElementById("spritesheet");
const btnJugar = document.querySelector(".jugar")
canvas.width = 720;
canvas.height = 480;
let backgroundImg;
let jugar = false;
const player = new Player(canvas, spritesheet)
const enemys = [];



//se crean los enemigos aleatoriamente
function createEnemys() {
    let num = player.randomNumero(1, 100, true);
    if (num == 1) {
        let enemy = new Enemy(canvas, spritesheet)
        enemys.push(enemy);
        setTimeout(() => {
            enemy.death = true;
        }, 3000);
    }
}

//actulizar la posicion de los enemigos creados
function updateObjects() {
    enemys.forEach((enemy, i) => {
        enemy.update();
        if (enemy.isOutCanvas() && enemy.death) {
            setTimeout(() => {
                enemys.splice(i, 1);
            })

        }
    });
    player.update();
}

function createBackground() {
    let image = new Image();
    image.src = "/map.png";
    image.onload = () => {
        backgroundImg = image;
    }
}

function death(){
    player.death = true;
    player.image = player.imgDeath;
    setTimeout(()=>{
       btnJugar.style.display = "flex";
       jugar = false;
    },2000);
}

function collisions() {
    enemys.forEach((enemy, i) => {
        if (enemy.collision(player)) {
            if (enemy.type == 6) {
                player.death = true;
                player.image = player.imgDeath;
            } else if (player.isBigger(enemy)) {
                setTimeout(() => {
                    enemys.splice(i, 1);
                    player.image.scale += 0.05;
                    player.imgDeath.scale = player.image.scale;
                }, 0)
            } else {
                death();
            }
        }
    });
}

function drawBackground() {
    if (!backgroundImg) return;
    ctx.drawImage(backgroundImg, 0, 0, canvas.width, canvas.height);
}

createBackground();

btnJugar.addEventListener("click", () => {
    init();
})
function init() {
    player.posicion = { x: 200, y: 200 };
    player.death = false;
    player.imgInit.scale = 0.35;
    player.imgDeath.scale = 0.35;
    player.image = player.imgInit;
    jugar = true;
    btnJugar.style.display = "none";
    enemys.length = 0;
}
//para hacer un buqle infinito
function update() {
    drawBackground();
    createEnemys();
    updateObjects();
    collisions();

    if (jugar) {
        player.update();
    }
    //se utiliza para realizar actualizaciones y animaciones eficientes como parametro recibe otra funcion
    requestAnimationFrame(update);
}
update();

