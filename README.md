# Interactive Timeline

A lightweight, web-based timeline visualization tool designed to help you organize and visualize tasks across time. Built with vanilla JavaScript, HTML, and CSS.

## Features

- **Dynamic Visualization**: View your tasks on a responsive, horizontally scrollable timeline grid.
- **Resolution Switching**: 
  - **Day View**: High-detail view for daily tracking.
  - **Week View**: Broader overview of your weekly schedule.
  - **Month View**: Long-term perspective for monthly planning.
- **Task Management**: Easily add new tasks with custom names, dates, and **colors**.
- **Data Persistence**: Your tasks are automatically saved to your browser's Local Storage, ensuring your data is safe even after you close or refresh the page.
- **Synchronized Scrolling**: The timeline header stays perfectly aligned with your tasks as you scroll through time.

## Walkthrough

### 1. Viewing the Timeline
Upon opening the application, you will see the timeline grid pre-populated with any existing tasks (or a default "Project Kickoff" task if it's your first time).

- **Scroll** horizontally on the grid to move through time.
- **Top Bar Controls**: Use the buttons in the top header to control the view.

### 2. Changing Resolution
Click the buttons in the top-left "resolution switcher" to change the time scale:
- **Day**: shows one column per day.
- **Week**: groups days into weeks (shows week numbers).
- **Month**: aggregates time into months.

### 3. Adding and Editing Tasks
1. Click the **Add Task** button in the top right corner.
2. A modal will appear. Enter the:
   - **Task Name**: Description of the task.
   - **Start & End Date**: Duration of the task.
   - **Color**: Pick a color to categorize your task.
3. Click **Save Task**.

**To Edit or Delete a Task:**
1. Click on any existing task bar in the timeline.
2. The form will open with the task's details.
3. Make changes and click **Save Task**, or click the **Delete** button to remove it.

## Setup & Running

This project uses ES Modules, so it must be served via a local web server (opening the file directly in the browser will not work due to CORS policies).

### Using Python (Recommended)

If you have Python installed, you can run a simple server from the project root:

```bash
# Run on port 8000
python3 -m http.server 8000
```

Then open your browser to [http://localhost:8000](http://localhost:8000).