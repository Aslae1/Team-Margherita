
        class FamilyDatabase {
            constructor() {
                this.families = {};
                this.users = [];
                this.nextId = 1;
                this.initializeSampleData();
            }
            
            createFamily() {
                const code = 'FAM' + Math.random().toString(36).substr(2, 6).toUpperCase();
                this.families[code] = {
                    parents: [],
                    children: [],
                    createdAt: new Date(),
                    activities: []
                };
                return code;
            }
            
            addUser(user) {
                user.id = this.nextId++;
                user.createdAt = new Date();
                user.lastActive = new Date();
                this.users.push(user);
                
                if (user.role === 'parent') {
                    if (!this.families[user.familyCode]) {
                        this.families[user.familyCode] = {
                            parents: [],
                            children: [],
                            createdAt: new Date(),
                            activities: []
                        };
                    }
                    this.families[user.familyCode].parents.push(user.id);
                    
                    // Add children if specified
                    if (user.kids && user.kids.length > 0) {
                        user.kids.forEach((kidName, index) => {
                            if (kidName.trim()) {
                                const kidUser = {
                                    id: this.nextId++,
                                    role: 'kid',
                                    name: kidName.trim(),
                                    email: `${kidName.toLowerCase().replace(/\s/g, '')}${index + 1}@family.kopila`,
                                    password: 'welcome123',
                                    familyCode: user.familyCode,
                                    parentId: user.id,
                                    createdAt: new Date(),
                                    lastActive: new Date()
                                };
                                this.users.push(kidUser);
                                this.families[user.familyCode].children.push(kidUser.id);
                            }
                        });
                    }
                } else if (user.role === 'kid' && user.familyCode) {
                    if (this.families[user.familyCode]) {
                        this.families[user.familyCode].children.push(user.id);
                    } else {
                        this.families[user.familyCode] = {
                            parents: [],
                            children: [user.id],
                            createdAt: new Date(),
                            activities: []
                        };
                    }
                }
                
                return user;
            }
            
            findUserByEmail(email) {
                return this.users.find(user => user.email === email);
            }
            
            getFamilyMembers(familyCode) {
                if (!this.families[familyCode]) return null;
                
                const family = this.families[familyCode];
                return {
                    parents: family.parents.map(id => this.users.find(u => u.id === id)),
                    children: family.children.map(id => this.users.find(u => u.id === id)),
                    totalMembers: family.parents.length + family.children.length
                };
            }
            
            addChildToFamily(familyCode, childName, parentId) {
                if (!this.families[familyCode]) return null;
                
                const childUser = {
                    id: this.nextId++,
                    role: 'kid',
                    name: childName.trim(),
                    email: `${childName.toLowerCase().replace(/\s/g, '')}${Date.now()}@family.kopila`,
                    password: 'welcome123',
                    familyCode: familyCode,
                    parentId: parentId,
                    createdAt: new Date(),
                    lastActive: new Date()
                };
                
                this.users.push(childUser);
                this.families[familyCode].children.push(childUser.id);
                return childUser;
            }
            
            initializeSampleData() {
                const sampleFamilyCode = this.createFamily();
                this.addUser({
                    role: 'parent',
                    name: 'Sample Parent',
                    email: 'parent@kopila.com',
                    password: 'parent123',
                    familyCode: sampleFamilyCode,
                    kids: ['Alex Johnson', 'Sam Johnson']
                });
            }
        }

        // Initialize database
        const database = new FamilyDatabase();

        // Animation Functions
        function createBubbles() {
            const bubblesContainer = document.getElementById('bubbles');
            setInterval(() => {
                const bubble = document.createElement('div');
                bubble.className = 'bubble';
                bubble.style.left = Math.random() * 100 + '%';
                bubble.style.width = bubble.style.height = Math.random() * 60 + 20 + 'px';
                bubble.style.animationDelay = Math.random() * 2 + 's';
                bubble.style.animationDuration = (Math.random() * 4 + 6) + 's';
                bubblesContainer.appendChild(bubble);
                
                setTimeout(() => {
                    if (bubble.parentNode) {
                        bubble.parentNode.removeChild(bubble);
                    }
                }, 10000);
            }, 2000);
        }

        function createLeaves() {
            const leavesContainer = document.getElementById('leaves');
            setInterval(() => {
                const leaf = document.createElement('div');
                leaf.className = 'leaf';
                leaf.style.left = Math.random() * 100 + '%';
                leaf.style.animationDelay = Math.random() * 2 + 's';
                leaf.style.animationDuration = (Math.random() * 5 + 8) + 's';
                leavesContainer.appendChild(leaf);
                
                setTimeout(() => {
                    if (leaf.parentNode) {
                        leaf.parentNode.removeChild(leaf);
                    }
                }, 15000);
            }, 3000);
        }

        // Modal functions
        function openModal(type, role) {
            const modal = document.getElementById(`${type}-modal`);
            const title = document.getElementById(`${type}-title`);
            
            document.getElementById(`${type}-role`).value = role;
            title.textContent = `${role.charAt(0).toUpperCase() + role.slice(1)} ${type === 'login' ? 'Login' : 'Sign Up'}`;
            
            if (type === 'signup') {
                document.getElementById('parent-code-group').style.display = role === 'kid' ? 'block' : 'none';
                document.getElementById('kids-section').style.display = role === 'parent' ? 'block' : 'none';
                document.getElementById('family-code-display').style.display = 'none';
                
                if (role === 'parent') {
                    const familyCode = database.createFamily();
                    document.getElementById('generated-family-code').textContent = familyCode;
                    document.getElementById('num-kids').value = 0;
                    updateKidsInputs();
                }
            }
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
            document.body.style.overflow = 'auto';
            
            // Reset forms
            if (modalId.includes('signup')) {
                document.getElementById('signup-form').reset();
                document.getElementById('kids-inputs-container').innerHTML = '';
            }
            if (modalId.includes('login')) {
                document.getElementById('login-form').reset();
            }
        }

      
        function updateKidsInputs() {
            const numKids = parseInt(document.getElementById('num-kids').value) || 0;
            const container = document.getElementById('kids-inputs-container');
            container.innerHTML = '';
            
            for (let i = 0; i < numKids; i++) {
                const kidGroup = document.createElement('div');
                kidGroup.className = 'kid-input-group';
                kidGroup.innerHTML = `
                    <input type="text" 
                           name="kid-name-${i}" 
                           placeholder="Child ${i + 1}'s name" 
                           required>
                    <button type="button" 
                            class="remove-kid-btn" 
                            onclick="removeKidInput(this)"
                            title="Remove this child">×</button>
                `;
                container.appendChild(kidGroup);
            }
        }

        function removeKidInput(button) {
            const numKidsInput = document.getElementById('num-kids');
            const currentNum = parseInt(numKidsInput.value);
            if (currentNum > 0) {
                numKidsInput.value = currentNum - 1;
                updateKidsInputs();
            }
        }

        function addKidInput() {
            const numKidsInput = document.getElementById('num-kids');
            const currentNum = parseInt(numKidsInput.value) || 0;
            if (currentNum < 10) {
                numKidsInput.value = currentNum + 1;
                updateKidsInputs();
            }
        }

      
        function handleLogin(event) {
            event.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const role = document.getElementById('login-role').value;
            
            const user = database.findUserByEmail(email);
            
            if (user && user.password === password && user.role === role) {
                user.lastActive = new Date();
                
                // Success animation
                showSuccessMessage(`Welcome back, ${user.name}! 🎉`);
                closeModal('login-modal');
                
                if (user.role === 'parent') {
                    setTimeout(() => showFamilyDashboard(user.familyCode), 1000);
                } else {
                    setTimeout(() => showKidDashboard(user), 1000);
                }
            } else {
                showErrorMessage('Invalid credentials or role mismatch. Please try again.');
            }
        }

        function handleSignup(event) {
            event.preventDefault();
            
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const role = document.getElementById('signup-role').value;
            
            // Check if email already exists
            if (database.findUserByEmail(email)) {
                showErrorMessage('Email already exists. Please use a different email.');
                return;
            }
            
            let familyCode = '';
            let kids = [];
            
            if (role === 'parent') {
                familyCode = document.getElementById('generated-family-code').textContent;
                
                // Collect kids names
                const numKids = parseInt(document.getElementById('num-kids').value) || 0;
                for (let i = 0; i < numKids; i++) {
                    const kidInput = document.querySelector(`input[name="kid-name-${i}"]`);
                    if (kidInput && kidInput.value.trim()) {
                        kids.push(kidInput.value.trim());
                    }
                }
            } else if (role === 'kid') {
                familyCode = document.getElementById('signup-parent-code').value;
                if (!familyCode || !database.families[familyCode]) {
                    showErrorMessage('Invalid family code. Please check with your parent.');
                    return;
                }
            }
            
            const newUser = {
                role,
                name,
                email,
                password,
                familyCode,
                kids
            };
            
            database.addUser(newUser);
            
            if (role === 'parent') {
                document.getElementById('family-code-display').style.display = 'block';
                showSuccessMessage(`Account created successfully! 🎉 Your family code is ${familyCode}`);
            } else {
                showSuccessMessage('Account created successfully! You can now login. 🎉');
                setTimeout(() => closeModal('signup-modal'), 2000);
            }
        }

        function showFamilyDashboard(familyCode) {
            const family = database.getFamilyMembers(familyCode);
            
            if (!family) {
                showErrorMessage('Family not found');
                return;
            }
            
            document.getElementById('display-family-code').textContent = familyCode;
            document.getElementById('total-children').textContent = family.children.length;
            document.getElementById('active-members').textContent = family.totalMembers;
            
            const childrenGrid = document.getElementById('children-grid');
            childrenGrid.innerHTML = '';
            
            if (family.children.length > 0) {
                family.children.forEach(child => {
                    const childCard = document.createElement('div');
                    childCard.className = 'child-card';
                    childCard.innerHTML = `
                        <h4>${child.name}</h4>
                        <p>👶 Child Account</p>
                        <p>📧 ${child.email}</p>
                        <p>🕒 Last active: ${formatDate(child.lastActive)}</p>
                    `;
                    childrenGrid.appendChild(childCard);
                });
            } else {
                childrenGrid.innerHTML = '<div class="child-card"><p>No children added yet</p></div>';
            }
            
            document.getElementById('family-modal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function showKidDashboard(user) {
            showSuccessMessage(`Welcome to your family space, ${user.name}! 🏠`);
        }

        function showAddChildForm() {
            const childName = prompt('Enter your child\'s name:');
            if (childName && childName.trim()) {
                // This would typically be handled through the current user's session
                showSuccessMessage(`Child "${childName}" will be added to your family! 👶`);
                // In a real implementation, you'd update the database and refresh the dashboard
            }
        }

        // Utility functions
        function showSuccessMessage(message) {
            const toast = createToast(message, 'success');
            document.body.appendChild(toast);
            setTimeout(() => {
                toast.remove();
            }, 4000);
        }

        function showErrorMessage(message) {
            const toast = createToast(message, 'error');
            document.body.appendChild(toast);
            setTimeout(() => {
                toast.remove();
            }, 4000);
        }

        function createToast(message, type) {
            const toast = document.createElement('div');
            toast.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? '#4CAF50' : '#f44336'};
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                z-index: 10000;
                animation: slideIn 0.5s ease-out;
                max-width: 300px;
                font-weight: 600;
            `;
            toast.textContent = message;
            
            const style = document.createElement('style');
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
            
            return toast;
        }

        function formatDate(date) {
            return new Date(date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }

        // Close modals when clicking outside
        window.onclick = function(event) {
            if (event.target.className === 'modal') {
                event.target.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }

        // Initialize animations when page loads
        document.addEventListener('DOMContentLoaded', function() {
            createBubbles();
            createLeaves();
            
            // Add some initial bubbles and leaves
            setTimeout(createBubbles, 1000);
            setTimeout(createLeaves, 2000);
        });

        // Keyboard navigation
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                const modals = document.querySelectorAll('.modal');
                modals.forEach(modal => {
                    if (modal.style.display === 'block') {
                        modal.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }
                });
            }
        });

       
        console.log('Demo Login Credentials:');
        console.log('Parent - Email: parent@kopila.com, Password: parent123');
        console.log('Child - Email: alex@family.kopila, Password: alex123');
