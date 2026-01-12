import { store } from '../state.js';

export class TimelineGrid {
    constructor(containerId, onTaskClick) {
        this.container = document.getElementById(containerId);
        this.onTaskClick = onTaskClick;
    }

    render(state) {
        this.container.innerHTML = '';
        const { resolution, startDate, tasks } = state;

        // Set grid background size based on resolution
        let columnWidth = 60; // Default px
        if (resolution === 'day') columnWidth = 60;
        if (resolution === 'week') columnWidth = 100;
        if (resolution === 'month') columnWidth = 120;

        const count = 30; // Render range
        this.container.style.width = `${columnWidth * count}px`;
        this.container.style.backgroundSize = `${columnWidth}px 100%`;

        // Render tasks
        // Simple vertical stacking algorithm
        // We sort tasks by start date
        const sortedTasks = [...tasks].sort((a, b) => a.start - b.start);
        const rows = []; // Track end time of each row

        sortedTasks.forEach(task => {
            // Find a row where this task fits
            let rowIndex = rows.findIndex(end => end < task.start);
            if (rowIndex === -1) {
                // New row
                rowIndex = rows.length;
                rows.push(task.end);
            } else {
                rows[rowIndex] = task.end;
            }

            const taskEl = document.createElement('div');
            taskEl.className = 'task-bar';
            taskEl.textContent = task.name;
            taskEl.title = `${task.name} (${task.start.toLocaleDateString()} - ${task.end.toLocaleDateString()})`;

            // Calculate position
            const offset = this.calculateOffset(task.start, startDate, resolution, columnWidth);
            const width = this.calculateDurationWidth(task.start, task.end, resolution, columnWidth);

            taskEl.style.left = `${offset}px`;
            taskEl.style.width = `${width}px`;
            taskEl.style.top = `${10 + (rowIndex * 40)}px`; // 40px row height

            if (task.color) {
                taskEl.style.backgroundColor = task.color;
            }
            taskEl.style.cursor = 'pointer';

            taskEl.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent other clicks
                if (this.onTaskClick) this.onTaskClick(task);
            });

            this.container.appendChild(taskEl);
        });
    }

    calculateOffset(date, startDate, resolution, colWidth) {
        const diffTime = date - startDate;
        const diffDays = diffTime / (1000 * 60 * 60 * 24);

        if (resolution === 'day') {
            return diffDays * colWidth;
        } else if (resolution === 'week') {
            return (diffDays / 7) * colWidth;
        } else if (resolution === 'month') {
            // Approximate month width logic
            // For more accuracy we'd need exact month diffs
            return (diffDays / 30.44) * colWidth;
        }
        return 0;
    }

    calculateDurationWidth(start, end, resolution, colWidth) {
        const durationTime = end - start;
        const durationDays = durationTime / (1000 * 60 * 60 * 24);
        // Ensure at least some width
        if (durationDays <= 0) return 0;

        if (resolution === 'day') {
            return durationDays * colWidth;
        } else if (resolution === 'week') {
            return (durationDays / 7) * colWidth;
        } else if (resolution === 'month') {
            return (durationDays / 30.44) * colWidth;
        }
        return 0;
    }
}
