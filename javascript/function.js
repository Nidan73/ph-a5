const buttons = document.querySelectorAll(".heart-btn");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    let count = parseInt(document.getElementById("heart-count").innerText);
    count = count + 1;
    document.getElementById("heart-count").innerText = count;
  });
}
