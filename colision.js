const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const window_width = window.innerWidth;
const window_height = window.innerHeight;

canvas.width = window_width;
canvas.height = window_height;

let stars = [];
let destroyedCount = 0;

// ----------- Clase STAR (estrella) -----------
class Star {
    constructor(x, y, radius, color, speed) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.baseSpeed = speed; // velocidad de caída base
        this.speed = speed;

        // Parámetros de rotación
        this.angle = Math.random() * Math.PI * 2; // ángulo inicial aleatorio
        this.rotationSpeed = (Math.random() * 0.03 + 0.01) * (Math.random() < 0.5 ? 1 : -1); 
        // velocidad y dirección de giro aleatoria
    }

    // Dibuja una estrella rotando
    draw(context) {
        const spikes = 5;
        const outerRadius = this.radius;
        const innerRadius = this.radius / 2;
        const step = Math.PI / spikes;

        context.save(); // guardar estado
        context.translate(this.x, this.y); // mover origen al centro
        context.rotate(this.angle); // rotar estrella
        context.beginPath();
        context.moveTo(0, -outerRadius);

        for (let i = 0; i < spikes; i++) {
            context.lineTo(Math.cos(step * 2 * i) * outerRadius, Math.sin(step * 2 * i) * outerRadius);
            context.lineTo(Math.cos(step * (2 * i + 1)) * innerRadius, Math.sin(step * (2 * i + 1)) * innerRadius);
        }

        context.closePath();
        context.fillStyle = this.color;
        context.fill();
        context.strokeStyle = "#fff";
        context.lineWidth = 2;
        context.stroke();
        context.restore(); // restaurar estado
    }

    update() {
        // Variación natural de velocidad
        this.speed = this.baseSpeed + Math.random() * 0.3;
        this.y += this.speed;

        // Rotación continua
        this.angle += this.rotationSpeed;

        // Si sale del canvas, reaparece arriba con nueva configuración
        if (this.y - this.radius > canvas.height) {
            this.y = -this.radius;
            this.x = Math.random() * canvas.width;
            this.baseSpeed = Math.random() * 2 + 1.5; // nueva velocidad media
            this.rotationSpeed = (Math.random() * 0.03 + 0.01) * (Math.random() < 0.5 ? 1 : -1);
        }

        this.draw(ctx);
    }

    // Detecta si el clic ocurre dentro del área aproximada de la estrella
    isClicked(mouseX, mouseY) {
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < this.radius;
    }
}

// ----------- Genera estrellas aleatorias -----------
function generateStars(n) {
    for (let i = 0; i < n; i++) {
        let radius = Math.random() * 20 + 15;
        let x = Math.random() * (canvas.width - radius * 2) + radius;
        let y = Math.random() * -canvas.height;
        let color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        let speed = Math.random() * 2 + 1.5;
        stars.push(new Star(x, y, radius, color, speed));
    }
}

// ----------- Detecta clic para eliminar estrella -----------
canvas.addEventListener("click", function(event) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    for (let i = 0; i < stars.length; i++) {
        if (stars[i].isClicked(mouseX, mouseY)) {
            destroyedCount++;

            // Reemplaza la estrella con una nueva que cae desde arriba
            let radius = Math.random() * 20 + 15;
            let x = Math.random() * (canvas.width - radius * 2) + radius;
            let y = -radius;
            let color = `hsl(${Math.random() * 360}, 100%, 50%)`;
            let speed = Math.random() * 2 + 1.5;
            stars[i] = new Star(x, y, radius, color, speed);
        }
    }
});

// ----------- Animación -----------
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar y actualizar estrellas
    for (let star of stars) {
        star.update();
    }

    // Mostrar contador
    ctx.font = "24px Arial";
    ctx.fillStyle = "#fff";
    ctx.textAlign = "right";
    ctx.fillText(`Destruidas: ${destroyedCount}`, canvas.width - 20, 30);

    requestAnimationFrame(animate);
}

// ----------- Iniciar simulación -----------
generateStars(20);
animate();