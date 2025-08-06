// Vanilla JavaScript Application
// Modern ES6+ features and DOM manipulation

class TodoApp {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem('todos')) || [];
        this.counter = parseInt(localStorage.getItem('counter')) || 0;
        
        this.initializeElements();
        this.bindEvents();
        this.render();
    }

    initializeElements() {
        // Todo elements
        this.todoInput = document.getElementById('todoInput');
        this.addTodoBtn = document.getElementById('addTodoBtn');
        this.todoList = document.getElementById('todoList');

        // Counter elements
        this.counterValue = document.getElementById('counterValue');
        this.incrementBtn = document.getElementById('incrementBtn');
        this.decrementBtn = document.getElementById('decrementBtn');
        this.resetBtn = document.getElementById('resetBtn');

        // API elements
        this.fetchDataBtn = document.getElementById('fetchDataBtn');
        this.clearDataBtn = document.getElementById('clearDataBtn');
        this.apiResult = document.getElementById('apiResult');
    }

    bindEvents() {
        // Todo events
        this.addTodoBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        // Counter events
        this.incrementBtn.addEventListener('click', () => this.updateCounter(1));
        this.decrementBtn.addEventListener('click', () => this.updateCounter(-1));
        this.resetBtn.addEventListener('click', () => this.resetCounter());

        // API events
        this.fetchDataBtn.addEventListener('click', () => this.fetchRandomUser());
        this.clearDataBtn.addEventListener('click', () => this.clearApiResult());
    }

    // Todo functionality
    addTodo() {
        const text = this.todoInput.value.trim();
        if (!text) return;

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.unshift(todo);
        this.todoInput.value = '';
        this.saveTodos();
        this.renderTodos();
        
        // Add animation
        this.todoList.firstElementChild?.classList.add('fade-in');
    }

    toggleTodo(id) {
        this.todos = this.todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.saveTodos();
        this.renderTodos();
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveTodos();
        this.renderTodos();
    }

    renderTodos() {
        this.todoList.innerHTML = '';
        
        if (this.todos.length === 0) {
            this.todoList.innerHTML = '<li class="todo-item"><span class="todo-text">No todos yet. Add one above! 👆</span></li>';
            return;
        }

        this.todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <div class="todo-actions">
                    <button class="btn btn-small btn-${todo.completed ? 'warning' : 'success'}" 
                            onclick="app.toggleTodo(${todo.id})">
                        ${todo.completed ? '↶' : '✓'}
                    </button>
                    <button class="btn btn-small btn-danger" onclick="app.deleteTodo(${todo.id})">
                        ✕
                    </button>
                </div>
            `;
            this.todoList.appendChild(li);
        });
    }

    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    // Counter functionality
    updateCounter(delta) {
        this.counter += delta;
        this.saveCounter();
        this.renderCounter();
        
        // Add pulse animation
        this.counterValue.classList.add('pulse');
        setTimeout(() => this.counterValue.classList.remove('pulse'), 300);
    }

    resetCounter() {
        this.counter = 0;
        this.saveCounter();
        this.renderCounter();
        
        // Add pulse animation
        this.counterValue.classList.add('pulse');
        setTimeout(() => this.counterValue.classList.remove('pulse'), 300);
    }

    renderCounter() {
        this.counterValue.textContent = this.counter;
        
        // Change color based on value
        this.counterValue.style.color = this.counter > 0 ? '#28a745' : 
                                       this.counter < 0 ? '#dc3545' : '#667eea';
    }

    saveCounter() {
        localStorage.setItem('counter', this.counter.toString());
    }

    // API functionality
    async fetchRandomUser() {
        this.setApiState('loading', 'Fetching random user...');
        
        try {
            const response = await fetch('https://randomuser.me/api/');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            const user = data.results[0];
            
            this.setApiState('success', this.renderUserCard(user));
        } catch (error) {
            this.setApiState('error', `
                <div>
                    <h3>❌ Error fetching data</h3>
                    <p>${error.message}</p>
                    <p>This might be due to network issues or CORS restrictions.</p>
                </div>
            `);
        }
    }

    renderUserCard(user) {
        return `
            <div class="user-card fade-in">
                <img src="${user.picture.large}" alt="User Avatar" class="user-avatar">
                <div class="user-info">
                    <h3>${user.name.first} ${user.name.last}</h3>
                    <p>📧 ${user.email}</p>
                    <p>📍 ${user.location.city}, ${user.location.country}</p>
                    <p>🎂 ${new Date(user.dob.date).toLocaleDateString()}</p>
                    <p>📱 ${user.phone}</p>
                </div>
            </div>
        `;
    }

    setApiState(state, content) {
        this.apiResult.className = `api-result ${state}`;
        this.apiResult.innerHTML = content;
    }

    clearApiResult() {
        this.apiResult.className = 'api-result';
        this.apiResult.innerHTML = '<p>Click "Fetch Random User" to test the API functionality!</p>';
    }

    // Utility functions
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    render() {
        this.renderTodos();
        this.renderCounter();
        this.clearApiResult();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TodoApp();
    
    // Add welcome message
    console.log('🚀 Vanilla JavaScript App loaded successfully!');
    console.log('Features: Todo List, Counter, API Integration');
    
    // Add some sample todos if none exist
    if (app.todos.length === 0) {
        setTimeout(() => {
            app.todoInput.value = 'Welcome to your Vanilla JS app! 🎉';
            app.addTodo();
            app.todoInput.value = 'Try the counter and API features below';
            app.addTodo();
            app.todoInput.value = '';
        }, 1000);
    }
});

// Add some global utility functions
window.utils = {
    // Format date
    formatDate: (dateString) => {
        return new Date(dateString).toLocaleString();
    },
    
    // Generate random color
    randomColor: () => {
        return `#${Math.floor(Math.random()*16777215).toString(16)}`;
    },
    
    // Debounce function
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};