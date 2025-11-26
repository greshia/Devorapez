import { GameObject } from './game-object.js'
import { Img } from "./img.js";

export class Player extends GameObject {
  constructor(canvas, spritesheet) {
    //canvas, posicion, velocidad, direccion
    let img = new Img(spritesheet, { x: 896, y: 128 }, 128, 128, 0.35);
    super(canvas, { x: 200, y: 200 }, 1, 1, img);
    this.mousePos = { x: 0, y: 0 }
    this.mouseEvent();
    this.death = false;
    this.imgInit = img;
    this.imgDeath = new Img(spritesheet,{x:896,y:0},128,128,0.35);
  }
  update() {
    if(this.death){
      this.draw();
      this.posicion.y -= this.velocidad;
      return;
    }
    this.draw();
    this.move();
    this.collisionCanvas();
  }
  // se mueve el pez
  move() {

    if (this.mousePos.x < this.posicion.x) {
      this.direccion = -1; // mira a la izquierda
    } else {
      this.direccion = 1;  // mira a la derecha
    }


    let v1 = {
      x: this.mousePos.x - this.posicion.x,
      y: this.mousePos.y - this.posicion.y,
    };
    let mag = Math.sqrt(v1.x * v1.x + v1.y * v1.y)
    let vU = {
      x: v1.x / mag,
      y: v1.y / mag,
    };
    let vel = (mag * 8) / 80;

    this.posicion.x += vU.x * (vel);
    this.posicion.y += vU.y * (vel)
  }

  mouseEvent() {
    document.addEventListener("mousemove", (e) => {
      let rect = this.canvas.getBoundingClientRect()
      this.mousePos.x = e.clientX - rect.left
      this.mousePos.y = e.clientY - rect.top
    })
  }
//que el pez no se salga del canvas
  collisionCanvas() {
    // derecha
    if (this.posicion.x + this.image.width / 2 > this.canvas.width) {
      this.posicion.x = this.canvas.width - this.image.width / 2;
    }

    // izquierda
    if (this.posicion.x - this.image.width / 2 < 0) {
      this.posicion.x = this.image.width / 2;
    }

    // arriba
    if (this.posicion.y - this.image.height / 2 < 0) {
      this.posicion.y = this.image.height / 2;
    }

    // abajo s
    if (this.posicion.y + this.image.height / 2 > this.canvas.height) {
      this.posicion.y = this.canvas.height - this.image.height / 2;
    }
  }
}