const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];
let rockets = [];

class Rocket{
    constructor(){
        this.x = Math.random()*canvas.width;
        this.y = canvas.height;
        this.targetY = 100 + Math.random()*250;
        this.speed = 8;
        this.color = `hsl(${Math.random()*360},100%,60%)`;
        this.trail = [];
    }

    update(){

        this.y -= this.speed;
        this.trail.push({x:this.x,y:this.y});

if(this.trail.length > 12){
    this.trail.shift();
}

        // Rocket Trail
        for(let t of this.trail){

    ctx.beginPath();

    ctx.arc(t.x,t.y,2,0,Math.PI*2);

    ctx.fillStyle="rgba(255,255,255,0.4)";

    ctx.fill();

}
ctx.beginPath();
ctx.arc(this.x, this.y + 12, 2, 0, Math.PI * 2);
ctx.fillStyle = "rgba(255,255,255,0.5)";
ctx.fill();

        ctx.beginPath();
        ctx.arc(this.x,this.y,3,0,Math.PI*2);
        ctx.fillStyle=this.color;
        ctx.fill();

        if(this.y <= this.targetY){

            explode(this.x,this.y,this.color);

            return false;

        }

        return true;
    }
}

class Particle{

    constructor(x,y,color){

        this.x=x;
        this.y=y;
        const colors = [
"#ff1744",
"#ff9100",
"#ffea00",
"#00e676",
"#00b0ff",
"#d500f9",
"#ffffff"
];

this.color = colors[Math.floor(Math.random() * colors.length)];

this.life = 100;

this.angle = Math.random() * Math.PI * 2;

this.speed = Math.random() * 6 + 2;

this.vx = Math.cos(this.angle) * this.speed;

this.vy = Math.sin(this.angle) * this.speed;
    }

   update(){

if(this.xSpeed !== undefined){

    this.x += this.xSpeed * 0.3;

    this.y += this.ySpeed * 0.3;

}else{

this.x += this.vx;

this.y += this.vy;

this.vy += 0.05;

this.vx *= 0.99;

this.vy *= 0.99;

}

    this.speed *= 0.97;
    this.life--;

    // Fade effect
    ctx.globalAlpha = this.life / 100;

    // Glow effect
    ctx.shadowBlur = 20;
    ctx.shadowColor = this.color;

    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.random() * 3 + 1, 0, Math.PI * 2);

    ctx.fillStyle = this.color;
    ctx.fill();

    // Reset effects
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    return this.life > 0;

}

}

function explode(x,y,color){

    ctx.beginPath();
ctx.arc(x, y, 10, 0, Math.PI * 2);
ctx.fillStyle = "white";
ctx.fill();

    for(let i=0;i<300;i++){

        particles.push(new Particle(x,y,color));

    }

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    rockets=rockets.filter(r=>r.update());

    particles=particles.filter(p=>p.update());

    requestAnimationFrame(animate);

}

// 🚀 Launch Rocket every 800ms

animate();

// 🚀 Auto Fireworks
setInterval(() => {

    for(let i = 0; i < 3; i++){

        rockets.push(new Rocket());

    }

}, 1000);
