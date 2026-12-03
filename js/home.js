let items = [
    { name: "Saco de Sparring" },
    { name: "Guantes de Boxeo" }
];

let jsonData = JSON.stringify(items);
let editIndex = -1;

// CREATE & UPDATE
function addItem() {
    const input = document.getElementById("text-input");
    const text = input.value.trim();

    if (text === "") return;

    if (editIndex === -1) {
        // Create
        items.push({ name: text });
    } else {
        // Update
        items[editIndex].name = text;
        editIndex = -1;
        document.getElementById("btn-add").innerText = "Add";
    }

    jsonData = JSON.stringify(items);
    console.log("JSON:", jsonData);

    input.value = "";
    document.getElementById("items-container").innerHTML = "";
}

// READ (only shows when button is clicked)
function readItems() {
    const filter = document.getElementById("text-input").value.trim().toLowerCase();
    const container = document.getElementById("items-container");
    let html = "";

    for (let i = 0; i < items.length; i++) {
        if (filter === "" || items[i].name.toLowerCase().includes(filter)) {
            html += `
                <div class="card">
                    <p>${items[i].name}</p>
                    <button onclick="modItem(${i})">Mod</button>
                    <button onclick="deleteItem(${i})">Cancel</button>
                </div>
            `;
        }
    }

    container.innerHTML = html;
}

// Prepare UPDATE
function modItem(index) {
    document.getElementById("text-input").value = items[index].name;
    editIndex = index;
    document.getElementById("btn-add").innerText = "Save Mod";
}

// DELETE (card Cancel button)
function deleteItem(index) {
    items.splice(index, 1);
    jsonData = JSON.stringify(items);
    console.log("JSON:", jsonData);
    readItems();
}

// CANCEL (top button: clears input, resets edit, hides cards)
function cancelAction() {
    document.getElementById("text-input").value = "";
    editIndex = -1;
    document.getElementById("btn-add").innerText = "Add";
    document.getElementById("items-container").innerHTML = "";
}
