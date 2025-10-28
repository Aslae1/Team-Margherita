
        let gameState = {
            balance: 10000,
            totalInvested: 0,
            totalReturns: 0,
            level: 'Beginner',
            selectedInvestment: null,
            portfolio: [],
            quizCorrect: 0,
            currentQuizIndex: 0
        };

        const investmentOptions = {
            'fixed-deposit': { name: 'Fixed Deposit', rate: 0.08, risk: 'low' },
            'savings-account': { name: 'High Interest Savings', rate: 0.05, risk: 'low' },
            'bonds': { name: 'Government Bonds', rate: 0.06, risk: 'low' },
            'food-delivery': { name: 'Food Delivery App', rate: 0.35, risk: 'high', volatility: 0.3 },
            'eco-tourism': { name: 'Eco-Tourism Company', rate: 0.20, risk: 'medium', volatility: 0.15 },
            'solar-energy': { name: 'Solar Energy Startup', rate: 0.20, risk: 'medium', volatility: 0.2 }
        };

        const quizQuestions = [
            {
                question: "What is the safest type of investment?",
                options: ["Cryptocurrency", "Bank Fixed Deposit", "Stock Market", "Startup Investment"],
                correct: 1
            },
            {
                question: "What does 'diversification' mean in investing?",
                options: ["Putting all money in one place", "Spreading investments across different types", "Only investing in banks", "Avoiding all risks"],
                correct: 1
            },
            {
                question: "Which investment typically has higher returns but also higher risk?",
                options: ["Bank savings", "Government bonds", "Startups", "Fixed deposits"],
                correct: 2
            },
            {
                question: "What is compound interest?",
                options: ["Simple interest", "Interest on interest", "No interest", "Negative interest"],
                correct: 1
            }
        ];

        function selectInvestment(type, option) {
            gameState.selectedInvestment = option;
            const investment = investmentOptions[option];
            document.getElementById('selectedInvestment').innerHTML = 
                `Selected: <strong>${investment.name}</strong> - Expected return: ${(investment.rate * 100).toFixed(1)}% per year`;
        }

        function makeInvestment() {
            const amount = parseInt(document.getElementById('investAmount').value);
            const period = parseInt(document.getElementById('investmentPeriod').value);
            
            if (!gameState.selectedInvestment) {
                alert('Please select an investment option first! 🎯');
                return;
            }
            
            if (!amount || amount < 100) {
                alert('Please enter at least NPR 100 to invest! 💰');
                return;
            }
            
            if (amount > gameState.balance) {
                alert('You don\'t have enough money! Check your balance. 😅');
                return;
            }

            const investment = investmentOptions[gameState.selectedInvestment];
            let returnRate = investment.rate;
            
            // Add randomness for startup investments
            if (investment.volatility) {
                const randomFactor = (Math.random() - 0.5) * investment.volatility * 2;
                returnRate += randomFactor;
                returnRate = Math.max(returnRate, -0.5); // Prevent more than 50% loss
            }

            const totalReturn = amount * Math.pow(1 + returnRate, period);
            const profit = totalReturn - amount;

            gameState.balance -= amount;
            gameState.totalInvested += amount;
            gameState.totalReturns += profit;

            gameState.portfolio.push({
                name: investment.name,
                amount: amount,
                period: period,
                expectedReturn: totalReturn,
                profit: profit,
                date: new Date().toLocaleDateString()
            });

            updateDisplay();
            updatePortfolio();
            checkAchievements();

            // Reset selection
            gameState.selectedInvestment = null;
            document.getElementById('selectedInvestment').innerHTML = 'Great investment! Select another option to continue.';
            document.getElementById('investAmount').value = '';

            // Simulate maturity after a few seconds for demo
            setTimeout(() => {
                gameState.balance += totalReturn;
                updateDisplay();
                showAchievement(`💰 Investment Matured! You earned NPR ${profit.toFixed(0)} profit!`);
            }, 3000);
        }

        function answerQuiz(selectedIndex) {
            const currentQuestion = quizQuestions[gameState.currentQuizIndex];
            const options = document.querySelectorAll('.quiz-option');
            
            options.forEach((option, index) => {
                if (index === currentQuestion.correct) {
                    option.classList.add('correct');
                } else if (index === selectedIndex && index !== currentQuestion.correct) {
                    option.classList.add('incorrect');
                }
            });

            if (selectedIndex === currentQuestion.correct) {
                gameState.balance += 500;
                gameState.quizCorrect++;
                showAchievement('🎉 Correct! You earned NPR 500 bonus!');
            } else {
                showAchievement('📚 Wrong answer! Keep learning about investments!');
            }

            setTimeout(() => {
                nextQuiz();
            }, 2000);

            updateDisplay();
        }

        function nextQuiz() {
            gameState.currentQuizIndex = (gameState.currentQuizIndex + 1) % quizQuestions.length;
            const question = quizQuestions[gameState.currentQuizIndex];
            
            document.getElementById('quizQuestion').textContent = question.question;
            const options = document.querySelectorAll('.quiz-option');
            options.forEach((option, index) => {
                option.textContent = question.options[index];
                option.classList.remove('correct', 'incorrect');
            });
        }

        function updateDisplay() {
            document.getElementById('balance').textContent = `NPR ${gameState.balance.toLocaleString()}`;
            document.getElementById('totalInvested').textContent = `NPR ${gameState.totalInvested.toLocaleString()}`;
            document.getElementById('totalReturns').textContent = `NPR ${gameState.totalReturns.toFixed(0).toLocaleString()}`;
            
            // Update level based on total invested
            if (gameState.totalInvested >= 50000) {
                gameState.level = 'Expert Investor 🏆';
            } else if (gameState.totalInvested >= 20000) {
                gameState.level = 'Advanced 📈';
            } else if (gameState.totalInvested >= 5000) {
                gameState.level = 'Intermediate 📊';
            }
            
            document.getElementById('level').textContent = gameState.level;
        }

        function updatePortfolio() {
            const portfolioList = document.getElementById('portfolioList');
            
            if (gameState.portfolio.length === 0) {
                portfolioList.innerHTML = '<p style="text-align: center; color: #666;">No investments yet. Start investing to see your portfolio!</p>';
                return;
            }

            portfolioList.innerHTML = gameState.portfolio.map(investment => `
                <div class="investment-item">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <strong>${investment.name}</strong><br>
                            <small>Invested: NPR ${investment.amount.toLocaleString()} • Period: ${investment.period} years</small>
                        </div>
                        <div style="text-align: right;">
                            <div style="color: ${investment.profit > 0 ? '#4ECDC4' : '#FF6B6B'}; font-weight: bold;">
                                ${investment.profit > 0 ? '+' : ''}NPR ${investment.profit.toFixed(0).toLocaleString()}
                            </div>
                            <small>${investment.date}</small>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function checkAchievements() {
            if (gameState.totalInvested >= 5000 && gameState.totalInvested < 5500) {
                showAchievement('🎯 First Major Investment! You invested NPR 5,000+');
            }
            if (gameState.portfolio.length === 1) {
                showAchievement('🌟 First Investment! Welcome to the world of investing!');
            }
            if (gameState.portfolio.length === 5) {
                showAchievement('💼 Portfolio Builder! You have 5 different investments!');
            }
        }

        function showAchievement(text) {
            document.getElementById('achievementText').textContent = text;
            document.getElementById('achievementPopup').style.display = 'block';
        }

        function closeAchievement() {
            document.getElementById('achievementPopup').style.display = 'none';
        }

        // Initialize the game
        updateDisplay();
        nextQuiz();

        // Update news ticker periodically
        const newsItems = [
            "📰 Nepal Stock Exchange hits new high!",
            "🏦 New bank opens in Pokhara with great rates",
            "🚀 Tech startup receives NPR 50 lakh funding",
            "💡 Renewable energy sector growing 15% this year",
            "🌾 Agriculture investment opportunities available",
            "🏔️ Tourism industry recovering, good investment potential",
            "💻 Digital payment companies expanding in Nepal",
            "🌱 Green bonds launched by Nepal Government"
        ];

        setInterval(() => {
            const randomNews = newsItems[Math.floor(Math.random() * newsItems.length)];
            document.getElementById('newsTicker').textContent = newsItems.join(' • ');
        }, 10000);
    