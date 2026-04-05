let tasks = JSON.parse(localStorage.getItem('studentTasks')) || [
    { id: 1, text: 'Study Discrete Mathematics', done: false },
    { id: 2, text: 'Complete Python Lab', done: true }
];
let currentFilter = 'all';

const circle = document.getElementById('progressCircle');
const radius = circle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;
circle.style.strokeDasharray = `${circumference} ${circumference}`;

function updateProgress() {
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    const offset = circumference - (percent / 100 * circumference);
    circle.style.strokeDashoffset = offset;
    document.getElementById('percent').textContent = `${percent}%`;
    document.getElementById('taskCount').textContent = `${total - done} tasks remaining`;
    localStorage.setItem('studentTasks', JSON.stringify(tasks));
}

function render() {
    const list = document.getElementById('taskList');
    const filtered = tasks.filter(t => {
        if (currentFilter === 'pending') return !t.done;
        if (currentFilter === 'completed') return t.done;
        return true;
    });

    list.innerHTML = filtered.map(t => `
        <li class="task-item">
            <div class="task-left">
                <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask(${t.id})">
                <span class="${t.done ? 'completed' : ''}">${t.text}</span>
            </div>
            <button onclick="deleteTask(${t.id})" style="background:none; border:none; cursor:pointer;">🗑️</button>
        </li>
    `).join('');
    updateProgress();
}

window.toggleTask = (id) => {
    const task = tasks.find(t => t.id === id);
    task.done = !task.done;
    render();
};

window.deleteTask = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    render();
};

document.getElementById('addBtn').onclick = () => {
    const input = document.getElementById('taskInput');
    if (!input.value.trim()) return;
    tasks.push({ id: Date.now(), text: input.value, done: false });
    input.value = '';
    render();
};

document.getElementById('clearBtn').onclick = () => {
    tasks = tasks.filter(t => !t.done);
    render();
};

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        render();
    };
});

document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

render();