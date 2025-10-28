    
        let goalAmount = 0;
        let savedAmount = 0;
        let goalItem = '';
        let lastMilestone = -1;

        const goalPrices = {
            'LEGO Set': 2000,
            'Video Game': 1500,
            'Bicycle': 5000,
            'Remote Car': 1200,
            'Art Supplies': 800,
            'Books Set': 1000,
            'Sports Equipment': 1800
        };

        function updateGoal() {
            const selectedItem = document.getElementById('goalItem').value;
            const customAmount = document.getElementById('customAmount');
            
            if (selectedItem === 'Custom') {
                customAmount.style.display = 'block';
                goalAmount = parseFloat(document.getElementById('customGoal').value) || 0;
                goalItem = 'Custom Goal';
            } else if (selectedItem && goalPrices[selectedItem]) {
                customAmount.style.display = 'none';
                goalAmount = goalPrices[selectedItem];
                goalItem = selectedItem;
            }
            
            if (goalAmount > 0) {
                document.getElementById('journeyMap').style.display = 'block';
                document.getElementById('stats').style.display = 'grid';
                document.getElementById('addMoney').style.display = 'block';
                
                document.getElementById('goalAmount').textContent = goalAmount;
                updateProgress();
            }
        }

        function addMoney() {
            const moneyInput = document.getElementById('moneyToAdd');
            const amountToAdd = parseFloat(moneyInput.value) || 0;
            
            if (amountToAdd > 0) {
                savedAmount += amountToAdd;
                if (savedAmount > goalAmount) {
                    savedAmount = goalAmount;
                }
                
                moneyInput.value = '';
                updateProgress();
                checkMilestones();
            }
        }

        function updateProgress() {
            const progressPercent = Math.min((savedAmount / goalAmount) * 100, 100);
            const remainingAmount = Math.max(goalAmount - savedAmount, 0);
            
            // Update stats
            document.getElementById('savedAmount').textContent = savedAmount;
            document.getElementById('remainingAmount').textContent = remainingAmount;
            document.getElementById('progressPercent').textContent = Math.round(progressPercent);
            document.getElementById('currentAmount').textContent = savedAmount;
            
            // Update progress bar
            const progressFill = document.getElementById('progressFill');
            progressFill.style.width = progressPercent + '%';
            
            // Update car emoji based on progress
            const car = document.getElementById('progressCar');
            if (progressPercent >= 100) {
                car.textContent = '🏆';
            } else if (progressPercent >= 75) {
                car.textContent = '🚀';
            } else if (progressPercent >= 50) {
                car.textContent = '🚗';
            } else if (progressPercent >= 25) {
                car.textContent = '🛴';
            } else {
                car.textContent = '🚶';
            }
        }

        function checkMilestones() {
            const progressPercent = (savedAmount / goalAmount) * 100;
            const milestones = document.querySelectorAll('.milestone');
            let achievedCount = 0;
            
            milestones.forEach((milestone, index) => {
                const milestonePercent = parseFloat(milestone.dataset.percent);
                
                if (progressPercent >= milestonePercent) {
                    milestone.classList.add('achieved');
                    achievedCount++;
                    
                    // Show celebration for new milestone
                    if (index > lastMilestone) {
                        showCelebration(milestonePercent);
                        lastMilestone = index;
                    }
                }
            });
            
            document.getElementById('milestonesAchieved').textContent = achievedCount;
        }

        function showCelebration(percent) {
            const celebration = document.getElementById('celebration');
            const celebrationText = document.getElementById('celebrationText');
            const celebrationMessage = document.getElementById('celebrationMessage');
            
            if (percent === 100) {
                celebrationText.textContent = '🎊 GOAL ACHIEVED! 🎊';
                celebrationMessage.textContent = `Congratulations! You saved ₹${goalAmount} for your ${goalItem}! You're amazing! 🌟`;
            } else if (percent === 75) {
                celebrationText.textContent = '🔥 Almost There! 🔥';
                celebrationMessage.textContent = `You're so close! Only ₹${goalAmount - savedAmount} more to go! Keep it up! 💪`;
            } else if (percent === 50) {
                celebrationText.textContent = '🎉 Halfway Hero! 🎉';
                celebrationMessage.textContent = `Wow! You're halfway to your goal! You've saved ₹${savedAmount}! 🌟`;
            } else if (percent === 25) {
                celebrationText.textContent = '⭐ Great Start! ⭐';
                celebrationMessage.textContent = `Amazing! You've completed 25% of your saving goal! Keep going! 🚀`;
            }
            
            celebration.style.display = 'flex';
            
            // Add confetti effect
            createConfetti();
        }

        function closeCelebration() {
            document.getElementById('celebration').style.display = 'none';
        }

        function createConfetti() {
            const confettiEmojis = ['🎉', '🎊', '⭐', '🌟', '✨', '🎈', '🎁'];
            
            for (let i = 0; i < 20; i++) {
                const confetti = document.createElement('div');
                confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-50px';
                confetti.style.fontSize = '2em';
                confetti.style.zIndex = '1001';
                confetti.style.pointerEvents = 'none';
                confetti.style.animation = `fall ${2 + Math.random() * 3}s linear forwards`;
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    document.body.removeChild(confetti);
                }, 5000);
            }
        }
        
        // Add CSS for falling animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fall {
                0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
                100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    