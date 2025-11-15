# 3D Space-Themed Vocabulary Presentation

An interactive, web-based presentation for English vocabulary learning with a stunning 3D space theme and an engaging "Who is the Spy?" game.

## Features

### 🚀 Interactive Presentation
- **19 Slides** covering vocabulary, riddles, quiz, and game
- **3D Space Background** with animated stars and nebula effects using Three.js
- **Smooth Transitions** and animations for an immersive experience
- **Keyboard Navigation** (Arrow keys, Space, Escape)

### 📚 Vocabulary Content
- **10 Words** from Unit 5 Set A:
  - Arbitrary, Catalyst, Facilitate, Incorrigible, Militant
  - Paramount, Rebut, Reprimand, Servitude, Slapdash
- Each word includes:
  - Definition
  - Synonyms and Antonyms
  - Real-world examples
  - Beautiful animations

### 🎮 "Who is the Spy?" Game
- **14 Players** - 13 know the secret word, 1 is the spy
- **4-Minute Timer** for questioning phase
- **Interactive Voting System** with live vote tracking
- **Dramatic Reveal** with mission status
- **Reset & Replay** functionality

### 🎨 Design Features
- Cosmic gradient text effects
- Floating animations
- Responsive design for all devices
- Eerie atmosphere for spy game sections
- Orbitron and Space Grotesk fonts

## How to Use

### Running Locally

1. **Open the presentation:**
   - Simply open `index.html` in a modern web browser
   - No server required for basic functionality

2. **Or use a local server (recommended):**
   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```
   Then navigate to `http://localhost:8000`

### Navigation

- **Next Slide:** Click "Next →" button, press Right Arrow, or press Space
- **Previous Slide:** Click "← Back" button or press Left Arrow
- **Jump to Slide:** Click word buttons on the menu (Slide 3)
- **Restart:** Press Escape or click "Restart Presentation" on final slide

### Playing "Who is the Spy?"

1. Navigate to Slide 15 (or click through the presentation)
2. Each player clicks their player box to reveal their role
3. Click "Start Game" to begin the 4-minute questioning phase
4. Players ask each other yes/no questions about the word
5. The spy must bluff convincingly!
6. After questioning, vote for who you think is the spy
7. Click "Reveal Spy" to see if you caught the imposter!

## Quiz Section

Test your knowledge with interactive multiple-choice questions:
- Click an answer to check if it's correct
- Correct answers turn green
- Incorrect answers turn red and reveal the correct answer

## Technical Details

### Technologies Used
- **HTML5** - Structure
- **CSS3** - Styling with animations and gradients
- **JavaScript (ES6+)** - Interactivity and game logic
- **Three.js** - 3D space background with particle system

### Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

### Files
- `index.html` - Main presentation structure
- `styles.css` - All styling and animations
- `script.js` - Interactive functionality and game logic
- `README.md` - This file

## Customization

### Change Vocabulary Words
Edit the `vocabWords` array in `script.js`:
```javascript
const vocabWords = [
    'Arbitrary', 'Catalyst', 'Facilitate', // ... add your words
];
```

### Adjust Timer Duration
Modify the `timeRemaining` variable in `script.js`:
```javascript
let timeRemaining = 240; // Change to desired seconds
```

### Modify Colors
Edit the CSS variables and gradients in `styles.css`:
```css
background: linear-gradient(45deg, #00d4ff, #7b2ff7, #f107a3);
```

### Add More Slides
1. Add a new `<section class="slide" id="slide-X">` in `index.html`
2. Update `totalSlides` in `script.js`
3. Add navigation buttons as needed

## Tips for Presenting

1. **Full Screen:** Press F11 for full-screen mode
2. **Practice:** Run through the presentation once before the session
3. **Spy Game:** Explain rules clearly before starting
4. **Engagement:** Use the quiz to check understanding
5. **Pacing:** Spend 2-3 minutes per vocabulary word

## Credits

- **Fonts:** Google Fonts (Orbitron, Space Grotesk)
- **3D Graphics:** Three.js library
- **Design:** Custom space-themed UI

## License

This presentation is created for educational purposes. Feel free to modify and use for your English teaching sessions!

---

**Enjoy your cosmic vocabulary journey! 🌟🚀**
