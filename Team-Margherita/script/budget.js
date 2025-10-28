
let totalBehaviorDeductions = 0;
let transactions = [];

const behaviorLessons = {
    wastingFood: {
        amount: 15,
        lesson: "💡 Learning Moment: Food is precious! Many people don't have enough to eat. Let's practice taking only what we can finish and finding creative ways to use leftovers. This helps our planet and our budget!",
        title: "Food Wisdom"
    },
    disrespect: {
        amount: 20,
        lesson: "💡 Learning Moment: Everyone deserves kindness and respect. When we're frustrated, we can take deep breaths and use kind words. Let's practice saying 'I feel...' instead of using harsh words.",
        title: "Respect & Kindness"
    },
    fighting: {
        amount: 15,
        lesson: "💡 Learning Moment: Fighting hurts relationships and feelings. When we disagree, we can use our words, take turns talking, and find solutions together. Peaceful problem-solving makes everyone feel better!",
        title: "Peaceful Solutions"
    },
    lying: {
        amount: 25,
        lesson: "💡 Learning Moment: Honesty builds trust and strong relationships. Being truthful, even when it's hard, shows courage and integrity. People trust and respect honest individuals more.",
        title: "Honesty & Trust"
    },
    notSharing: {
        amount: 10,
        lesson: "💡 Learning Moment: Sharing brings joy to others and makes friendships stronger. When we share, we often get even more happiness back! Let's practice taking turns and being generous.",
        title: "Joy of Sharing"
    },
    messyRoom: {
        amount: 10,
        lesson: "💡 Learning Moment: A clean space helps us think clearly and feel proud of our environment. Taking care of our things shows responsibility and makes it easier to find what we need!",
        title: "Organization Skills"
    },
    homework: {
        amount: 20,
        lesson: "💡 Learning Moment: Learning helps our brains grow strong! Homework reinforces what we learn and builds good habits. Let's create a fun study routine and celebrate learning achievements!",
        title: "Learning Growth"
    }
};

function calculateBudget() {
    // Get income values
    const pocketMoney = parseFloat(document.getElementById('pocketMoney').value) || 0;
    const giftMoney = parseFloat(document.getElementById('giftMoney').value) || 0;
    const choresMoney = parseFloat(document.getElementById('choresMoney').value) || 0;
    
    // Get expense values
    const snacks = parseFloat(document.getElementById('snacks').value) || 0;
    const toys = parseFloat(document.getElementById('toys').value) || 0;
    const books = parseFloat(document.getElementById('books').value) || 0;
    const entertainment = parseFloat(document.getElementById('entertainment').value) || 0;
    
    // Get savings goal
    const savingsGoal = parseFloat(document.getElementById('savingsGoal').value) || 0;
    
    // Calculate totals
    const totalIncome = pocketMoney + giftMoney + choresMoney;
    const totalExpenses = snacks + toys + books + entertainment;
    const leftForSavings = totalIncome - totalExpenses - totalBehaviorDeductions;
    
    // Update display
    document.getElementById('totalIncome').textContent = totalIncome;
    document.getElementById('totalExpenses').textContent = totalExpenses;
    document.getElementById('behaviorDeductions').textContent = totalBehaviorDeductions;
    document.getElementById('leftForSavings').textContent = Math.max(leftForSavings, 0);
    
    // Calculate savings progress
    let progressPercentage = 0;
    if (savingsGoal > 0) {
        progressPercentage = Math.min((Math.max(leftForSavings, 0) / savingsGoal) * 100, 100);
    }
    
    const progressBar = document.getElementById('savingsProgress');
    progressBar.style.width = progressPercentage + '%';
    progressBar.textContent = Math.round(progressPercentage) + '%';
    
    // Change color based on progress
    if (progressPercentage >= 100) {
        progressBar.style.background = 'linear-gradient(45deg, #00b894, #55efc4)';
    } else if (progressPercentage >= 50) {
        progressBar.style.background = 'linear-gradient(45deg, #fdcb6e, #f39c12)';
    } else {
        progressBar.style.background = 'linear-gradient(45deg, #e17055, #d63031)';
    }
}

function toggleParentControls() {
    const controls = document.getElementById('parentControls');
    const button = document.querySelector('.toggle-btn');
    
    if (controls.classList.contains('hidden')) {
        controls.classList.remove('hidden');
        button.textContent = '🔒 Hide Parent Controls';
    } else {
        controls.classList.add('hidden');
        button.textContent = '🔒 Show Parent Controls';
    }
}

function handleBehavior() {
    const behaviorSelect = document.getElementById('behaviorAction');
    const behavior = behaviorSelect.value;
    const messageDiv = document.getElementById('learningMessage');
    
    if (!behavior) {
        alert('Please select a behavior to address.');
        return;
    }
    
    const behaviorData = behaviorLessons[behavior];
    totalBehaviorDeductions += behaviorData.amount;
    
    // Add transaction
    const transaction = {
        type: 'deduction',
        description: `Learning: ${behaviorData.title}`,
        amount: behaviorData.amount,
        timestamp: new Date().toLocaleString()
    };
    transactions.unshift(transaction);
    
    // Show learning message
    messageDiv.innerHTML = `
        <h3>📚 ${behaviorData.title}</h3>
        <p>${behaviorData.lesson}</p>
        <p><strong>Money deducted: ₹${behaviorData.amount}</strong></p>
        <p style="margin-top: 10px; font-style: italic;">Remember: Every mistake is a chance to learn and grow! 🌱</p>
    `;
    messageDiv.style.display = 'block';
    
    // Update calculations
    calculateBudget();
    updateTransactionHistory();
    
    // Reset selection
    behaviorSelect.value = '';
    
    // Hide message after 10 seconds
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 10000);
}

function updateTransactionHistory() {
    const transactionList = document.getElementById('transactionList');
    
    if (transactions.length === 0) {
        transactionList.innerHTML = `
            <div class="transaction-item">
                <span>Welcome to your Budget Buddy! 🎉</span>
                <span>Start tracking your money!</span>
            </div>
        `;
        return;
    }
    
    transactionList.innerHTML = transactions.slice(0, 5).map(transaction => `
        <div class="transaction-item ${transaction.type === 'deduction' ? 'transaction-negative' : 'transaction-positive'}">
            <span>${transaction.description}</span>
            <span>${transaction.type === 'deduction' ? '-' : '+'}₹${transaction.amount}</span>
        </div>
    `).join('');
}

function resetBudget() {
    if (confirm('Start a fresh month? This will reset all your budget data and learning records.')) {
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => input.value = '');
        
        totalBehaviorDeductions = 0;
        transactions = [];
        
        document.getElementById('totalIncome').textContent = '0';
        document.getElementById('totalExpenses').textContent = '0';
        document.getElementById('behaviorDeductions').textContent = '0';
        document.getElementById('leftForSavings').textContent = '0';
        
        const progressBar = document.getElementById('savingsProgress');
        progressBar.style.width = '0%';
        progressBar.textContent = '0%';
        progressBar.style.background = 'linear-gradient(45deg, #56ab2f, #a8e6cf)';
        
        document.getElementById('learningMessage').style.display = 'none';
        updateTransactionHistory();
        
        alert('🌟 Fresh start! Ready for another amazing month of learning and saving!');
    }
}


calculateBudget();
