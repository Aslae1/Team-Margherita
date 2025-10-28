
 
        const messages = [
            {
                welcome: "Hello, Super Star! 🌈✨ You're amazing just the way you are!",
                title: "Your Kindness Mission:",
                task: "Draw or write about ONE thing that makes you happy and share it with someone!",
                emoji: "😊"
            },
            {
                welcome: "Hey there, Kindness Explorer! 🚀🌟 Ready for a fun challenge?",
                title: "Today's Special Task:",
                task: "Give someone a genuine compliment - watch their face light up!",
                emoji: "😄"
            },
            {
                welcome: "Hi Sunshine! ☀️ The world needs your brightness today!",
                title: "Let's Spread Joy:",
                task: "Do something nice for someone without them knowing it was you!",
                emoji: "🤫"
            }
        ];

        // Jokes database
        const jokes = [
            "What do you call a bear with no teeth? A gummy bear! 🐻",
            "Why did the scarecrow win an award? Because he was outstanding in his field! 🌾",
            "How do you make a tissue dance? Put a little boogie in it! 💃",
            "What's orange and sounds like a parrot? A carrot! 🥕",
            "Why don't eggs tell jokes? They might crack up! 🥚"
        ];

        // DOM Elements
        const mainPopup = document.getElementById('popup');
        const drawingPopup = document.getElementById('drawingPopup');
        const jokePopup = document.getElementById('jokePopup');
        const jokeText = document.getElementById('jokeText');
        const welcomeMessage = document.getElementById('welcomeMessage');
        const taskTitle = document.getElementById('taskTitle');
        const taskDescription = document.getElementById('taskDescription');
        const countdownElement = document.getElementById('countdown');
        
        const drawBtn = document.getElementById('drawBtn');
        const jokeBtn = document.getElementById('jokeBtn');
        const skipBtn = document.getElementById('skipBtn');
        const removeBtn = document.getElementById('removeBtn');
        const clearBtn = document.getElementById('clearBtn');
        const doneBtn = document.getElementById('doneBtn');
        const newJokeBtn = document.getElementById('newJokeBtn');
        const closeJokeBtn = document.getElementById('closeJokeBtn');

        // Canvas Drawing Logic
        const canvas = document.getElementById('drawingCanvas');
        const ctx = canvas.getContext('2d');
        let isDrawing = false;

        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);

        function startDrawing(e) {
            isDrawing = true;
            draw(e);
        }

        function draw(e) {
            if (!isDrawing) return;
            
            ctx.lineWidth = 5;
            ctx.lineCap = 'round';
            ctx.strokeStyle = '#ff6b9d';
            
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, y);
        }

        function stopDrawing() {
            isDrawing = false;
            ctx.beginPath();
        }

        // Pop-up timing variables
        let popupTimer;
        let hideTimer;
        const SHOW_DURATION = 5000; // 5 seconds
        const HIDE_DURATION = 120000; // 2 minutes
        let disabledForSession = false;

        // Show the pop-up with animation
        function showPopup() {
            if (disabledForSession) return;
            
            // Clear any existing timers
            clearTimeout(popupTimer);
            clearTimeout(hideTimer);
            
            // Change to a random message
            changeMessage();
            
            // Show the pop-up
            mainPopup.classList.remove('hidden');
            
            // Start countdown to hide
            startHideCountdown();
            
            // Set timer to hide after SHOW_DURATION
            popupTimer = setTimeout(() => {
                hidePopup();
            }, SHOW_DURATION);
        }

        // Hide the pop-up with animation
        function hidePopup() {
            mainPopup.classList.add('hidden');
            
            // Set timer to show again after HIDE_DURATION
            hideTimer = setTimeout(() => {
                showPopup();
            }, HIDE_DURATION);
        }

        // Countdown timer for hiding
        function startHideCountdown() {
            let secondsLeft = SHOW_DURATION / 1000;
            countdownElement.textContent = `Disappearing in ${secondsLeft} seconds...`;
            
            const countdownInterval = setInterval(() => {
                secondsLeft--;
                countdownElement.textContent = `Disappearing in ${secondsLeft} seconds...`;
                
                if (secondsLeft <= 0) {
                    clearInterval(countdownInterval);
                }
            }, 1000);
        }

        // Change to a random message
        function changeMessage() {
            const randomIndex = Math.floor(Math.random() * messages.length);
            const message = messages[randomIndex];
            
            welcomeMessage.innerHTML = `<em>"${message.welcome}"</em>`;
            taskTitle.textContent = message.title;
            taskDescription.textContent = message.task + " " + message.emoji;
        }

        // Initialize
        function init() {
            // Check if pop-up was disabled
            if (sessionStorage.getItem('kindnessPopupDisabled') === 'true') {
                disabledForSession = true;
                return;
            }
            
            // Show first pop-up after 1 second (let page load)
            setTimeout(() => {
                showPopup();
            }, 1000);
        }

        // Button Event Listeners
        drawBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            clearTimeout(popupTimer);
            mainPopup.classList.add('hidden');
            drawingPopup.classList.remove('hidden');
        });

        jokeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            clearTimeout(popupTimer);
            mainPopup.classList.add('hidden');
            jokePopup.classList.remove('hidden');
        });

        skipBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hidePopup();
        });

        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            disabledForSession = true;
            sessionStorage.setItem('kindnessPopupDisabled', 'true');
            mainPopup.classList.add('hidden');
            clearTimeout(popupTimer);
            clearTimeout(hideTimer);
        });

        clearBtn.addEventListener('click', () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        });

        doneBtn.addEventListener('click', () => {
            drawingPopup.classList.add('hidden');
            showPopup();
        });

        newJokeBtn.addEventListener('click', () => {
            const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
            jokeText.textContent = randomJoke;
        });

        closeJokeBtn.addEventListener('click', () => {
            jokePopup.classList.add('hidden');
            showPopup();
        });

        // Start everything
        init();
    