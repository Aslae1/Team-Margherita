
 
        const gameState = {
            money: 0,
            kopilaFlowers: 0,
            currentScenario: 0,
            spent: 0,
            scenarios: [
                {
                    title: "Monthly Pocket Money",
                    description: "Your mom gives you Rs. 2,000 for your monthly pocket money. What will you do?",
                    options: [
                        { 
                            text: "Spend it all on snacks and games", 
                            cost: 2000, 
                            correct: false,
                            feedback: "This might be fun now, but you won't have money for important things later."
                        },
                        { 
                            text: "Save half and spend half", 
                            cost: 1000, 
                            correct: true,
                            feedback: "Great balance! Saving some money shows responsibility."
                        },
                        { 
                            text: "Save it all for something special", 
                            cost: 0, 
                            correct: true,
                            feedback: "Excellent self-control! Saving teaches valuable money skills."
                        }
                    ]
                },
                {
                    title: "School Supplies",
                    description: "You need new notebooks and pens for school. How will you get them?",
                    options: [
                        { 
                            text: "Buy expensive branded supplies (Rs. 800)", 
                            cost: 800, 
                            correct: false,
                            feedback: "Branded items are nice, but basic supplies work just as well."
                        },
                        { 
                            text: "Buy only what you need (Rs. 400)", 
                            cost: 400, 
                            correct: true,
                            feedback: "Smart choice! Only buying what you need saves money."
                        },
                        { 
                            text: "Reuse last year's supplies (Rs. 100)", 
                            cost: 100, 
                            correct: true,
                            feedback: "Eco-friendly and budget-wise! Reusing is a great habit."
                        }
                    ]
                },
                {
                    title: "Friend's Birthday",
                    description: "Your best friend is having a birthday party. What gift will you buy?",
                    options: [
                        { 
                            text: "Expensive headphones (Rs. 1,500)", 
                            cost: 1500, 
                            correct: false,
                            feedback: "Too expensive! Friends value thoughtful gifts, not expensive ones."
                        },
                        { 
                            text: "A meaningful book (Rs. 500)", 
                            cost: 500, 
                            correct: true,
                            feedback: "Perfect! A thoughtful gift shows you care without overspending."
                        },
                        { 
                            text: "Handmade gift from the heart (Rs. 200)", 
                            cost: 200, 
                            correct: true,
                            feedback: "Wonderful! Personal gifts often mean more than store-bought ones."
                        }
                    ]
                },
                {
                    title: "Dashain Money from Relatives",
                    description: "During Dashain, your relatives give you Rs. 5,000. How will you use it?",
                    options: [
                        { 
                            text: "Spend it all on games and clothes", 
                            cost: 5000, 
                            correct: false,
                            feedback: "This might be fun now, but you'll have nothing left for later."
                        },
                        { 
                            text: "Save half and enjoy half", 
                            cost: 2500, 
                            correct: true,
                            feedback: "Smart balance! Enjoying while saving shows maturity."
                        },
                        { 
                            text: "Save most of it and give some to charity", 
                            cost: 1000, 
                            correct: true,
                            feedback: "Fantastic! Sharing during Dashain brings good karma."
                        }
                    ]
                },
                {
                    title: "Movie with Friends",
                    description: "Your friends want to see the new blockbuster movie. What will you do?",
                    options: [
                        { 
                            text: "Go to premium seats with snacks (Rs. 800)", 
                            cost: 800, 
                            correct: false,
                            feedback: "Premium seats are nice, but regular seats are just as fun."
                        },
                        { 
                            text: "Go to regular show with small snack (Rs. 400)", 
                            cost: 400, 
                            correct: true,
                            feedback: "Good choice! Enjoying without overspending."
                        },
                        { 
                            text: "Wait for streaming and have movie night at home (Rs. 100)", 
                            cost: 100, 
                            correct: true,
                            feedback: "Smart! Saving money while still having fun with friends."
                        }
                    ]
                },
                {
                    title: "Unexpected Opportunity",
                    description: "A limited edition game you've wanted is on sale for Rs. 1,200. What do you do?",
                    options: [
                        { 
                            text: "Buy it immediately", 
                            cost: 1200, 
                            correct: false,
                            feedback: "Impulse buys can hurt your budget. Think before spending."
                        },
                        { 
                            text: "Check your savings first", 
                            cost: 0, 
                            correct: true,
                            feedback: "Smart! Always check if you can afford something before buying."
                        },
                        { 
                            text: "Wait for regular price or better deal", 
                            cost: 0, 
                            correct: true,
                            feedback: "Patience pays off! Good things come to those who wait."
                        }
                    ]
                }
            ]
        };
        
        // DOM elements
        const introContainer = document.querySelector('.intro-container');
        const gamePlay = document.getElementById('game-play');
        const resultsScreen = document.getElementById('results-screen');
        const startBtn = document.getElementById('start-btn');
        const scenarioContainer = document.getElementById('scenario-container');
        const optionsContainer = document.getElementById('options-container');
        const moneyRemaining = document.getElementById('money-remaining');
        const kopilaCount = document.getElementById('kopila-count');
        const progressFill = document.getElementById('progress-fill');
        const gardenContainer = document.getElementById('garden-container');
        const kopilaPlant = document.getElementById('kopila-plant');
        const finalGarden = document.getElementById('final-garden');
        
        // Initialize game
        function initGame() {
            introContainer.style.display = 'none';
            gamePlay.style.display = 'block';
            gameState.money = 2000; // Start with monthly pocket money
            loadScenario();
        }
        
        // Load current scenario
        function loadScenario() {
            const scenario = gameState.scenarios[gameState.currentScenario];
            
            // Special case for Dashain money scenario
            if (gameState.currentScenario === 3) {
                gameState.money = 5000; // Reset money for Dashain gift
            }
            
            // Update progress bar
            const progress = ((gameState.currentScenario + 1) / gameState.scenarios.length) * 100;
            progressFill.style.width = `${progress}%`;
            
            // Update scenario container
            scenarioContainer.innerHTML = `
                <h3 class="scenario-title"><i class="fas fa-question-circle"></i> ${scenario.title}</h3>
                <p class="scenario-description">${scenario.description}</p>
            `;
            
            // Clear previous options
            optionsContainer.innerHTML = '';
            
            // Add new options
            scenario.options.forEach(option => {
                const canAfford = option.cost <= gameState.money;
                
                const optionBtn = document.createElement('button');
                optionBtn.className = 'option-btn';
                optionBtn.disabled = !canAfford;
                optionBtn.innerHTML = `
                    <div class="option-content">
                        <span class="option-text">${option.text}</span>
                        ${option.cost > 0 ? 
                            `<div class="option-cost">
                                <span>💰</span>
                                <span>Rs. ${option.cost}</span>
                            </div>` : 
                            ''
                        }
                    </div>
                `;
                
                optionBtn.addEventListener('click', () => makeChoice(option));
                optionsContainer.appendChild(optionBtn);
            });
            
            // Update money display
            moneyRemaining.textContent = `Rs. ${gameState.money}`;
            kopilaCount.textContent = gameState.kopilaFlowers;
            
            // Update plant based on flowers
            updateGarden();
        }
        
        // Handle player choice
        function makeChoice(option) {
            // Deduct money if applicable
            if (option.cost > 0) {
                gameState.money -= option.cost;
                gameState.spent += option.cost;
            }
            
            // Provide feedback
            const feedback = document.createElement('div');
            feedback.className = 'mother-speech';
            feedback.innerHTML = `<i class="fas fa-comment"></i> ${option.feedback}`;
            scenarioContainer.appendChild(feedback);
            
            // Add Kopila flowers for good choices
            if (option.correct) {
                gameState.kopilaFlowers++;
                
                // Create flower animation
                const flower = document.createElement('div');
                flower.className = 'flower';
                flower.innerHTML = '🌸';
                flower.style.left = `${30 + Math.random() * 40}%`;
                flower.style.bottom = `${20 + Math.random() * 30}%`;
                gardenContainer.appendChild(flower);
                
                // Update plant growth
                setTimeout(updateGarden, 1000);
            }
            
            // Update UI
            kopilaCount.textContent = gameState.kopilaFlowers;
            moneyRemaining.textContent = `Rs. ${gameState.money}`;
            
            // Disable all options after selection
            const optionButtons = document.querySelectorAll('.option-btn');
            optionButtons.forEach(btn => btn.disabled = true);
            
            // Move to next scenario or end game
            setTimeout(() => {
                gameState.currentScenario++;
                
                if (gameState.currentScenario < gameState.scenarios.length) {
                    loadScenario();
                } else {
                    endGame();
                }
            }, 3000);
        }
        
        // Update the garden visualization
        function updateGarden() {
            // Update plant size based on flowers
            let plantSize = 1 + (gameState.kopilaFlowers * 0.3);
            if (plantSize > 3) plantSize = 3;
            
            kopilaPlant.style.fontSize = `${plantSize}rem`;
            
            // Change plant emoji as it grows
            if (gameState.kopilaFlowers >= 3) {
                kopilaPlant.innerHTML = '🌿';
            }
            if (gameState.kopilaFlowers >= 5) {
                kopilaPlant.innerHTML = '🌳';
            }
        }
        
        // End the game and show results
        function endGame() {
            gamePlay.style.display = 'none';
            resultsScreen.style.display = 'block';
            
            // Update results
            document.getElementById('total-spent').textContent = `Rs. ${gameState.spent}`;
            document.getElementById('money-left').textContent = `Rs. ${gameState.money}`;
            document.getElementById('final-kopila').textContent = gameState.kopilaFlowers;
            
            // Create final message
            let message;
            if (gameState.kopilaFlowers >= 4) {
                message = "You've shown excellent money management skills! Your Kopila garden is thriving because of your wise choices.";
            } else {
                message = "You're learning about money management! With more practice, you'll make even better decisions next time.";
            }
            document.getElementById('final-message').textContent = message;
            
            // Create final garden
            finalGarden.innerHTML = '';
            const plant = document.createElement('div');
            plant.className = 'kopila-plant';
            plant.style.fontSize = `${1 + (gameState.kopilaFlowers * 0.3)}rem`;
            plant.innerHTML = gameState.kopilaFlowers >= 5 ? '🌳' : 
                             gameState.kopilaFlowers >= 3 ? '🌿' : '🌱';
            finalGarden.appendChild(plant);
            
            // Add flowers
            for (let i = 0; i < gameState.kopilaFlowers; i++) {
                const flower = document.createElement('div');
                flower.className = 'flower';
                flower.innerHTML = '🌸';
                flower.style.left = `${10 + Math.random() * 80}%`;
                flower.style.bottom = `${20 + Math.random() * 60}%`;
                flower.style.animationDelay = `${i * 0.2}s`;
                finalGarden.appendChild(flower);
            }
            
            // Add soil
            const soil = document.createElement('div');
            soil.className = 'soil';
            finalGarden.appendChild(soil);
        }
        
        // Reset the game
        function resetGame() {
            // Reset game state
            gameState.money = 0;
            gameState.kopilaFlowers = 0;
            gameState.currentScenario = 0;
            gameState.spent = 0;
            
            // Reset UI
            resultsScreen.style.display = 'none';
            introContainer.style.display = 'block';
            
            // Clear garden
            const flowers = document.querySelectorAll('.flower');
            flowers.forEach(flower => flower.remove());
            
            // Reset plant
            kopilaPlant.style.fontSize = '1rem';
            kopilaPlant.innerHTML = '🌱';
        }
        
        // Event listeners
        startBtn.addEventListener('click', initGame);
