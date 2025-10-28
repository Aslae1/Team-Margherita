    <script>
        let wishes = [];
        let selectedPriority = '';
        let currentFilter = 'all';

        function setPriority(priority) {
            selectedPriority = priority;
            
            // Remove active class from all buttons
            document.querySelectorAll('.priority-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to selected button
            document.querySelector(`.priority-btn.${priority}`).classList.add('active');
        }

        function addWish() {
            const title = document.getElementById('wishTitle').value.trim();
            const price = parseFloat(document.getElementById('wishPrice').value) || 0;
            const category = document.getElementById('wishCategory').value;
            const emoji = document.getElementById('wishEmoji').value;
            const description = document.getElementById('wishDescription').value.trim();

            if (!title || !category || !selectedPriority) {
                alert('Please fill in all the required fields! 😊');
                return;
            }

            const wish = {
                id: Date.now(),
                title,
                price,
                category,
                emoji,
                description,
                priority: selectedPriority,
                dateAdded: new Date().toLocaleDateString()
            };

            wishes.push(wish);
            
            // Clear form
            document.getElementById('wishTitle').value = '';
            document.getElementById('wishPrice').value = '';
            document.getElementById('wishCategory').value = '';
            document.getElementById('wishEmoji').value = '🎁';
            document.getElementById('wishDescription').value = '';
            selectedPriority = '';
            document.querySelectorAll('.priority-btn').forEach(btn => {
                btn.classList.remove('active');
            });

            updateDisplay();
            showSuccessMessage();
        }

        function deleteWish(id) {
            if (confirm('Are you sure you want to remove this wish? 🤔')) {
                wishes = wishes.filter(wish => wish.id !== id);
                updateDisplay();
            }
        }

        function startSaving(wish) {
            alert(`Great choice! 🌟 Let's start saving ₹${wish.price} for your ${wish.title}! 💪`);
        }

        function filterWishes(filter) {
            currentFilter = filter;
            
            // Update filter buttons
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');
            
            displayWishes();
        }

        function displayWishes() {
            const wishbox = document.getElementById('wishbox');
            
            let filteredWishes = wishes;
            if (currentFilter !== 'all') {
                filteredWishes = wishes.filter(wish => wish.priority === currentFilter);
            }

            if (filteredWishes.length === 0) {
                if (wishes.length === 0) {
                    wishbox.innerHTML = `
                        <div class="empty-state">
                            <div class="emoji">🎁</div>
                            <h3>Your wishbox is empty!</h3>
                            <p>Add your first wish above to get started!</p>
                        </div>
                    `;
                } else {
                    wishbox.innerHTML = `
                        <div class="empty-state">
                            <div class="emoji">🔍</div>
                            <h3>No wishes in this category!</h3>
                            <p>Try a different filter or add more wishes!</p>
                        </div>
                    `;
                }
                return;
            }

            wishbox.innerHTML = filteredWishes.map(wish => `
                <div class="wish-card">
                    <div class="wish-header">
                        <div class="wish-title">${wish.title}</div>
                        <div class="wish-emoji">${wish.emoji}</div>
                    </div>
                    <div class="wish-price">₹${wish.price}</div>
                    <div class="wish-category">${wish.category}</div>
                    <div class="priority-indicator priority-${wish.priority}">
                        ${wish.priority === 'high' ? '🔴 Super Important!' : 
                          wish.priority === 'medium' ? '🟡 Pretty Important' : '🟢 When I Can'}
                    </div>
                    <div class="wish-description">${wish.description || 'No description added.'}</div>
                    <div class="wish-actions">
                        <button class="action-btn save-btn" onclick="startSaving(${JSON.stringify(wish).replace(/"/g, '&quot;')})">
                            💰 Start Saving
                        </button>
                        <button class="action-btn delete-btn" onclick="deleteWish(${wish.id})">
                            🗑️ Remove
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function updateStats() {
            const totalWishes = wishes.length;
            const totalValue = wishes.reduce((sum, wish) => sum + wish.price, 0);
            const highPriority = wishes.filter(wish => wish.priority === 'high').length;
            
            // Find favorite category
            const categoryCount = {};
            wishes.forEach(wish => {
                categoryCount[wish.category] = (categoryCount[wish.category] || 0) + 1;
            });
            const favoriteCategory = Object.keys(categoryCount).reduce((a, b) => 
                categoryCount[a] > categoryCount[b] ? a : b, '-'
            );

            document.getElementById('totalWishes').textContent = totalWishes;
            document.getElementById('totalValue').textContent = totalValue;
            document.getElementById('highPriority').textContent = highPriority;
            document.getElementById('favoriteCategory').textContent = favoriteCategory;
        }

        function updateDisplay() {
            displayWishes();
            updateStats();
            
            // Show/hide sections based on whether there are wishes
            const hasWishes = wishes.length > 0;
            document.getElementById('statsSection').style.display = hasWishes ? 'block' : 'none';
            document.getElementById('filterSection').style.display = hasWishes ? 'flex' : 'none';
        }

        function showSuccessMessage() {
            // Create and show a temporary success message
            const message = document.createElement('div');
            message.innerHTML = '🎉 Wish added to your magical wishbox! ✨';
            message.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(45deg, #56ab2f, #a8e6cf);
                color: white;
                padding: 15px 25px;
                border-radius: 25px;
                font-weight: bold;
                z-index: 1000;
                animation: slideIn 0.5s ease;
            `;
            
            document.body.appendChild(message);
            
            setTimeout(() => {
                message.remove();
            }, 3000);
        }

        // Add CSS for slide-in animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);

        // Initialize display
        updateDisplay();
    </script>