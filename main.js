let container = document.getElementById("container");

for (let i = 0; i < 16; i++) {
  createElement(container);
}

function createElement(e) {
  let newDiv = document.createElement("div");
  newDiv.classList.add("pix");
  e.appendChild(newDiv);
}
