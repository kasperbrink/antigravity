import { store } from '../state.js';

export class TaskForm {
    constructor(modalId, formId, openBtnId, cancelBtnId) {
        this.modal = document.getElementById(modalId);
        this.form = document.getElementById(formId);
        this.openBtn = document.getElementById(openBtnId);
        this.cancelBtn = document.getElementById(cancelBtnId);

        this.init();
    }

    init() {
        if (this.openBtn) {
            this.openBtn.addEventListener('click', () => {
                this.modal.showModal();
                // Set default dates to today
                const today = new Date().toISOString().split('T')[0];
                document.getElementById('task-start').value = today;
                document.getElementById('task-end').value = today;
            });
        }

        if (this.cancelBtn) {
            this.cancelBtn.addEventListener('click', () => {
                this.modal.close();
                this.form.reset();
            });
        }

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(this.form);
            const task = {
                name: formData.get('name'),
                start: formData.get('start'),
                end: formData.get('end')
            };
            store.addTask(task);
            this.modal.close();
            this.form.reset();
        });

        // Close when clicking backdrop
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.modal.close();
            }
        });
    }
}
