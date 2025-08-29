const buttons = document.querySelectorAll(".heart-btn");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    let count = parseInt(document.getElementById("heart-count").innerText);
    count = count + 1;
    document.getElementById("heart-count").innerText = count;
  });
}

const callButtons = document.querySelectorAll(".call-btn");
const coins = parseInt(document.getElementById("coin").innerText);

for (let i = 0; i < callButtons.length; i++) {
  callButtons[i].addEventListener("click", function () {
    let coins = parseInt(document.getElementById("coin").innerText);

    if (coins >= 20) {
      const cardContainer = this.closest(".card-items");
      const cardTitle = cardContainer.querySelector(".card-title").innerText;
      const cardNumber = cardContainer.querySelector(".card-num").innerText;

      coins = coins - 20;
      document.getElementById("coin").innerText = coins;
      const now = new Date();
      const timeString = now.toLocaleTimeString();

      const historyList = document.getElementById("history-list");
      const historyItem = document.createElement("div");
      historyItem.innerHTML =
        "<div style='display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid #eee;'>" +
        "<div>" +
        "<strong>" +
        cardTitle +
        "</strong><br>" +
        "<span style='color: gray;'>" +
        cardNumber +
        "</span>" +
        "</div>" +
        "<div style='color: gray; font-size: 12px;'>" +
        timeString +
        "</div>" +
        "</div>";
      historyList.appendChild(historyItem);
      alert("Calling " + cardTitle + " " + cardNumber);
    } else {
      alert("Not enough coins");
    }
  });
}

const clearBtn = document
  .getElementById("clear-history")
  .addEventListener("click", function () {
    document.getElementById("history-list").innerHTML = "";
  });

const copy = document.querySelectorAll(".copy-btn");

for (let i = 0; i < copy.length; i++) {
  copy[i].addEventListener("click", function (e) {
    let copied = parseInt(document.getElementById("copied").innerText);
    copied++;
    console.log(copied);

    const cardContainer = e.target.closest(".card-items");
    const cardNumber = cardContainer.querySelector(".card-num").innerText;

    // copying the number
    const ta = document.createElement("textarea");
    ta.value = cardNumber.trim();
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();

    // update the count
    alert("Number is copied " + cardNumber);
    document.getElementById("copied").innerText = copied;
  });
}
