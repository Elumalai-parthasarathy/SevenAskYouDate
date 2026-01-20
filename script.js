let clickCount = 0;
let scaleFactor = 1;

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const confirmationContainer = document.getElementById('confirmationContainer');
const continueBtn = document.getElementById('continueBtn');
const responseContainer = document.getElementById('responseContainer');
const finalMessage = document.getElementById('finalMessage');
const emailForm = document.getElementById('emailForm');
const nameInput = document.getElementById('nameInput');
const mobileInput = document.getElementById('mobileInput');
const dateInput = document.getElementById('dateInput');
const timeInput = document.getElementById('timeInput');
const placeInput = document.getElementById('placeInput');
const displayName = document.getElementById('displayName');
const displayMobile = document.getElementById('displayMobile');
const displayDate = document.getElementById('displayDate');
const displayTime = document.getElementById('displayTime');
const displayPlace = document.getElementById('displayPlace');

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
    
    // Show confirmation container
    confirmationContainer.classList.remove('hidden');
    
    // Add confetti effect (simple CSS animation)
    createConfetti();
});

// Handle Continue button click
continueBtn.addEventListener('click', function() {
    // Hide confirmation container
    confirmationContainer.classList.add('hidden');
    
    // Show response container with form
    responseContainer.classList.remove('hidden');
});

// Handle email form submission
emailForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = nameInput.value;
    const mobile = mobileInput.value;
    const date = dateInput.value;
    const time = timeInput.value;
    const place = placeInput.value;
    
    // Validate mobile number (10 digits)
    if (!/^[0-9]{10}$/.test(mobile)) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    // Format date nicely
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Format time nicely
    const timeObj = new Date('2000-01-01 ' + time);
    const formattedTime = timeObj.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
    
    // Display all the information
    displayName.textContent = name;
    displayMobile.textContent = mobile;
    displayDate.textContent = formattedDate;
    displayTime.textContent = formattedTime;
    displayPlace.textContent = place;
    
    // Log to console
    console.log('Date Details Received:');
    console.log('Name:', name);
    console.log('Mobile:', mobile);
    console.log('Date:', formattedDate);
    console.log('Time:', formattedTime);
    console.log('Place:', place);
    
    // Store in localStorage for demo purposes
    localStorage.setItem('dateDetails', JSON.stringify({
        name: name,
        mobile: mobile,
        date: formattedDate,
        time: formattedTime,
        place: place
    }));
    
    // Send to Formspree
    fetch('https://formspree.io/f/mpqqlegr', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            mobile: mobile,
            date: formattedDate,
            time: formattedTime,
            place: place,
            message: `New dinner date request!\n\nName: ${name}\nMobile: ${mobile}\nPreferred Date: ${formattedDate}\nPreferred Time: ${formattedTime}\nPreferred Place: ${place}`
        })
    }).then(response => {
        if (response.ok) {
            console.log('Successfully sent to Formspree!');
        } else {
            console.log('Formspree submission failed, but data is saved locally');
        }
    }).catch(error => {
        console.log('Error sending to Formspree:', error);
        console.log('Data is saved locally in localStorage');
    });
    
    // Hide response container
    responseContainer.classList.add('hidden');
    
    // Show final message
    finalMessage.classList.remove('hidden');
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
