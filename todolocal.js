// Get references to DOM elements
const input = document.getElementById("inputspace"); // Input field where the user types the task
const addBtn = document.getElementById("addbtn"); // Button to add the task to the list
const todoList = document.getElementById("todolist"); // Unordered list element where tasks will be displayed

// Retrieve tasks from localStorage or initialize an empty array
// Explanation:
// - localStorage.getItem("tasks") retrieves the value associated with the key "tasks" from the browser's localStorage.
// - JSON.parse() converts the stored JSON string back into a JavaScript object or array.
// - If localStorage.getItem("tasks") returns null (i.e., no tasks are stored yet), the || operator provides an empty array [] as a fallback.
// - This ensures that the tasks variable is always initialized as an array, even if there are no tasks saved in localStorage.
let tasks = JSON.parse(localStorage.getItem("tasks")) || []; 

// Function to render tasks on the page
// Explanation:
// - This function clears the current list and dynamically creates HTML elements for each task in the tasks array.
// - It ensures the displayed list matches the current state of the tasks array.
function renderTasks() {
    todoList.innerHTML = ""; // Clear the list before rendering to avoid duplicates

    // Loop through each task in the tasks array
    tasks.forEach((task, index) => {
        const li = document.createElement("li"); // Create a list item element for the task
        li.textContent = task.text; // Set the text content of the list item to the task's text

        const checkbox = document.createElement("input"); // Create a checkbox element
        checkbox.type = "checkbox"; // Set the type of the input element to "checkbox"
        checkbox.checked = task.completed; // Set the checkbox state based on the task's completed property

        // Add event listener to update task completion status
        // Explanation:
        // - When the checkbox is clicked, the task's completed property is updated.
        // - The updated tasks array is saved back to localStorage.
        // - The renderTasks function is called again to refresh the displayed list.
        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked; // Update the task's completed status
            localStorage.setItem("tasks", JSON.stringify(tasks)); // Save the updated tasks array to localStorage
            renderTasks(); // Refresh the displayed list
        });

        const deleteBtn = document.createElement("button"); // Create a button element for deleting the task
        deleteBtn.textContent = "×"; // Set the text content of the button to "×"

        // Add event listener to delete the task
        // Explanation:
        // - When the delete button is clicked, the task is removed from the tasks array using splice().
        // - The updated tasks array is saved back to localStorage.
        // - The renderTasks function is called again to refresh the displayed list.
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1); // Remove the task at the specified index from the tasks array
            localStorage.setItem("tasks", JSON.stringify(tasks)); // Save the updated tasks array to localStorage
            renderTasks(); // Refresh the displayed list
        });

        // Apply styling for completed tasks
        // Explanation:
        // - If the task's completed property is true, the "completed" class is added to the list item.
        // - The "completed" class applies visual styling (e.g., strike-through text and reduced opacity).
        if (task.completed) {
            li.classList.add('completed'); // Add the "completed" class for styling
        }

        li.prepend(checkbox); // Add the checkbox to the beginning of the list item
        li.appendChild(deleteBtn); // Add the delete button to the end of the list item
        todoList.appendChild(li); // Append the list item to the unordered list
    });
}

// Function to add a new task
// Explanation:
// - This function creates a new task object and adds it to the tasks array.
// - It saves the updated tasks array to localStorage and refreshes the displayed list.
function addTask() {
    const text = input.value.trim(); // Get the input value and remove extra spaces

    if (text) { // Check if the input is not empty
        tasks.push({ text: text, completed: false }); // Add the new task to the tasks array with default completed status as false
        localStorage.setItem("tasks", JSON.stringify(tasks)); // Save the updated tasks array to localStorage
        renderTasks(); // Refresh the displayed list to include the new task
        input.value = ''; // Clear the input field
    }
}

// Add event listener to the add button
// Explanation:
// - When the add button is clicked, the addTask function is triggered.
addBtn.addEventListener('click', addTask); 

// Add event listener to the input field for 'Enter' key
// Explanation:
// - When the user presses the 'Enter' key while typing in the input field, the addTask function is triggered.
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') { // Check if the pressed key is 'Enter'
        addTask(); // Trigger the addTask function
    }
});

// Initial rendering of tasks
// Explanation:
// - This ensures that tasks saved in localStorage are displayed when the page loads.
renderTasks();