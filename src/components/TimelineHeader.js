import { store } from '../state.js';

export class TimelineHeader {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render(state) {
        this.container.innerHTML = '';
        const { resolution, startDate } = state;

        // Calculate headers based on resolution
        // For simplicity, we render 30 columns starting from startDate
        const count = 30; // Number of columns to show

        for (let i = 0; i < count; i++) {
            const date = new Date(startDate);
            let label = '';
            let width = '';

            if (resolution === 'day') {
                date.setDate(date.getDate() + i);
                label = date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
                width = 'var(--column-width-day)';
            } else if (resolution === 'week') {
                date.setDate(date.getDate() + (i * 7));
                // Show week start date
                const endOfWeek = new Date(date);
                endOfWeek.setDate(date.getDate() + 6);
                label = `W${getWeekNumber(date)}`;
                width = 'var(--column-width-week)';
            } else if (resolution === 'month') {
                date.setMonth(date.getMonth() + i);
                label = date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
                width = 'var(--column-width-month)';
            }

            const cell = document.createElement('div');
            cell.className = 'timeline-header-cell';
            cell.textContent = label;
            cell.style.width = width;
            this.container.appendChild(cell);
        }
    }
}

function getWeekNumber(d) {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    var weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return weekNo;
}
