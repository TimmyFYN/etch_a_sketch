const DEFAULT_SIZE = 16;
const MAX_SIZE = 100;

const container = document.querySelector("#container");
const button = document.querySelector("#new-grid");

function randomColor() {
  const channel = () => Math.floor(Math.random() * 256);
  return `rgb(${channel()}, ${channel()}, ${channel()})`;
}

// New random colour on every pass, 10% more solid each time
function paint(event) {
  const square = event.target;
  const passes = Math.min(Number(square.dataset.passes || 0) + 1, 10);

  square.dataset.passes = passes;
  square.style.backgroundColor = randomColor();
  square.style.opacity = passes / 10;
}

function createGrid(size) {
  container.replaceChildren(); // remove the old grid

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${100 / size}%`;
    square.style.height = `${100 / size}%`;
    square.addEventListener("mouseenter", paint);
    container.appendChild(square);
  }
}

button.addEventListener("click", () => {
  const answer = prompt(`Squares per side (1 to ${MAX_SIZE}):`);
  if (answer === null) return; // user pressed Cancel

  const size = Number(answer);
  if (!Number.isInteger(size) || size < 1 || size > MAX_SIZE) {
    alert(`Please enter a whole number from 1 to ${MAX_SIZE}.`);
    return;
  }

  createGrid(size);
});

createGrid(DEFAULT_SIZE);
