// --- Level Database (Professional 500 Levels Setup) ---
const levels = [
    {
        id: 1,
        question: "Sabse bada fruit kaunsa hai?",
        elements: `
            <button class="game-object" onclick="wrongAnswer('Bhai, size dekh actual me!')" style="font-size: 50px;">🍒 Cherry</button>
            <button class="game-object" onclick="wrongAnswer('Aankhein dhokha kha rahi hain!')" style="font-size: 40px;">🍎 Apple</button>
            <button class="game-object" onclick="correctAnswer()" style="font-size: 15px;">🍉 Watermelon</button>
        `,
        trick: "Watermelon is naturally the biggest, even if the text size is small."
    },
    {
        id: 2,
        question: "Billi ko bhookh lagi hai, khana khilao!",
        elements: `
            <div id="cat" style="font-size:60px; margin-right: 50px;">🐈</div>
            <div id="food" style="font-size:40px; cursor:pointer;" onclick="correctAnswer()">🐟</div>
            <p style="margin-top:20px; font-weight:bold;">Word: <span id="target-word" onclick="wrongAnswer('Word ko nahi, asli billi ko khilao!')">Billi</span></p>
        `,
        trick: "Food ko 'Billi' word par nahi, cat emoji par tap karna/le jana hai."
    },
    {
        id: 3,
        question: "Kettle ko chalu karo!",
        elements: `
            <div style="text-align:center;">
                <div onclick="wrongAnswer('Bhai bina wire ke kaise chalega?')" style="font-size: 60px;">🫖</div>
                <div style="margin-top: 20px;">
                    <button class="game-object" onclick="wrongAnswer('Remote se TV chalta hai kettle nahi!')">📱 Remote</button>
                    <button class="game-object" onclick="correctAnswer()">🔌 Plug In</button>
                    <button class="game-object" onclick="wrongAnswer('Wire kaatni thodi hai!')">✂️ Scissors</button>
                </div>
            </div>
        `,
        trick: "Just tap the Plug In button to connect the wire."
    },
    {
        id: 4,
        question: "Sabse dark color choose karo.",
        elements: `
            <button class="game-object" style="background:#333; color:white;" onclick="wrongAnswer('Ye dark hai, par sabse dark nahi!')">Dark Grey</button>
            <button class="game-object" style="background:#555; color:white;" onclick="wrongAnswer('Try again!')">Grey</button>
            <button class="game-object" onclick="correctAnswer()">Click the Question Text</button>
        `,
        trick: "The text of the question is pure black, which is the darkest color on the screen."
    },
    {
        id: 5,
        question: "Is equation ko theek karo: 5 + 5 + 5 = 550",
        elements: `
            <div style="font-size:30px; font-weight:bold; margin-bottom:20px;">5 + 5 + 5 = 550</div>
            <button class="game-object" onclick="wrongAnswer('Maths kachi hai kya?')">Change to 5 * 110</button>
            <button class="game-object" onclick="correctAnswer()">Draw line on + to make it 4</button>
        `,
        trick: "Making the first + a 4 makes the equation 545 + 5 = 550."
    },
    {
        id: 6,
        question: "Kitne holes hain is T-shirt mein?",
        elements: `
            <div style="font-size:60px;">👕</div>
            <div style="display:flex; gap:10px; justify-content:center; margin-top:20px;">
                <button class="game-object" onclick="wrongAnswer('Sleeves aur neck bhool gaye?')">2</button>
                <button class="game-object" onclick="wrongAnswer('Peeche ka hole count nahi kiya?')">6</button>
                <button class="game-object" onclick="correctAnswer()">8</button>
            </div>
        `,
        trick: "Neck(1) + Bottom(1) + Sleeves(2) + Front hole(2) + Back hole visible(2) = 8."
    },
    {
        id: 7,
        question: "Ullu (Owl) ko jagao!",
        elements: `
            <div style="font-size:60px;" id="owl">🦉 (Zzz...)</div>
            <button class="game-object" onclick="wrongAnswer('Shor machane se nahi jagega!')">🔊 Make Noise</button>
            <button class="game-object" onclick="wrongAnswer('Hila mat bhai, chot lag jayegi!')">Shake Phone</button>
            <button class="game-object" onclick="correctAnswer()">Drag Sun out of screen</button>
        `,
        trick: "Owls wake up at night. Remove the sun to make it dark."
    },
    {
        id: 8,
        question: "Kaunsa weight zyada bhaari hai?",
        elements: `
            <div style="display:flex; justify-content:center; gap:20px;">
                <button class="game-object" style="padding:40px;" onclick="wrongAnswer('Dono 100kg hain bhai!')">100kg Cotton ☁️</button>
                <button class="game-object" style="padding:20px;" onclick="wrongAnswer('Dono 100kg hain bhai!')">100kg Iron 🪨</button>
            </div>
            <button class="game-object" onclick="correctAnswer()" style="margin-top:20px;">Both are Equal</button>
        `,
        trick: "100kg is 100kg, regardless of the material."
    },
    {
        id: 9,
        question: "Find the odd one out.",
        elements: `
            <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; font-size:40px;">
                <span onclick="wrongAnswer('Ye toh normal apple hai')">🍎</span>
                <span onclick="wrongAnswer('Ye toh normal apple hai')">🍎</span>
                <span onclick="wrongAnswer('Ye toh normal apple hai')">🍎</span>
                <span onclick="correctAnswer()">🍅</span>
                <span onclick="wrongAnswer('Ye toh normal apple hai')">🍎</span>
            </div>
        `,
        trick: "One of them is a tomato emoji, not an apple."
    },
    {
        id: 10,
        question: "Game ko exit karo.",
        elements: `
            <button class="game-object" onclick="wrongAnswer('Ye fake button hai!')">EXIT</button>
            <button class="game-object" onclick="wrongAnswer('Ye bhi fake hai!')">QUIT</button>
            <p style="margin-top:20px; font-size:12px;">Settings icon me dekho 😉</p>
            <button class="game-object" style="border:none; background:transparent; font-size:10px; color:#ccc;" onclick="correctAnswer()">Hidden Exit</button>
        `,
        trick: "Find the hidden text or UI element that doesn't look like a normal button."
    }
];

