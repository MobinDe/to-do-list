let tasks = [];
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');
let currentFilter = 'all';

function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    } else {
        tasks = [
            { id: Date.now() + 1, text: 'خرید از فروشگاه', completed: false },
            { id: Date.now() + 2, text: 'تمرین جاوا اسکریپت', completed: true },
            { id: Date.now() + 3, text: 'خواندن کتاب', completed: false }
        ];
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<li class="empty-message">هیچ وظیفه‌ای یافت نشد.</li>';
        return;
    }

    let html = '';
    filteredTasks.forEach(task => {
        const completedClass = task.completed ? 'completed' : '';
        html += `
            <li class="task-item" data-id="${task.id}">
                <input type="checkbox" class="task-check" ${task.completed ? 'checked' : ''}>
                <span class="task-text ${completedClass}">${escapeHtml(task.text)}</span>
                <button class="delete-btn">حذف</button>
            </li>
        `;
    });
    taskList.innerHTML = html;
}

function escapeHtml(unsafe) {
    return unsafe.replace(/[&<>"']/g, function(m) {
        if(m === '&') return '&amp;';
        if(m === '<') return '&lt;';
        if(m === '>') return '&gt;';
        if(m === '"') return '&quot;';
        if(m === "'") return '&#039;';
        return m;
    });
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') {
        alert('لطفاً متن وظیفه را وارد کنید.');
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    taskInput.value = '';
    renderTasks();
}

function toggleTask(taskId, completed) {
    const task = tasks.find(t => t.id == taskId);
    if (task) {
        task.completed = completed;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(taskId) {
    tasks = tasks.filter(t => t.id != taskId);
    saveTasks();
    renderTasks();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

taskList.addEventListener('click', (e) => {
    const target = e.target;
    const taskItem = target.closest('.task-item');
    if (!taskItem) return;

    const taskId = taskItem.dataset.id;

    if (target.classList.contains('delete-btn')) {
        deleteTask(taskId);
    } else if (target.classList.contains('task-check')) {
        const completed = target.checked;
        toggleTask(taskId, completed);
    }
});

loadTasks();
renderTasks();