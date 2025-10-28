
 
        // Game state
        const gameState = {
            currentSection: "intro",
            selectedCharacter: null,
            currentStory: 0,
            kopilaFlowers: 0,
            moralValues: []
        };

        // Stories data
        const stories = [
            {
                title: "The New Student",
                content: "A new student named Aisha joined your class today. She seems shy and sits alone during lunch. You notice she's struggling to make friends and looks lonely.",
                options: [
                    {
                        icon: "👋",
                        text: "Introduce yourself and invite her to join your group",
                        moral: "Kindness",
                        feedback: "You showed kindness by making Aisha feel welcome!"
                    },
                    {
                        icon: "👀",
                        text: "Watch from a distance but don't approach her",
                        moral: "Indifference",
                        feedback: "Sometimes we miss chances to help by waiting too long"
                    },
                    {
                        icon: "🎮",
                        text: "Ignore her and keep playing with your friends",
                        moral: "Selfishness",
                        feedback: "Ignoring others can make them feel invisible"
                    }
                ],
                moral: "Reaching out to someone who's new or alone can make a big difference in their life."
            },
            {
                title: "The Lost Kitten",
                content: "On your way home, you find a scared kitten hiding under a bush. It looks lost and hungry. You know your parents don't allow pets at home.",
                options: [
                    {
                        icon: "🏠",
                        text: "Take it home temporarily and ask neighbors if they lost a kitten",
                        moral: "Responsibility",
                        feedback: "You showed responsibility by helping the kitten safely!"
                    },
                    {
                        icon: "🍞",
                        text: "Give it some food but leave it where you found it",
                        moral: "Partial Kindness",
                        feedback: "You helped a little, but the kitten still needs proper care"
                    },
                    {
                        icon: "🏃",
                        text: "Leave it alone and continue walking home",
                        moral: "Avoidance",
                        feedback: "Helping others sometimes requires going out of our way"
                    }
                ],
                moral: "Helping those in need, even when it's inconvenient, shows true compassion."
            },
            {
                title: "The Broken Vase",
                content: "While playing ball indoors, you accidentally break your mom's favorite vase. She won't be home for an hour. Your little sister is nearby but didn't see what happened.",
                options: [
                    {
                        icon: "🗣️",
                        text: "Tell the truth as soon as your mom comes home",
                        moral: "Honesty",
                        feedback: "Honesty builds trust even when it's hard!"
                    },
                    {
                        icon: "👧",
                        text: "Blame your little sister for the accident",
                        moral: "Dishonesty",
                        feedback: "Blaming others hurts them and damages relationships"
                    },
                    {
                        icon: "🗑️",
                        text: "Hide the pieces and pretend nothing happened",
                        moral: "Deception",
                        feedback: "Hiding mistakes prevents us from learning from them"
                    }
                ],
                moral: "Being honest about mistakes builds trust and shows courage."
            },
            {
                title: "The Bully",
                content: "You see an older kid teasing your friend about their glasses. Your friend looks upset but is too shy to stand up for themselves. The bully hasn't noticed you yet.",
                options: [
                    {
                        icon: "✋",
                        text: "Stand next to your friend and tell the bully to stop",
                        moral: "Courage",
                        feedback: "Standing up for others takes courage - well done!"
                    },
                    {
                        icon: "👩‍🏫",
                        text: "Go find a teacher to handle the situation",
                        moral: "Responsibility",
                        feedback: "Getting help from adults is a smart solution"
                    },
                    {
                        icon: "🚶",
                        text: "Walk away quietly to avoid trouble",
                        moral: "Fear",
                        feedback: "Walking away leaves others feeling unsupported"
                    }
                ],
                moral: "Standing up against unfairness, whether for ourselves or others, is true bravery."
            }
        ];

        // DOM elements
        const sections = {
            intro: document.getElementById('intro-section'),
            character: document.getElementById('character-section'),
            story: document.getElementById('story-section'),
            results: document.getElementById('results-section')
        };

        const buttons = {
            start: document.getElementById('start-btn'),
            backToIntro: document.getElementById('back-to-intro'),
            backToCharacters: document.getElementById('back-to-characters'),
            nextStory: document.getElementById('next-story'),
            restart: document.getElementById('restart-btn')
        };

        const storyElements = {
            title: document.getElementById('story-title'),
            content: document.getElementById('story-content'),
            moralChallenge: document.getElementById('moral-challenge'),
            options: document.getElementById('options-container'),
            plant: document.getElementById('kopila-plant'),
            moralSummary: document.getElementById('moral-summary'),
            finalGarden: document.getElementById('final-garden')
        };

        // Initialize game
        function initGame() {
            // Set up event listeners
            buttons.start.addEventListener('click', () => showSection('character'));
            buttons.backToIntro.addEventListener('click', () => showSection('intro'));
            buttons.backToCharacters.addEventListener('click', () => showSection('character'));
            buttons.nextStory.addEventListener('click', nextStory);
            buttons.restart.addEventListener('click', restartGame);
            
            // Character selection
            document.querySelectorAll('.character-card').forEach(card => {
                card.addEventListener('click', () => {
                    gameState.selectedCharacter = card.dataset.character;
                    startStory();
                });
            });
        }

        // Show specific section
        function showSection(sectionName) {
            // Hide all sections
            Object.values(sections).forEach(section => {
                section.classList.remove('active');
            });
            
            // Show requested section
            sections[sectionName].classList.add('active');
            gameState.currentSection = sectionName;
            
            // Reset story if going back to characters
            if (sectionName === 'character') {
                gameState.currentStory = 0;
                gameState.kopilaFlowers = 0;
                gameState.moralValues = [];
            }
        }

        // Start the story
        function startStory() {
            gameState.currentStory = 0;
            showSection('story');
            loadStory();
        }

        // Load current story
        function loadStory() {
            const story = stories[gameState.currentStory];
            
            // Update story elements
            storyElements.title.textContent = story.title;
            storyElements.content.innerHTML = `<p>${story.content}</p>`;
            storyElements.moralChallenge.textContent = `How will you respond? Remember: ${story.moral}`;
            
            // Clear previous options
            storyElements.options.innerHTML = '';
            
            // Add new options
            story.options.forEach((option, index) => {
                const optionBtn = document.createElement('button');
                optionBtn.className = 'option-btn';
                optionBtn.innerHTML = `
                    <div class="option-icon">${option.icon}</div>
                    <div class="option-text">${option.text}</div>
                `;
                
                optionBtn.addEventListener('click', () => makeChoice(option));
                storyElements.options.appendChild(optionBtn);
            });
            
            // Update garden
            updateGarden();
            
            // Disable next button until choice is made
            buttons.nextStory.disabled = true;
        }

        // Handle player choice
        function makeChoice(option) {
            // Show feedback
            const feedback = document.createElement('div');
            feedback.className = 'moral-box';
            feedback.innerHTML = `
                <h3 class="moral-title"><i class="fas fa-comment"></i> ${option.moral !== "Kindness" && option.moral !== "Courage" && option.moral !== "Honesty" && option.moral !== "Responsibility" ? 'Learning Opportunity' : 'Great Choice!'}</h3>
                <p class="moral-text">${option.feedback}</p>
            `;
            storyElements.content.appendChild(feedback);
            
            // Add moral value if positive
            if (option.moral === "Kindness" || option.moral === "Courage" || 
                option.moral === "Honesty" || option.moral === "Responsibility") {
                gameState.kopilaFlowers++;
                gameState.moralValues.push(option.moral);
                
                // Create flower animation
                const flower = document.createElement('div');
                flower.className = 'flower';
                flower.innerHTML = '🌸';
                flower.style.left = `${30 + Math.random() * 40}%`;
                flower.style.bottom = `${30 + Math.random() * 30}%`;
                document.querySelector('.garden-container').appendChild(flower);
            }
            
            // Disable all options after selection
            document.querySelectorAll('.option-btn').forEach(btn => {
                btn.disabled = true;
            });
            
            // Enable next button
            buttons.nextStory.disabled = false;
            
            // Update garden
            updateGarden();
        }

        // Update the garden visualization
        function updateGarden() {
            // Update plant based on flowers
            if (gameState.kopilaFlowers >= 3) {
                storyElements.plant.innerHTML = '🌿';
                storyElements.plant.style.fontSize = '4rem';
            }
            if (gameState.kopilaFlowers >= 6) {
                storyElements.plant.innerHTML = '🌳';
                storyElements.plant.style.fontSize = '5rem';
            }
        }

        // Move to next story
        function nextStory() {
            gameState.currentStory++;
            
            if (gameState.currentStory < stories.length) {
                loadStory();
            } else {
                showResults();
            }
        }

        // Show results
        function showResults() {
            showSection('results');
            
            // Create moral values summary
            const uniqueValues = [...new Set(gameState.moralValues)];
            let summaryText;
            
            if (uniqueValues.length > 0) {
                summaryText = `You showed ${uniqueValues.join(', ')}! These values help make the world a better place.`;
            } else {
                summaryText = "You're learning about important values. Remember to practice kindness, honesty, and courage in your daily life!";
            }
            
            storyElements.moralSummary.textContent = summaryText;
            
            // Create final garden
            storyElements.finalGarden.innerHTML = '';
            const plant = document.createElement('div');
            plant.className = 'kopila-plant';
            plant.style.fontSize = gameState.kopilaFlowers >= 6 ? '5rem' : gameState.kopilaFlowers >= 3 ? '4rem' : '3rem';
            plant.innerHTML = gameState.kopilaFlowers >= 6 ? '🌳' : 
                             gameState.kopilaFlowers >= 3 ? '🌿' : '🌱';
            storyElements.finalGarden.appendChild(plant);
            
            // Add flowers
            for (let i = 0; i < gameState.kopilaFlowers; i++) {
                const flower = document.createElement('div');
                flower.className = 'flower';
                flower.innerHTML = '🌸';
                flower.style.left = `${10 + Math.random() * 80}%`;
                flower.style.bottom = `${20 + Math.random() * 60}%`;
                flower.style.animationDelay = `${i * 0.2}s`;
                storyElements.finalGarden.appendChild(flower);
            }
            
            // Add soil
            const soil = document.createElement('div');
            soil.className = 'soil';
            storyElements.finalGarden.appendChild(soil);
        }

        // Restart the game
        function restartGame() {
            gameState.selectedCharacter = null;
            gameState.currentStory = 0;
            gameState.kopilaFlowers = 0;
            gameState.moralValues = [];
            showSection('character');
        }

        // Initialize the game when page loads
        window.addEventListener('DOMContentLoaded', initGame);
    