const colors = ["#ffadad", "#ffd6a5", "#fdffb6", "#caffbf", "#9bf6ff"];
let index = 0;

document.getElementById("colorBtn").addEventListener("click", () => {
  document.body.style.backgroundColor = colors[index];
  index = (index + 1) % colors.length;
});
