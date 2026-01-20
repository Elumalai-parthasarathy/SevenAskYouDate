# 💝 Dinner Date Website

A cute and interactive website to ask someone out for dinner! The "Yes" button grows bigger each time they click "No" until it fills the entire screen, making it impossible to say no! 😄

## ✨ Features

- Beautiful gradient background with smooth animations
- Interactive buttons with fun effects
- "No" button makes "Yes" button grow bigger with each click
- After 5 clicks, "Yes" button fills the entire screen
- Confetti celebration when they say yes! 🎉
- Email collection form to get their response
- Email is logged to console and saved to localStorage
- Fully responsive design

## 🚀 How to Deploy to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and log in
2. Click the "+" icon in the top right and select "New repository"
3. Name your repository: `yourusername.github.io` (replace `yourusername` with your actual GitHub username)
   - Example: If your username is `john`, name it `john.github.io`
4. Make sure it's set to **Public**
5. Click "Create repository"

### Step 2: Initialize Git and Push Your Files

Open your terminal/command prompt in the project folder (`c:\Users\elumalai.p2\tate`) and run these commands:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit the files
git commit -m "Initial commit - dinner date website"

# Add your GitHub repository as remote (replace with your actual repository URL)
git remote add origin https://github.com/yourusername/yourusername.github.io.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "main" branch
5. Click "Save"
6. Wait a few minutes for GitHub to deploy your site
7. Your website will be live at: `https://yourusername.github.io/`

## 📧 Getting Email Responses

Currently, the email is:
- Logged to the browser console (open DevTools with F12 to see it)
- Saved to localStorage in the browser

### Option 1: Check Browser Console
When someone submits their email, you can check the browser console (F12 > Console tab) to see the email address.

### Option 2: Use a Backend Service
To automatically receive emails, you can integrate with services like:
- **Formspree**: Free form backend (https://formspree.io)
- **EmailJS**: Send emails from JavaScript (https://www.emailjs.com)
- **Google Forms**: Simple Google Forms integration
- **Netlify Forms**: If hosting on Netlify

### Example: Using Formspree

1. Sign up at [Formspree](https://formspree.io)
2. Create a new form and get your form endpoint
3. Update the JavaScript in `script.js`:

```javascript
// Replace the email form submission with this:
emailForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = emailInput.value;
    
    // Send to Formspree
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email })
    }).then(() => {
        displayEmail.textContent = email;
        responseContainer.classList.add('hidden');
        finalMessage.classList.remove('hidden');
    });
});
```

## 🎨 Customization

### Change the Question
Edit `index.html` line 13:
```html
<h1 class="question">Your custom question here 🍽️</h1>
```

### Change Colors
Edit `style.css` to customize the gradient backgrounds:
```css
/* Main background */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Yes button */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```

### Adjust "No" Button Clicks
Edit `script.js` line 31 to change how many times they need to click "No":
```javascript
if (clickCount >= 5) {  // Change 5 to any number
```

## 📱 Testing Locally

Simply open `index.html` in your web browser to test the website locally before deploying.

## 💡 Tips

- Test the website yourself before sharing it!
- Make sure to personalize the question to make it more special
- Share the GitHub Pages URL (not the file path) once deployed
- The email will be captured when they submit the form

## 🎉 Good Luck!

Hope they say yes! 💕

---

Created with love using HTML, CSS, and JavaScript
