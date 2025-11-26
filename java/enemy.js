import { GameObject } from "./game-object.js";
import { Img } from "./img.js";

export class Enemy extends GameObject {
    constructor(canvas, spritesheet) {
        super(canvas, { x: 200, y: 300 }, 1, 1, null)
        this.spritesheet = spritesheet;
        //para generar un numero aleatoriamente
        this.type = this.randomNumero(1, 7, true);
        this.angle = 0;
        this.death = false;
        this.create();
        this.generatePosition();
    }
//aqui se generan los enemigos aleatoriamente
    create() {
        switch (this.type) {
            case 1:
                this.image = new Img(this.spritesheet, { x: 1024, y: 1024 }, 128, 128, 0.6);
                break;
            case 2:
                this.image = new Img(this.spritesheet, { x: 1152, y: 256 }, 128, 128, 0.5);
                break;
            case 3:
                this.image = new Img(this.spritesheet, { x: 1024, y: 1280 }, 128, 128, 0.8);
                break;
            case 4:
                this.image = new Img(this.spritesheet, { x: 1024, y: 512 }, 128, 128, 0.7);
                break;
            case 5:
                this.image = new Img(this.spritesheet, { x: 896, y: 1280 }, 128, 128, 0.8);
                break;
            case 6:
                this.image = new Img(this.spritesheet, { x: 896, y: 768 }, 128, 128, 0.9);
                break;
            case 7:
                this.image = new Img(this.spritesheet, { x: 1024, y: 1024 }, 128, 128, 0.2);
                break;
        }
    }

    update() {
        this.draw();
        this.posicion.x += Math.cos(this.angle) * this.velocidad;
        this.posicion.y += Math.sin(this.angle) * this.velocidad;
        this.changeDirection();
    }
//genera las posiciones del los enemigos
    generatePosition(){
        let numRandom= this.randomNumero(1,2,true);
        let x,y;
        if(numRandom==1){
            x = this.canvas.width + this.image.width;
            y = this.randomNumero(this.image.height,this.canvas.height - this.image.height,true);

            this.angle = this.randomNumero(170,190, true) * (Math.PI/180);
            this.direccion = -1;
        }
        else if(numRandom==2){
            x = -this.image.width;
            y = this.randomNumero(this.image.height,this.canvas.height - this.image.height,true);

            this.angle = this.randomNumero(-10,10, true) * (Math.PI/180);
            this.direccion = 1;
        }
        this.posicion = {x:x,y:y};
    }
//cambia de direccion
    changeDirection(){
        let numRandom = this.randomNumero(1,1000,true);
        if(numRandom==1){
            let angleRandom = this.randomNumero(1,360,true);
            this.angle = angleRandom * (Math.PI/180);
            this.direccion = angleRandom > 90 && angleRandom <= 270 ? -1 : 1;
            this.velocidad = this.randomNumero(1,2,false);
        }
    }

}