// Select elements
let message = document.getElementById("message");
let themeBtn = document.getElementById("themeBtn");
let addBtn = document.getElementById("addBtn");

// Buy buttons show a message
function setBuyEvents() {
    let buttons = document.getElementsByClassName("buyBtn");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function () {
            message.innerHTML = "You selected: " + this.parentElement.innerText;
        };
    }
}
setBuyEvents();

// Change theme
themeBtn.onclick = function () {
    document.body.classList.toggle("dark");
};

// Add a new product
addBtn.onclick = function () {
    let input = document.getElementById("newProduct");
    let name = input.value.trim();

    if (name == "") {
        message.innerHTML = "Please enter a product name.";
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = name + " <button class='buyBtn'>Buy</button>";
    document.getElementById("productList").appendChild(li);
    input.value = "";
    message.innerHTML = "Product added!";
    setBuyEvents();
};

// Press Enter to add product
document.getElementById("newProduct").onkeydown = function (event) {
    if (event.key == "Enter") {
        addBtn.click();
    }
};
