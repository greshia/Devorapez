//de esta calse de heradaran todos los objetos de nuestro juego
export class GameObject{
    constructor(canvas, posicion, velocidad, direccion, image){
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.posicion = posicion;
        this.velocidad = velocidad;
        this.direccion = direccion;
        this.image = image;
        this.hitbox = {};
    }
    drawHitbox(){
       this.ctx.beginPath();
       this.ctx.strokeRect(
        this.hitbox.x, this.hitbox.y, this.hitbox.width, this.hitbox.height
       );
       this.ctx.strokeStyle = "blue";
       this.ctx.lineWidth = 2;
       this.ctx.stroke();
    }

    draw(){
        this.hitbox = {
            x:this.posicion.x - this.image.width/4,
            y:this.posicion.y - this.image.height/4,
            width:this.image.width/2,
            height:this.image.height/2
        }

        this.ctx.save();

        this.ctx.translate(this.posicion.x, this.posicion.y);
        this.ctx.scale(this.direccion,1);
        this.ctx.translate(-this.posicion.x, -this.posicion.y);
        this.image.draw(this.ctx,this.posicion);

        this.ctx.restore();
        //this.drawHitbox();
    }
//metodo que genera numeros aleatorios,ya sea enteros o decimales
    randomNumero(min,max,value){
        if(value){
           return Math.floor(Math.random() * (max - min + 1)) + min;
        }
        return Math.random() * (max - min) + min;
    }
//retornara un boleano, verdadero si el objeto esta fuera del canvas , falso si no lo esta
    isOutCanvas(){
       if(this.posicion.x - this.image.width/2 >= this.canvas.width ||
        this.posicion.x + this.image.width/2 <= 0 ||
        this.posicion.y - this.image.height/2 >= this.canvas.height||
        this.posicion.y + this.image.height/2 <=0
       ){
        return true;
       }
       return false;
    }

//
   collision(object){
        if(this.hitbox.x < object.hitbox.x + object.hitbox.width &&
            this.hitbox.x + this.hitbox.width > object.hitbox.x &&
            this.hitbox.y < object.hitbox.y + object.hitbox.height &&
            this.hitbox.y + this.hitbox.height > object.hitbox.y
        ){
            return true;
        }
        return false;
   }
//para verificar si el enemigo es mas grande
   isBigger(object){
    if(this.hitbox.width*2 + this.hitbox.height*2 >
        object.hitbox.width*2 + object.hitbox.height*2
    ){
        return true;
    }return false;
   }
}