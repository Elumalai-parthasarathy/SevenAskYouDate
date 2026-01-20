let clickCount = 0;
let scaleFactor = 1;

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const responseContainer = document.getElementById('responseContainer');
const finalMessage = document.getElementById('finalMessage');
const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');
const displayEmail = document.getElementById('displayEmail');

// Handle No button clicks
noBtn.addEventListener('click', function() {
    clickCount++;
    
    // Increase scale factor with each click
    scaleFactor += 0.3;
    
    // Apply the new scale to Yes button
    yesBtn.style.transform = `scale(${scaleFactor})`;
    yesBtn.style.transition = 'all 0.4s ease-out';
    
    // Add a little shake animation to the No button
    noBtn.style.animation = 'shake 0.3s';
    setTimeout(() => {
        noBtn.style.animation = '';
    }, 300);
    
    // After a certain number of clicks, make Yes button fill screen
    if (clickCount >= 5) {
        // Make Yes button cover the whole screen
        yesBtn.style.position = 'fixed';
        yesBtn.style.top = '0';
        yesBtn.style.left = '0';
        yesBtn.style.width = '100vw';
        yesBtn.style.height = '100vh';
        yesBtn.style.borderRadius = '0';
        yesBtn.style.zIndex = '9999';
        yesBtn.style.fontSize = '48px';
        yesBtn.style.transform = 'scale(1)';
        
        // Hide No button
        noBtn.style.display = 'none';
    }
});

// Add shake animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Handle Yes button click
yesBtn.addEventListener('click', function() {
    // Hide question container
    questionContainer.style.display = 'none';
    
    // Show response container with email form
    responseContainer.classList.remove('hidden');
    
    // Add confetti effect (simple CSS animation)
    createConfetti();
});

// Handle email form submission
emailForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value;
    
    // Display the email
    displayEmail.textContent = email;
    
    // Log to console (you can also send this to a backend/database)
    console.log('Email received:', email);
    
    // Store in localStorage for demo purposes
    localStorage.setItem('dateEmail', email);
    
    // Hide response container
    responseContainer.classList.add('hidden');
    
    // Show final message
    finalMessage.classList.remove('hidden');
    
    // Optional: You could send this to a backend API here
    // Example:
    // fetch('your-api-endpoint', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ email: email })
    // });
});

// Simple confetti effect
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f093fb'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.opacity = '0.8';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '99999';
            confetti.style.animation = `fall ${2 + Math.random() * 2}s linear forwards`;
            
            document.body.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

// Add fall animation for confetti
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);
