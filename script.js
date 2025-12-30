// Card flip functionality
const invitationCard = document.getElementById('invitationCard');

invitationCard.addEventListener('click', function() {
    this.classList.toggle('opened');
});

// Fireworks animation
const fireworksContainer = document.getElementById('fireworks');
const colors = ['#ff0044', '#00ff88', '#ffdd00', '#00ddff', '#ff66ff', '#66ff00'];

function createFirework() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.5);
    
    const particleCount = 30 + Math.random() * 20;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(x, y, color);
    }
}

function createParticle(x, y, color) {
    const particle = document.createElement('div');
    particle.className = 'firework';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.backgroundColor = color;
    
    const angle = (Math.PI * 2 * Math.random());
    const velocity = 50 + Math.random() * 100;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    fireworksContainer.appendChild(particle);
    
    let posX = x;
    let posY = y;
    let velocityX = vx;
    let velocityY = vy;
    const gravity = 1;
    let life = 100;
    
    function animate() {
        life--;
        if (life <= 0) {
            particle.remove();
            return;
        }
        
        velocityY += gravity;
        posX += velocityX * 0.1;
        posY += velocityY * 0.1;
        
        particle.style.left = posX + 'px';
        particle.style.top = posY + 'px';
        particle.style.opacity = life / 100;
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Launch fireworks periodically
function launchFireworks() {
    createFirework();
    const delay = 800 + Math.random() * 1200;
    setTimeout(launchFireworks, delay);
}

// Start fireworks after page loads
window.addEventListener('load', function() {
    setTimeout(launchFireworks, 1000);
});

// Add extra fireworks on card open
invitationCard.addEventListener('click', function() {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => createFirework(), i * 200);
    }
});
