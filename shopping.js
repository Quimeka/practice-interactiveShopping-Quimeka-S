//caching DOM Elements per prompt
const itemInput = document.getElementById("itemInput");
const addButton = document.querySelector("#addButton");
const shoppingList = document.getElementById("shoppingList");

//Add button listener
addButton.addEventListener("click", addItem);

//Add new item to list
function addItem() {
    const shoppingItem = itemInput.value.trim();

    if (shoppingItem === "") {
        return;
    }
    const listItem = createListItem(shoppingItem);

    shoppingList.appendChild(listItem);

    itemInput.value = "";
}

//Create a list item
function createListItem(shoppingItem) {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = shoppingItem;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";

//Remove item from input field
    removeButton.addEventListener("click", () => {
        li.remove();
    }
);

//Add edit/save listener
editButton.addEventListener("click", () => {

    if (editButton.textContent === "Edit") {
        const revisedInput = document.createElement("input");
        revisedInput.value = span.textContent;

        li.replaceChild(revisedInput, span);
        editButton.textContent = "Save";
    //button is save; update text and/or remove pending user input
    } else {
        const revisedInput = li.querySelector("input");

        if (revisedInput.value.trim() === "") {
            li.remove();
        } else {
            span.textContent = revisedInput.value;
            li.replaceChild(span, revisedInput);
            editButton.textContent = "Edit";
        }
    }
});

li.appendChild(span);
li.appendChild(editButton);
li.appendChild(removeButton);

return li;

}
