// Get elements
const form = document.getElementById("item-form");
const input = document.getElementById("item-input");
const list = document.getElementById("item-list");
const clearBtn = document.getElementById("clear-btn");
const filter = document.getElementById("filter");

let editMode = false;
let editItem = null;

// Get items from localStorage
function getItems() {
  const data = localStorage.getItem("items");

  if (data === null || data === "") {
    return [];
  } else {
    return data.split(",");
  }
}

// Save items to localStorage
function saveItems(itemsArray) {
  const data = itemsArray.join(",");
  localStorage.setItem("items", data);
}

// Add item
function addItem(e) {
  e.preventDefault();

  const value = input.value.trim();
  if (value === "") return;

  if (editMode) {
    updateItem(value);
  } else {
    createItem(value);

    let items = getItems();
    items.push(value);
    saveItems(items);
  }

  input.value = "";
}

// Create item in DOM
function createItem(text) {
  const li = document.createElement("li");
  li.textContent = text;

  const button = document.createElement("button");
  button.textContent = "X";
  button.classList.add("remove-btn");

  li.appendChild(button);
  list.appendChild(li);
}

// Remove item
function removeItem(e) {
  if (e.target.classList.contains("remove-btn")) {
    const li = e.target.parentElement;
    const itemText = li.firstChild.textContent;

    li.remove();

    let items = getItems();
    items = items.filter(function(item) {
      return item !== itemText;
    });

    saveItems(items);
  }
}

// Clear all items
function clearItems() {
  list.innerHTML = "";
  localStorage.removeItem("items");
}

// Filter items
function filterItems(e) {
  const search = e.target.value.toLowerCase();
  const items = list.querySelectorAll("li");

  items.forEach(function(item) {
    const text = item.firstChild.textContent.toLowerCase();

    if (text.indexOf(search) !== -1) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
}

// Enable edit mode
function enableEditMode(e) {
  if (!e.target.classList.contains("remove-btn")) {
    editMode = true;
    editItem = e.target;

    input.value = e.target.firstChild.textContent;
    input.focus();
  }
}

// Update item
function updateItem(newValue) {
  const oldValue = editItem.firstChild.textContent;

  editItem.firstChild.textContent = newValue;

  let items = getItems();
  const index = items.indexOf(oldValue);

  if (index !== -1) {
    items[index] = newValue;
  }

  saveItems(items);

  editMode = false;
  editItem = null;
}

// Display items when page loads
function displayItems() {
  const items = getItems();

  items.forEach(function(item) {
    createItem(item);
  });
}

// Event listeners
form.addEventListener("submit", addItem);
list.addEventListener("click", removeItem);
list.addEventListener("click", enableEditMode);
clearBtn.addEventListener("click", clearItems);
filter.addEventListener("input", filterItems);
document.addEventListener("DOMContentLoaded", displayItems);
