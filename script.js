document.addEventListener("DOMContentLoaded", function () {
  console.log("Cho Woohyun To-Be Portfolio 페이지가 로드되었습니다.");

  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      const title = card.querySelector("h3").innerText;
      alert(title + " 항목입니다.");
    });
  });
});