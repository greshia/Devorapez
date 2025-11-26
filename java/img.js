export class Img {
    constructor(spritesheet, paddlePosition, paddleWidht, paddleHeight, scale) {
        this.spritesheet = spritesheet;
        this.paddlePosition = paddlePosition;
        this.paddleWidht = paddleWidht;
        this.paddleHeight = paddleHeight;
        this.scale = scale;
        this.width = this.paddleWidht * this.scale;
        this.height = this.paddleHeight * this.scale;
    }
    //recibe el contexto de nuestra imagen
    draw(ctx, position) {
        this.width = this.paddleWidht * this.scale;
        this.height = this.paddleHeight * this.scale;
        ctx.drawImage(
            this.spritesheet,
            this.paddlePosition.x,
            this.paddlePosition.y,
            this.paddleWidht,
            this.paddleHeight,
            position.x - this.width / 2,
            position.y - this.height / 2,
            this.width,
            this.height
        )
    }
}