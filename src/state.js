export class Store {
    constructor() {
        this.listeners = [];
        this.state = {
            tasks: this.loadTasks(),
            resolution: 'day', // 'day', 'week', 'month'
            startDate: new Date(), // The start date of the timeline view
        };
        // Normalize start date to start of day
        this.state.startDate.setHours(0, 0, 0, 0);
    }

    loadTasks() {
        const stored = localStorage.getItem('timeline_tasks');
        if (stored) {
            return JSON.parse(stored).map(t => ({
                ...t,
                start: new Date(t.start),
                end: new Date(t.end)
            }));
        }
        // Default seed data if empty
        return [
            { id: 1, name: 'Project Kickoff', start: new Date(), end: new Date(Date.now() + 86400000 * 2) },
        ];
    }

    saveTasks() {
        localStorage.setItem('timeline_tasks', JSON.stringify(this.state.tasks));
    }

    subscribe(listener) {
        this.listeners.push(listener);
        // Initial call
        listener(this.state);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // Actions
    setResolution(res) {
        if (['day', 'week', 'month'].includes(res)) {
            this.state.resolution = res;
            this.notify();
        }
    }

    addTask(task) {
        const newTask = {
            ...task,
            id: Date.now(),
            start: new Date(task.start),
            end: new Date(task.end)
        };
        this.state.tasks.push(newTask);
        this.saveTasks();
        this.notify();
    }

    updateTask(updatedTask) {
        const index = this.state.tasks.findIndex(t => t.id === Number(updatedTask.id));
        if (index !== -1) {
            this.state.tasks[index] = {
                ...this.state.tasks[index],
                ...updatedTask,
                start: new Date(updatedTask.start),
                end: new Date(updatedTask.end)
            };
            this.saveTasks();
            this.notify();
        }
    }

    deleteTask(id) {
        this.state.tasks = this.state.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.notify();
    }

    updateStartDate(date) {
        this.state.startDate = new Date(date);
        this.state.startDate.setHours(0, 0, 0, 0);
        this.notify();
    }
}

export const store = new Store();
