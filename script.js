// Brainrot memes collection - REAL IMAGES
const memeImages = [
    'https://i.imgflip.com/30b1gx.jpg', // Drake
    'https://i.imgflip.com/261o3j.jpg', // Panik Kalm
    'https://i.imgflip.com/1bij.jpg', // Success Kid
    'https://i.imgflip.com/1g8my4.jpg', // Distracted Boyfriend
    'https://i.imgflip.com/26am.jpg', // Futurama Fry
    'https://i.imgflip.com/3oevdk.jpg', // Buff Doge vs Cheems
    'https://i.imgflip.com/6f4xis.jpg', // Gigachad
    'https://i.imgflip.com/4t0m5.jpg', // Woman Yelling at Cat
    'https://i.imgflip.com/1ur9b0.jpg', // Surprised Pikachu
    'https://i.imgflip.com/4acd7j.jpg', // Bernie Sanders
    'https://i.imgflip.com/7p58hv.jpg', // Monkey Puppet
    'https://i.imgflip.com/3si4.jpg', // Expanding Brain
    'https://i.imgflip.com/1ihzfe.jpg', // Skull (Doot Doot)
    'https://i.imgflip.com/345v97.jpg', // Trump
    'https://i.imgflip.com/5c7lwq.jpg' // Sigma Male
];

const explosionGifs = [
    'https://media.giphy.com/media/HhTXt43pk1I1W/giphy.gif',
    'https://media.giphy.com/media/3o7btNDyBs5qTw8xu0/giphy.gif',
    'https://media.giphy.com/media/IwAZ6dvvvaTtdI8SD5/giphy.gif'
];

const motivationalTexts = [
    'BOMBARDIRO ACTIVATED! 💣',
    'CROCODILO MODE ON! 🐊',
    'SIGMA GRINDSET! 🗿',
    'BASED AND REDPILLED! 💀',
    'GIGACHAD MOMENT! 💪',
    'SHEEEESH! 🔥',
    'NO CAP FR FR! 👑',
    'BUSSIN BUSSIN! ✨',
    'SLAY QUEEN! 💅',
    'OHIO FINAL BOSS! 🌽',
    'ONLY IN OHIO! 💀',
    'RIZZ UNLOCKED! 😎',
    'W MOMENT! 🏆',
    'CAUGHT IN 4K! 📸',
    'RATIO! 📊'
];

let taskCount = 0;
let completedCount = 0;
let combo = 0;

document.addEventListener('DOMContentLoaded', () => {

    // Initialize tasks array in localStorage if it doesn't exist
    if (!localStorage.getItem('tasks')) {
        localStorage.setItem('tasks', JSON.stringify([]));
    }

    // Initialize stats
    if (!localStorage.getItem('stats')) {
        localStorage.setItem('stats', JSON.stringify({ total: 0, completed: 0 }));
    }

    // Load existing tasks from localStorage
    loadTasks();
    updateStats();

    // By default, submit button is disabled
    document.querySelector('#submit').disabled = true;

    // Enable button only if there is text in the input field
    document.querySelector('#task').onkeyup = () => {
        const val = document.querySelector('#task').value;
        if (val.length > 0 && val[0] !== ' ')
            document.querySelector('#submit').disabled = false;
        else
            document.querySelector('#submit').disabled = true;
    };

    // Handle form submission
    document.querySelector('form').onsubmit = (e) => {
        e.preventDefault();
        const taskValue = document.querySelector('#task').value;

        // Get current tasks from localStorage
        let tasks = JSON.parse(localStorage.getItem('tasks'));

        // Create task object
        const taskObj = {
            id: Date.now(),
            text: taskValue,
            completed: false,
            meme: memeImages[Math.floor(Math.random() * memeImages.length)]
        };

        // Add new task to array
        tasks.push(taskObj);

        // Save updated tasks to localStorage
        localStorage.setItem('tasks', JSON.stringify(tasks));

        // Add new task to the DOM
        addTaskToDOM(taskObj);

        // Clear input field
        document.querySelector('#task').value = '';

        // Disable submit button
        document.querySelector('#submit').disabled = true;

        // Update stats
        taskCount++;
        updateStats();

        // Show motivational text
        showMotivationalText();

        // Screen shake
        document.body.classList.add('shake');
        setTimeout(() => document.body.classList.remove('shake'), 500);

        // Spawn floating memes
        spawnFloatingMeme();

        return false;
    };

    // Spawn random floating memes periodically
    setInterval(() => {
        if (Math.random() > 0.7) {
            spawnFloatingMeme();
        }
    }, 3000);

});

// Function to load tasks from localStorage and display them
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks'));
    const stats = JSON.parse(localStorage.getItem('stats'));
    
    taskCount = tasks.length;
    completedCount = tasks.filter(t => t.completed).length;
    
    tasks.forEach(task => {
        addTaskToDOM(task);
    });
}

