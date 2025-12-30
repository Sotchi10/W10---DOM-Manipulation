// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

function addItem() {
  // 1- Create a new task
  // TODO
  let task = {};

  //  2- Set the description from the text field
  // TODO
  let descriptionInput = document.getElementById("descriptionInput");
  task.description = descriptionInput.value;

  // 3- Set the priority from select field
  // TODO
  let prioritySelect = document.getElementById("prioritySelect");
  task.priority = prioritySelect.value;
  // 4- Add the new object to the array
  // TODO
  tasks.push(task);

  console.log(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
