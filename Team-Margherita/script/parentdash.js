
        const childrenData = {
            aarav: {
                name: "Ram",
                age: 12,
                journalEntries: 24,
                goalsCompleted: "3/5",
                totalSavings: "NPR 5,240",
                investmentGrowth: "+12%",
                wishboxItems: 7,
                moodData: {
                    average: "Happy",
                    bestDay: "Monday (Very Happy)",
                    worstDay: "Wednesday (Neutral)",
                    correlation: "Positive with Savings Activity",
                    weeklyMood: [
                        { day: "Mon", date: "12", mood: "very-happy", emoji: "😃" },
                        { day: "Tue", date: "13", mood: "happy", emoji: "😊" },
                        { day: "Wed", date: "14", mood: "neutral", emoji: "😐" },
                        { day: "Thu", date: "15", mood: "happy", emoji: "😊" },
                        { day: "Fri", date: "16", mood: "very-happy", emoji: "😃" },
                        { day: "Sat", date: "17", mood: "happy", emoji: "😊" },
                        { day: "Sun", date: "18", mood: "sad", emoji: "😔" }
                    ],
                    trendData: [80, 75, 50, 70, 90, 75, 40] // Mood scores (0-100)
                }
            },
            priya: {
                name: "Priya Sharma",
                age: 10,
                journalEntries: 18,
                goalsCompleted: "2/4",
                totalSavings: "NPR 3,150",
                investmentGrowth: "+8%",
                wishboxItems: 5,
                moodData: {
                    average: "Neutral",
                    bestDay: "Friday (Happy)",
                    worstDay: "Tuesday (Sad)",
                    correlation: "Positive with Creative Activities",
                    weeklyMood: [
                        { day: "Mon", date: "12", mood: "neutral", emoji: "😐" },
                        { day: "Tue", date: "13", mood: "sad", emoji: "😔" },
                        { day: "Wed", date: "14", mood: "neutral", emoji: "😐" },
                        { day: "Thu", date: "15", mood: "happy", emoji: "😊" },
                        { day: "Fri", date: "16", mood: "happy", emoji: "😊" },
                        { day: "Sat", date: "17", mood: "very-happy", emoji: "😃" },
                        { day: "Sun", date: "18", mood: "neutral", emoji: "😐" }
                    ],
                    trendData: [50, 30, 55, 70, 75, 90, 60]
                }
            },
            rohit: {
                name: "Rohit Thapa",
                age: 14,
                journalEntries: 31,
                goalsCompleted: "4/6",
                totalSavings: "NPR 7,890",
                investmentGrowth: "+18%",
                wishboxItems: 9,
                moodData: {
                    average: "Very Happy",
                    bestDay: "Sunday (Very Happy)",
                    worstDay: "Thursday (Neutral)",
                    correlation: "Positive with Investment Growth",
                    weeklyMood: [
                        { day: "Mon", date: "12", mood: "happy", emoji: "😊" },
                        { day: "Tue", date: "13", mood: "very-happy", emoji: "😃" },
                        { day: "Wed", date: "14", mood: "happy", emoji: "😊" },
                        { day: "Thu", date: "15", mood: "neutral", emoji: "😐" },
                        { day: "Fri", date: "16", mood: "very-happy", emoji: "😃" },
                        { day: "Sat", date: "17", mood: "very-happy", emoji: "😃" },
                        { day: "Sun", date: "18", mood: "very-happy", emoji: "😃" }
                    ],
                    trendData: [75, 90, 80, 50, 95, 90, 85]
                }
            }
        };

        function switchChild() {
            const selectedChild = document.getElementById('childSelect').value;
            const data = childrenData[selectedChild];
            
            // Update stats
            document.getElementById('journalEntries').textContent = data.journalEntries;
            document.getElementById('goalsCompleted').textContent = data.goalsCompleted;
            document.getElementById('totalSavings').textContent = data.totalSavings;
            document.getElementById('investmentGrowth').textContent = data.investmentGrowth;
            document.getElementById('wishboxItems').textContent = data.wishboxItems;
            
            // Update header
            document.querySelector('.header h1').textContent = `📊 ${data.name}'s Dashboard`;
            
            // Add animation to stats
            document.querySelectorAll('.stat-value').forEach(el => {
                el.style.transform = 'scale(1.1)';
                setTimeout(() => el.style.transform = 'scale(1)', 200);
            });
            
            // Update mood data
            updateMoodData(data.moodData);
        }

        function updateMoodData(moodData) {
            // Update mood summary
            document.getElementById('moodAverage').textContent = moodData.average;
            document.getElementById('bestMoodDay').textContent = moodData.bestDay;
            document.getElementById('worstMoodDay').textContent = moodData.worstDay;
            document.getElementById('moodCorrelation').textContent = moodData.correlation;
            
            // Update weekly mood tracker
            const moodTracker = document.getElementById('weeklyMoodTracker');
            moodTracker.innerHTML = '';
            
            moodData.weeklyMood.forEach(day => {
                const dayElement = document.createElement('div');
                dayElement.className = 'mood-day';
                
                const dateElement = document.createElement('div');
                dateElement.className = 'mood-date';
                dateElement.textContent = `${day.day} ${day.date}`;
                
                const iconElement = document.createElement('div');
                iconElement.className = `mood-icon mood-${day.mood}`;
                iconElement.textContent = day.emoji;
                iconElement.onclick = function() { showMoodDetails(day); };
                
                dayElement.appendChild(dateElement);
                dayElement.appendChild(iconElement);
                moodTracker.appendChild(dayElement);
            });
            
            // Update mood trend graph
            const trendContainer = document.querySelector('.mood-trend');
            const trendLine = trendContainer.querySelector('.trend-line-active');
            
            // Calculate average mood for the week
            const averageMood = moodData.trendData.reduce((a, b) => a + b, 0) / moodData.trendData.length;
            trendLine.style.width = `${averageMood}%`;
            
            // Clear previous points
            document.querySelectorAll('.trend-point').forEach(el => el.remove());
            
            // Add new points
            moodData.trendData.forEach((value, index) => {
                const point = document.createElement('div');
                point.className = 'trend-point';
                
                // Position calculation (spread evenly across the container)
                const leftPosition = 30 + (index * (100 / (moodData.trendData.length - 1)));
                const topPosition = 100 - value; // Invert because y=0 is at top
                
                point.style.left = `${leftPosition}%`;
                point.style.top = `${topPosition}%`;
                
                // Color based on value
                if (value >= 80) point.style.backgroundColor = '#4CAF50';
                else if (value >= 60) point.style.backgroundColor = '#8BC34A';
                else if (value >= 40) point.style.backgroundColor = '#FFC107';
                else if (value >= 20) point.style.backgroundColor = '#FF9800';
                else point.style.backgroundColor = '#F44336';
                
                trendContainer.appendChild(point);
            });
        }

        function showMoodDetails(dayData) {
            const moodDescriptions = {
                'very-happy': 'Very Happy - Feeling excited and joyful',
                'happy': 'Happy - Feeling good and positive',
                'neutral': 'Neutral - Feeling okay, neither happy nor sad',
                'sad': 'Sad - Feeling a bit down',
                'very-sad': 'Very Sad - Feeling upset or unhappy'
            };
            
            showNotification(`${dayData.day} ${dayData.date}: ${moodDescriptions[dayData.mood]}`);
        }

        function updateData() {
            // Simulate data update based on period selection
            const period = document.getElementById('periodSelect').value;
            const customDate = document.getElementById('customDate').value;
            
            // Add visual feedback
            document.querySelectorAll('.section').forEach(section => {
                section.style.opacity = '0.7';
                setTimeout(() => section.style.opacity = '1', 300);
            });
            
            // Here you would typically make an API call to fetch filtered data
            console.log(`Updating data for period: ${period}, custom date: ${customDate}`);
        }

        function openModal(modalId) {
            document.getElementById(modalId).style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        // Close modal when clicking outside of it
        window.onclick = function(event) {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (event.target === modal) {
                    closeModal(modal.id);
                }
            });
        }

        // Simulate real-time updates
        function simulateRealTimeUpdates() {
            // Update progress bars with smooth animation
            const progressBars = document.querySelectorAll('.progress-fill');
            progressBars.forEach(bar => {
                const currentWidth = parseInt(bar.style.width);
                if (Math.random() > 0.8) { // 20% chance to update
                    const newWidth = Math.min(currentWidth + Math.floor(Math.random() * 3), 100);
                    bar.style.width = newWidth + '%';
                }
            });
            
            // Simulate new journal entries occasionally
            if (Math.random() > 0.95) { // 5% chance
                const currentEntries = parseInt(document.getElementById('journalEntries').textContent);
                document.getElementById('journalEntries').textContent = currentEntries + 1;
                
                // Show notification
                showNotification('📖 New journal entry added!');
            }
            
            // Simulate mood updates occasionally
            if (Math.random() > 0.97) { // 3% chance
                const moodTracker = document.getElementById('weeklyMoodTracker');
                const days = moodTracker.querySelectorAll('.mood-day');
                const randomDay = days[Math.floor(Math.random() * days.length)];
                const icon = randomDay.querySelector('.mood-icon');
                
                // Randomly change mood (but not too dramatically)
                const moods = ['very-happy', 'happy', 'neutral', 'sad', 'very-sad'];
                const currentMood = Array.from(icon.classList).find(cls => cls.startsWith('mood-'));
                const currentIndex = moods.indexOf(currentMood.replace('mood-', ''));
                let newIndex = currentIndex;
                
                // 70% chance to stay same or move slightly, 30% chance for bigger change
                if (Math.random() < 0.7) {
                    newIndex = Math.min(Math.max(currentIndex + (Math.random() > 0.5 ? 1 : -1), moods.length - 1);
                    newIndex = Math.max(newIndex, 0);
                } else {
                    newIndex = Math.floor(Math.random() * moods.length);
                }
                
                // Update mood
                icon.className = `mood-icon mood-${moods[newIndex]}`;
                const emojis = ['😃', '😊', '😐', '😔', '😢'];
                icon.textContent = emojis[newIndex];
                
                // Show notification if mood changed significantly
                if (newIndex !== currentIndex) {
                    showNotification(`😊 Mood update: ${randomDay.querySelector('.mood-date').textContent} is now ${moods[newIndex].replace('-', ' ')}`);
                }
            }
        }

        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(45deg, #4ECDC4, #44A08D);
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                z-index: 2000;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                animation: slideIn 0.5s ease;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.5s ease';
                setTimeout(() => notification.remove(), 500);
            }, 3000);
        }

        // Add CSS animations for notifications
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        // Initialize the dashboard
        document.addEventListener('DOMContentLoaded', function() {
            // Set default date to today
            document.getElementById('customDate').value = new Date().toISOString().split('T')[0];
            
            // Initialize mood data for default child
            updateMoodData(childrenData.aarav.moodData);
            
            // Start real-time updates simulation
            setInterval(simulateRealTimeUpdates, 5000);
            
            // Add hover effects to cards
            document.querySelectorAll('.stat-card').forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px) scale(1.02)';
                });
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                });
            });
        });

        // Export functionality (for future implementation)
        function exportData(format) {
            const selectedChild = document.getElementById('childSelect').value;
            const period = document.getElementById('periodSelect').value;
            
            // This would generate and download a report
            console.log(`Exporting ${selectedChild}'s data in ${format} format for ${period}`);
            showNotification(`📊 Exporting ${format.toUpperCase()} report...`);
        }

        // Print functionality
        function printReport() {
            window.print();
        }

        // Add keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'p':
                        e.preventDefault();
                        printReport();
                        break;
                    case 'e':
                        e.preventDefault();
                        exportData('pdf');
                        break;
                }
            }
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal').forEach(modal => {
                    if (modal.style.display === 'block') {
                        closeModal(modal.id);
                    }
                });
            }
        });
