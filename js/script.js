console.log("script.js connected!");

const questionBlocks = document.querySelectorAll(".question-block");
const showResultButton = document.getElementById("show-result");
const resultContainer = document.getElementById("result-container");
const resultText = document.getElementById("result-text");

questionBlocks.forEach((block) => {
  const buttons = block.querySelectorAll(".answer-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((btn) => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
    });
  });
});

function displayResult() {
  const selectedAnswers = document.querySelectorAll(".answer-btn.selected");

  if (selectedAnswers.length < questionBlocks.length) {
    resultContainer.style.display = "block";
    resultText.textContent = "Please answer all questions before viewing your result.";
    return;
  }

  let totalScore = 0;

  selectedAnswers.forEach((answer) => {
    totalScore += Number(answer.dataset.value);
  });

  let result = "";

  if (totalScore >= 4 && totalScore <= 7) {
    result = "You should live in Seattle. You are calm, thoughtful, and enjoy a peaceful lifestyle.";
  } else if (totalScore >= 8 && totalScore <= 11) {
    result = "You should live in Chicago. You are balanced, creative, and enjoy culture, food, and city life.";
  } else if (totalScore >= 12 && totalScore <= 14) {
    result = "You should live in Los Angeles. You are adventurous, fun, and love exciting new experiences.";
  } else {
    result = "You should live in New York City. You are ambitious, energetic, and thrive in a fast-paced environment.";
  }

  resultContainer.style.display = "block";
  resultText.textContent = result;
}

showResultButton.addEventListener("click", displayResult);