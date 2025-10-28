

     
        const emotions = [
            { emoji: "😊", name: "Happy", text: "You seem happy today!", suggestion: "Let's look at some photos from your birthday party last month!" },
            { emoji: "😢", name: "Sad", text: "You seem a little sad today.", suggestion: "How about we watch that funny video of you and the puppy?" },
            { emoji: "😠", name: "Angry", text: "I see you might be feeling frustrated.", suggestion: "Remember when we did the bubble wrap popping? Let's do that again!" },
            { emoji: "🤩", name: "Excited", text: "Wow, you look really excited!", suggestion: "Let's record a video message to share your excitement with Grandma!" },
            { emoji: "😌", name: "Calm", text: "You seem peaceful and calm today.", suggestion: "This is a perfect time to listen to your favorite calming story." },
            { emoji: "😕", name: "Confused", text: "You might be feeling a bit confused.", suggestion: "Let's look at your 'All About Me' book to remember what makes you special." }
        ];
        
        const detectBtn = document.getElementById('detect-btn');
        const emotionResult = document.getElementById('emotion-result');
        const resultEmoji = document.getElementById('result-emoji');
        const resultText = document.getElementById('result-text');
        const suggestionContent = document.getElementById('suggestion-content');
        const saveBtn = document.getElementById('save-btn');
        
        detectBtn.addEventListener('click', () => {
            // Show loading state
            detectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting...';
            
            // Simulate detection delay
            setTimeout(() => {
                // Get random emotion
                const randomIndex = Math.floor(Math.random() * emotions.length);
                const emotion = emotions[randomIndex];
                
                // Update UI
                resultEmoji.textContent = emotion.emoji;
                resultText.textContent = emotion.text;
                suggestionContent.textContent = emotion.suggestion;
                
                // Show result
                emotionResult.style.display = 'block';
                
                // Reset button
                detectBtn.innerHTML = '<i class="fas fa-search"></i> Detect My Emotion';
                
                // Add animation
                emotionResult.animate([
                    { transform: 'scale(0.9)', opacity: 0 },
                    { transform: 'scale(1)', opacity: 1 }
                ], {
                    duration: 500,
                    fill: 'forwards'
                });
            }, 1500);
        });
        
        saveBtn.addEventListener('click', () => {
            const feeling = document.getElementById('feeling').value;
            const reason = document.getElementById('reason').value;
            
            if (!feeling) {
                alert("Please tell us how you're feeling!");
                return;
            }
            
            // Simulate saving
            saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            
            setTimeout(() => {
                saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved Successfully!';
                
                // Reset after a moment
                setTimeout(() => {
                    saveBtn.innerHTML = '<i class="fas fa-save"></i> Save My Feelings';
                    document.getElementById('feeling').value = '';
                    document.getElementById('reason').value = '';
                    
                    // Show confirmation message
                    const confirmation = document.createElement('div');
                    confirmation.textContent = 'Your feelings have been saved in your memory vault!';
                    confirmation.style.background = '#d4edda';
                    confirmation.style.color = '#155724';
                    confirmation.style.padding = '10px';
                    confirmation.style.borderRadius = '5px';
                    confirmation.style.marginTop = '10px';
                    confirmation.style.textAlign = 'center';
                    
                    saveBtn.parentNode.insertBefore(confirmation, saveBtn.nextSibling);
                    
                    // Remove after delay
                    setTimeout(() => {
                        confirmation.remove();
                    }, 3000);
                }, 1500);
            }, 1000);
        });
        
        // Audio player functionality
        const playButtons = document.querySelectorAll('.play-btn');
        playButtons.forEach(button => {
            button.addEventListener('click', function() {
                const icon = this.querySelector('i');
                if (icon.classList.contains('fa-play')) {
                    icon.classList.remove('fa-play');
                    icon.classList.add('fa-pause');
                } else {
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                }
            });
        });
    