// --- 🤖 AUTO-GENERATOR LOOP FOR 500 LEVELS ---
for (let i = 11; i <= 500; i++) {
    let type = i % 3; // 3 Alag patterns ko repeat karne ke liye
    
    if (type === 0) {
        // Pattern 1: Emoji Tricks (Odd One Out)
        levels.push({
            id: i,
            question: "Alag wale ko dhundo!",
            elements: `
                <div style="font-size:40px; display:flex; justify-content:center; gap:15px; flex-wrap:wrap;">
                    <span style="cursor:pointer;" onclick="wrongAnswer('Aankhein khol ke dekh bhai!')">🍏</span>
                    <span style="cursor:pointer;" onclick="wrongAnswer('Ye toh same hai!')">🍏</span>
                    <span style="cursor:pointer;" onclick="correctAnswer()">🍐</span>
                    <span style="cursor:pointer;" onclick="wrongAnswer('Aankhein khol ke dekh bhai!')">🍏</span>
                </div>`,
            trick: "Ek emoji dhyaan se dekho, wo thoda alag hai (Green Apple vs Pear)."
        });
    } else if (type === 1) {
        // Pattern 2: Random Math Trick
        let ranNum = Math.floor(Math.random() * 50) + 10; // 10 se 60 ke beech random number
        levels.push({
            id: i,
            question: `Agar 1=5, 2=10, toh ${ranNum} = ?`,
            elements: `
                <div style="display:flex; flex-direction:column; gap:10px; width:100%;">
                    <button class="game-object" onclick="wrongAnswer('Calculation theek hai, par logic galat!')">${ranNum * 5}</button>
                    <button class="game-object" onclick="correctAnswer()">5</button>
                    <button class="game-object" onclick="wrongAnswer('Thoda dimag laga!')">${ranNum + 5}</button>
                </div>`,
            trick: "Pehli line padho! Agar 1=5 hai, toh kisi bhi cheez ke answer mein 5=1 hi hoga. Answer '5' wale button me chhupa hai."
        });
    } else {
        // Pattern 3: Reflex / Instruction Trick
        levels.push({
            id: i,
            question: "LAL (Red) button mat dabana!",
            elements: `
                <div style="display:flex; flex-direction:column; gap:10px; width:100%;">
                    <button class="game-object" style="background:#ff4d4d; color:white; font-weight:bold;" onclick="wrongAnswer('Mana kiya tha na Red dabane ko!')">RED BUTTON</button>
                    <button class="game-object" style="background:#4da6ff; color:white; font-weight:bold;" onclick="correctAnswer()">BLUE BUTTON</button>
                </div>`,
            trick: "Sawal dhyan se padho, jab Red mana kiya hai toh Blue dabao."
        });
    }
}

// --- Game State Variables ---
let currentLevelIndex = 0;
let playerName = "";

// --- Load Progress on Startup ---
window.onload = () => {
    let savedLevel = localStorage.getItem('brainTestProgress');
    if(savedLevel) {
        currentLevelIndex = parseInt(savedLevel);
    }
};

// --- Core Game Functions ---

function startGame() {
    const nameInput = document.getElementById('player-name').value;
    
    if (nameInput.trim() === "") {
        alert("Bhai, pehle apna naam toh daal!");
        return;
    }

    playerName = nameInput;
    
    // UI Change: Hide Login, Show Game
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');

    loadLevel();
}

function loadLevel() {
    // Check if game is completed
    if (currentLevelIndex >= levels.length) {
        document.getElementById('question-text').innerText = `Badhai ho ${playerName}! Tune 500 levels poore kar liye! 🎉`;
        document.getElementById('interactive-area').innerHTML = "";
        return;
    }

    const levelData = levels[currentLevelIndex];
    
    // Update UI
    document.getElementById('level-display').innerText = `LEVEL ${levelData.id}`;
    document.getElementById('question-text').innerText = levelData.question;
    
    // Render interactive elements
    document.getElementById('interactive-area').innerHTML = levelData.elements;
}

function correctAnswer() {
    // Green background flash effect
    document.body.style.background = "#4CAF50";
    
    setTimeout(() => {
        // Reset background back to original CSS gradient
        document.body.style.background = "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)"; 
        alert("Sahi Jawab! 🔥 Dimaag toh hai tere paas.");
        
        currentLevelIndex++;
        
        // Save Progress
        localStorage.setItem('brainTestProgress', currentLevelIndex);
        
        loadLevel();
    }, 300);
}

function wrongAnswer(customMessage) {
    // Red background flash effect
    document.body.style.background = "#f44336";
    
    // Default message agar custom roast na bheja ho
    const msg = customMessage ? customMessage : "Bhai, dimaag bech ke kha gaye kya? Wapas try kar!";
    
    setTimeout(() => {
        // Reset background
        document.body.style.background = "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)";
        alert("❌ " + msg);
    }, 150);
}

// --- Smart Hint Button Logic ---
document.querySelector('.hint-btn').addEventListener('click', () => {
    // Current level ka trick fetch karega JSON se
    const currentTrick = levels[currentLevelIndex].trick;
    
    if(currentTrick) {
        alert("Hint 💡: " + currentTrick);
    } else {
        alert("Hint 💡: Jo dikh raha hai us par vishwas mat kar, alag soch!");
    }
});