// Function to add a task to the DOM
function addTaskToDOM(taskObj) {
    const li = document.createElement('li');
    if (taskObj.completed) {
        li.classList.add('completed');
    }

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = taskObj.completed;
    checkbox.onchange = () => {
        toggleTask(taskObj.id, checkbox.checked, li);
    };

    // Task text
    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = taskObj.text;

    // Meme emoji
    const memeSpan = document.createElement('img');
    memeSpan.className = 'task-meme';
    memeSpan.src = taskObj.meme;
    memeSpan.alt = 'meme';

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '💥';
    deleteBtn.onclick = () => {
        deleteTask(taskObj.id, li);
    };

    li.appendChild(checkbox);
    li.appendChild(taskText);
    li.appendChild(memeSpan);
    li.appendChild(deleteBtn);
    
    document.querySelector('#tasks').appendChild(li);
}

// Toggle task completion
function toggleTask(taskId, isCompleted, liElement) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex !== -1) {
        tasks[taskIndex].completed = isCompleted;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        
        if (isCompleted) {
            liElement.classList.add('completed');
            completedCount++;
            combo++;
            
            // Explosion effect
            showExplosion(liElement);
            
            // Extra effects for combo
            if (combo >= 3) {
                showMotivationalText(`${combo}X COMBO! 🔥🔥🔥`);
                document.body.classList.add('shake');
                setTimeout(() => document.body.classList.remove('shake'), 500);
            }
            
            // Play sound effect (visual representation)
            for (let i = 0; i < 5; i++) {
                setTimeout(() => spawnFloatingMeme(), i * 100);
            }
        } else {
            liElement.classList.remove('completed');
            completedCount--;
            combo = 0;
        }
        
        updateStats();
    }
}

// Delete task
function deleteTask(taskId, liElement) {
    // Explosion effect
    showExplosion(liElement);
    
    // Remove from DOM with animation
    liElement.style.transform = 'scale(0) rotate(720deg)';
    liElement.style.opacity = '0';
    
    setTimeout(() => {
        liElement.remove();
        
        // Remove from localStorage
        let tasks = JSON.parse(localStorage.getItem('tasks'));
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        
        if (taskIndex !== -1) {
            if (tasks[taskIndex].completed) {
                completedCount--;
            }
            tasks.splice(taskIndex, 1);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            taskCount--;
            updateStats();
        }
    }, 500);
    
    // Screen shake
    document.body.classList.add('shake');
    setTimeout(() => document.body.classList.remove('shake'), 500);
    
    showMotivationalText('BOMBARDIRO! 💣💥');
}

// Update stats display
function updateStats() {
    document.querySelector('#total-tasks').textContent = taskCount;
    document.querySelector('#completed-tasks').textContent = completedCount;
    const percentage = taskCount > 0 ? Math.round((completedCount / taskCount) * 100) : 0;
    document.querySelector('#percentage').textContent = percentage + '%';
    
    // Save stats
    localStorage.setItem('stats', JSON.stringify({ 
        total: taskCount, 
        completed: completedCount 
    }));
}

// Show motivational text
function showMotivationalText(customText) {
    const text = customText || motivationalTexts[Math.floor(Math.random() * motivationalTexts.length)];
    const div = document.createElement('div');
    div.className = 'motivational-text';
    div.textContent = text;
    div.style.position = 'fixed';
    div.style.top = '50%';
    div.style.left = '50%';
    div.style.transform = 'translate(-50%, -50%)';
    div.style.zIndex = '9999';
    
    document.body.appendChild(div);
    
    setTimeout(() => {
        div.style.opacity = '0';
        div.style.transition = 'opacity 0.5s';
        setTimeout(() => div.remove(), 500);
    }, 2000);
}

// Spawn floating meme
function spawnFloatingMeme() {
    const meme = document.createElement('div');
    meme.className = 'floating-meme';
    
    const img = document.createElement('img');
    img.src = memeImages[Math.floor(Math.random() * memeImages.length)];
    img.alt = 'floating meme';
    
    meme.appendChild(img);
    meme.style.left = Math.random() * (window.innerWidth - 100) + 'px';
    meme.style.top = Math.random() * (window.innerHeight - 100) + 'px';
    
    document.body.appendChild(meme);
    
    setTimeout(() => meme.remove(), 3000);
}

// Show explosion effect
function showExplosion(element) {
    const explosion = document.createElement('div');
    explosion.className = 'explosion';
    
    const img = document.createElement('img');
    img.src = explosionGifs[Math.floor(Math.random() * explosionGifs.length)];
    img.alt = 'explosion';
    
    explosion.appendChild(img);
    element.style.position = 'relative';
    element.appendChild(explosion);
    
    setTimeout(() => explosion.remove(), 500);
}
