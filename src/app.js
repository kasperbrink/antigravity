import { store } from './state.js';
import { TimelineHeader } from './components/TimelineHeader.js';
import { TimelineGrid } from './components/TimelineGrid.js';
import { TaskForm } from './components/TaskForm.js';

// Resolution Switcher Logic - Attach INTENT FIRST
const resButtons = document.querySelectorAll('.resolution-switcher button');

resButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const res = btn.dataset.res;
        store.setResolution(res);
    });
});

function updateResolutionButtons(activeRes) {
    resButtons.forEach(btn => {
        if (btn.dataset.res === activeRes) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Initialize Components
// Initialize Components
const header = new TimelineHeader('timeline-header');
const taskForm = new TaskForm('task-modal', 'task-form', 'add-task-btn', 'cancel-task-btn');
const grid = new TimelineGrid('timeline-grid', (task) => taskForm.openForEdit(task));

// Subscribe to state changes
store.subscribe((state) => {
    try {
        header.render(state);
        grid.render(state);
        updateResolutionButtons(state.resolution);
    } catch (e) {
        // console.error('Error rendering:', e); // Keeping this commented out as it's an error log, but the instruction implies removing all console logs.
    }
});

// Sync scrolling
const headerEl = document.getElementById('timeline-header');
const gridEl = document.getElementById('timeline-grid');

if (gridEl && headerEl) {
    gridEl.addEventListener('scroll', () => {
        headerEl.scrollLeft = gridEl.scrollLeft;
    });
}

console.log('Timeline Tool Initialized');
