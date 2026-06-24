let container = document.getElementById("container");
let redrawButton = document.getElementById("redraw");

function drawGrid(size) {
  for (let i = 0; i < size * size; i++) {
    createElement(container, size);
  }
}

for (let i = 0; i < 16 * 16; i++) {
  createElement(container, 16);
}

function createElement(e, size) {
  let newDiv = document.createElement("div");
  let widthCalculation = (1 / size) * 100;
  newDiv.classList.add("pix");
  newDiv.style.width = `${widthCalculation}%`;
  e.appendChild(newDiv);
  let pixels = document.querySelectorAll("div.pix");
  for (let p of pixels) {
    p.addEventListener("mouseover", () => {
      let color = "#";
      let symbol = "0123456789ABCDEF";
      for (let i = 0; i < 6; i++) {
        color += symbol[Math.floor(Math.random() * 16)];
      }
      p.style.backgroundColor = color;
    });
  }
}

redrawButton.addEventListener("click", () => {
  console.log("1");
  clearGrid();
});

function clearGrid() {
  container.remove();
  let size = prompt("How big do you want the grid to be: ");
  while (size > 20) {
    size = prompt("How big do you want the grid to be: (Max -> 20)");
  }
  container = document.createElement("div");
  container.id = "container";
  document.body.appendChild(container);
  console.log(container);
  drawGrid(size);
}
