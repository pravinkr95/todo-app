# To-do App

A simple to-do app where tasks can be added, completed and deleted. Tasks stay saved after the page is reloaded.

**Live app:** https://pravinkr95.github.io/todo-app/

## Features
- Add a task with the button or the Enter key
- Tick a task as done, delete a task, or clear all completed tasks
- Task counter and an empty-list message
- Works on phones and desktops

## How data is saved and loaded
The app keeps all tasks in one JavaScript array (`tasks`). After every change, the array is converted to text with `JSON.stringify` and saved in `localStorage`. When the page opens, the text is read back with `JSON.parse` and the list is rebuilt from the array. A first-time visitor has no saved data, so they see an empty list.

## Files
- `index.html` structure
- `style.css` styling
- `script.js` logic (DOM, events, localStorage)

Made by Pravin Kumar
