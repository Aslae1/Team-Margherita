
        const database = {
            users: JSON.parse(localStorage.getItem('kopila_users')) || [],
            families: JSON.parse(localStorage.getItem('kopila_families')) || [],
            
            saveData: function() {
                localStorage.setItem('kopila_users', JSON.stringify(this.users));
                localStorage.setItem('kopila_families', JSON.stringify(this.families));
            },
            
            findUser: function(email) {
                return this.users.find(user => user.email === email);
            },
            
            createUser: function(userData) {
                const user = {
                    id: Date.now().toString(),
                    name: userData.name,
                    email: userData.email,
                    password: userData.password,
                    role: userData.role,
                    familyId: userData.familyId || null,
                    createdAt: new Date().toISOString()
                };
                
                this.users.push(user);
                this.saveData();
                return user;
            },
            
            createFamily: function(parentId) {
                const familyCode = 'FAM' + Math.random().toString(36).substr(2, 8).toUpperCase();
                const family = {
                    id: Date.now().toString(),
                    code: familyCode,
                    parentId: parentId,
                    children: [],
                    createdAt: new Date().toISOString()
                };
                
                this.families.push(family);
                this.saveData();
                return family;
            },
            
            joinFamily: function(userId, familyCode) {
                const family = this.families.find(f => f.code === familyCode);
                if (family) {
                    const user = this.users.find(u => u.id === userId);
                    if (user) {
                        user.familyId = family.id;
                        if (user.role === 'kid') {
                            family.children.push(userId);
                        }
                        this.saveData();
                        return true;
                    }
                }
                return false;
            },
            
            getFamilyMembers: function(familyId) {
                if (!familyId) return [];
                
                const family = this.families.find(f => f.id === familyId);
                if (!family) return [];
                
                const parent = this.users.find(u => u.id === family.parentId);
                const children = family.children.map(childId => 
                    this.users.find(u => u.id === childId)
                ).filter(Boolean);
                
                return [parent, ...children];
            }
        };

        // Current user session
        let currentUser = null;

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

        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            const page = document.getElementById(pageId);
            if (page) {
                page.classList.add('active');
                
                // Update dashboard content based on user
                if (pageId === 'parent-dashboard' && currentUser) {
                    document.getElementById('parent-name').textContent = currentUser.name;
                    displayFamilyMembers();
                } else if (pageId === 'child-dashboard' && currentUser) {
                    document.getElementById('child-name').textContent = currentUser.name;
                    displayChildFamilyInfo();
                }
            }
            
            window.scrollTo(0, 0);
        }

        function displayFamilyMembers() {
            if (!currentUser || !currentUser.familyId) return;
            
            const members = database.getFamilyMembers(currentUser.familyId);
            const container = document.getElementById('family-members');
            container.innerHTML = '<h3>Your Family Members</h3>';
            
            if (members.length === 0) {
                container.innerHTML += '<p>No family members yet. Invite your children to join!</p>';
                return;
            }
            
            const list = document.createElement('ul');
            list.style.listStyle = 'none';
            list.style.padding = '0';
            list.style.margin = '20px 0';
            
            members.forEach(member => {
                if (!member) return;
                
                const item = document.createElement('li');
                item.style.padding = '10px';
                item.style.margin = '5px 0';
                item.style.backgroundColor = '#f3f4f6';
                item.style.borderRadius = '8px';
                item.style.display = 'flex';
                item.style.alignItems = 'center';
                
                const icon = document.createElement('span');
                icon.style.marginRight = '10px';
                icon.style.fontSize = '1.2rem';
                icon.textContent = member.role === 'parent' ? '👨‍👩‍👧‍👦' : '👶';
                
                const info = document.createElement('div');
                info.innerHTML = `<strong>${member.name}</strong><br>${member.role === 'parent' ? 'Parent' : 'Child'}`;
                
                item.appendChild(icon);
                item.appendChild(info);
                list.appendChild(item);
            });
            
            container.appendChild(list);
            
            // Add family code display for parent
            const family = database.families.find(f => f.id === currentUser.familyId);
            if (family) {
                const codeDisplay = document.createElement('div');
                codeDisplay.style.marginTop = '20px';
                codeDisplay.style.padding = '15px';
                codeDisplay.style.backgroundColor = '#eef2ff';
                codeDisplay.style.borderRadius = '10px';
                codeDisplay.style.textAlign = 'center';
                codeDisplay.innerHTML = `
                    <p>Your Family Code:</p>
                    <h3 style="margin: 10px 0; color: #4f46e5;">${family.code}</h3>
                    <p>Share this code with your children to connect</p>
                `;
                container.appendChild(codeDisplay);
            }
        }

        function displayChildFamilyInfo() {
            if (!currentUser || !currentUser.familyId) return;
            
            const members = database.getFamilyMembers(currentUser.familyId);
            const container = document.getElementById('child-family-info');
            container.innerHTML = '<h3>Your Family</h3>';
            
            if (members.length === 0) {
                container.innerHTML += '<p>No family members found.</p>';
                return;
            }
            
            const parent = members.find(m => m && m.role === 'parent');
            if (parent) {
                const parentInfo = document.createElement('div');
                parentInfo.style.padding = '15px';
                parentInfo.style.margin = '10px 0';
                parentInfo.style.backgroundColor = '#f0fdf4';
                parentInfo.style.borderRadius = '10px';
                parentInfo.innerHTML = `
                    <div style="display: flex; align-items: center;">
                        <span style="font-size: 1.5rem; margin-right: 10px;">👨‍👩‍👧‍👦</span>
                        <div>
                            <strong>Parent:</strong> ${parent.name}<br>
                            <small>Connected since ${new Date(parent.createdAt).toLocaleDateString()}</small>
                        </div>
                    </div>
                `;
                container.appendChild(parentInfo);
            }
            
            const siblings = members.filter(m => m && m.role === 'kid' && m.id !== currentUser.id);
            if (siblings.length > 0) {
                const siblingsHeader = document.createElement('h4');
                siblingsHeader.style.margin = '15px 0 5px';
                siblingsHeader.textContent = 'Siblings:';
                container.appendChild(siblingsHeader);
                
                const siblingsList = document.createElement('div');
                siblings.forEach(sibling => {
                    const siblingItem = document.createElement('div');
                    siblingItem.style.padding = '10px';
                    siblingItem.style.margin = '5px 0';
                    siblingItem.style.backgroundColor = '#f3f4f6';
                    siblingItem.style.borderRadius = '8px';
                    siblingItem.style.display = 'flex';
                    siblingItem.style.alignItems = 'center';
                    siblingItem.innerHTML = `
                        <span style="font-size: 1.2rem; margin-right: 10px;">👶</span>
                        ${sibling.name}
                    `;
                    siblingsList.appendChild(siblingItem);
                });
                container.appendChild(siblingsList);
            }
        }

        function logout() {
            currentUser = null;
            showPage('landing-page');
        }

        function openModal(type, role) {
            const modal = document.getElementById(`${type}-modal`);
            const title = document.getElementById(`${type}-title`);
            
            document.getElementById(`${type}-role`).value = role;
            title.textContent = `${role.charAt(0).toUpperCase() + role.slice(1)} ${type === 'login' ? 'Login' : 'Sign Up'}`;
            
            // Show family code field for child signup
            if (type === 'signup' && role === 'kid') {
                document.getElementById('family-code-group').style.display = 'block';
            } else {
                document.getElementById('family-code-group').style.display = 'none';
            }
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
            document.body.style.overflow = 'auto';
            
            if (modalId.includes('signup')) {
                document.getElementById('signup-form').reset();
            }
            if (modalId.includes('login')) {
                document.getElementById('login-form').reset();
            }
        }

        function handleLogin(event) {
            event.preventDefault();
            
            const role = document.getElementById('login-role').value;
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const user = database.findUser(email);
            
            if (!user || user.password !== password || user.role !== role) {
                showErrorMessage('Invalid email or password');
                return;
            }
            
            currentUser = user;
            
            // If parent doesn't have a family, create one
            if (role === 'parent' && !user.familyId) {
                const family = database.createFamily(user.id);
                user.familyId = family.id;
                database.saveData();
            }
            
            showSuccessMessage(`Welcome back, ${user.name}!`);
            closeModal('login-modal');
            
            if (role === 'parent') {
                setTimeout(() => showPage('parent-dashboard'), 1000);
            } else {
                setTimeout(() => showPage('child-dashboard'), 1000);
            }
        }

        function handleSignup(event) {
            event.preventDefault();
            
            const role = document.getElementById('signup-role').value;
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const familyCode = role === 'kid' ? document.getElementById('family-code').value : null;
            
            if (database.findUser(email)) {
                showErrorMessage('Email already registered');
                return;
            }
            
            const userData = {
                name,
                email,
                password,
                role
            };
            
            // For child, try to join family if code provided
            if (role === 'kid' && familyCode) {
                const success = database.joinFamily(Date.now().toString(), familyCode);
                if (!success) {
                    showErrorMessage('Invalid family code');
                    return;
                }
                userData.familyId = database.families.find(f => f.code === familyCode).id;
            }
            
            const user = database.createUser(userData);
            currentUser = user;
            
            showSuccessMessage(`Account created successfully, ${user.name}!`);
            closeModal('signup-modal');
            
            if (role === 'parent') {
                setTimeout(() => showPage('parent-dashboard'), 1000);
            } else {
                setTimeout(() => showPage('child-dashboard'), 1000);
            }
        }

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

        window.onclick = function(event) {
            if (event.target.className === 'modal') {
                event.target.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }

        document.addEventListener('DOMContentLoaded', function() {
            createBubbles();
            createLeaves();
            
            setTimeout(createBubbles, 1000);
            setTimeout(createLeaves, 2000);
            
            // Check if user is already logged in
            const lastUserEmail = localStorage.getItem('kopila_lastUser');
            if (lastUserEmail) {
                const user = database.findUser(lastUserEmail);
                if (user) {
                    currentUser = user;
                    showPage(user.role === 'parent' ? 'parent-dashboard' : 'child-dashboard');
                }
            }
        });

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
