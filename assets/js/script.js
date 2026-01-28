// assets/js/script.js
const generateBtn = document.getElementById("btnGenerator");
const numberElement = document.getElementById("RandomNumber");

generateBtn.addEventListener("click", () => {
  // ابتدا انیمیشن fade-out
  numberElement.classList.add("fade-out");

  setTimeout(() => {
    const randomNumber = Math.floor(Math.random() * 10000) + 1;
    numberElement.textContent = randomNumber;

    // حذف کلاس برای بازگشت با انیمیشن
    numberElement.classList.remove("fade-out");
  }, 300);
});