
document.getElementById("countbtn").addEventListener("click", (event) => {
  let counterEl = document.getElementById("counter");
  counterEl.textContent = +counterEl.textContent + 1;
});
