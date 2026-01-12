import { store } from '../state.js';

export class TaskForm {
    constructor(modalId, formId, openBtnId, cancelBtnId) {
        this.modal = document.getElementById(modalId);
        this.form = document.getElementById(formId);
        this.openBtn = document.getElementById(openBtnId);
        this.cancelBtn = document.getElementById(cancelBtnId);
        this.deleteBtn = document.getElementById('delete-task-btn');

        this.init();
    }

    init() {
        if (this.openBtn) {
            this.openBtn.addEventListener('click', () => {
                this.resetForm();
                this.modal.showModal();
            });
        }

        if (this.cancelBtn) {
            this.cancelBtn.addEventListener('click', () => {
                this.close();
            });
        }

        if (this.deleteBtn) {
            this.deleteBtn.addEventListener('click', () => {
                const id = document.getElementById('task-id').value;
                if (id) {
                    if (confirm('Are you sure you want to delete this task?')) {
                        store.deleteTask(Number(id));
                        this.close();
                    }
                }
            });
        }

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(this.form);
            const id = formData.get('id');

            const task = {
                id: id,
                name: formData.get('name'),
                start: formData.get('start'),
                end: formData.get('end'),
                color: formData.get('color')
            };

            if (id) {
                store.updateTask(task);
            } else {
                delete task.id; // Remove empty ID for new task
                store.addTask(task);
            }
            this.close();
        });

        // Close when clicking backdrop
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });
    }

    openForEdit(task) {
        this.resetForm();
        document.getElementById('task-id').value = task.id;
        document.getElementById('task-name').value = task.name;
        document.getElementById('task-start').value = task.start.toISOString().split('T')[0];
        document.getElementById('task-end').value = task.end.toISOString().split('T')[0];
        if (task.color) {
            document.getElementById('task-color').value = task.color;
        }

        if (this.deleteBtn) this.deleteBtn.style.display = 'inline-block';

        this.modal.showModal();
    }

    resetForm() {
        this.form.reset();
        document.getElementById('task-id').value = '';
        if (this.deleteBtn) this.deleteBtn.style.display = 'none';
        // Set default dates to today for new tasks
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('task-start').value = today;
        document.getElementById('task-end').value = today;
        document.getElementById('task-color').value = '#3b82f6';
    }

    close() {
        this.modal.close();
        this.resetForm();
    }
}
