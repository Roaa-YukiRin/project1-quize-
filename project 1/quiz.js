document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".question-card");
  const scoreDisplay = document.getElementById("score-display");
  const resetTopBtn = document.getElementById("reset-top-btn");
  const retryBottomBtn = document.getElementById("retry-bottom-btn");

  let score = 0;
  const answeredCards = new Set();

  function updateScore() {
    if (scoreDisplay) {
      scoreDisplay.textContent = `النتيجة: ${score} من ${cards.length}`;
    }
  }

  cards.forEach((card, index) => {
    const submitBtn = card.querySelector(".submit-q-btn");
    const feedback = card.querySelector(".feedback");
    const inputs = card.querySelectorAll('input[type="radio"]');
    const correctAnswer = (card.dataset.answer || "").trim();

    submitBtn.addEventListener("click", () => {
      const selected = card.querySelector('input[type="radio"]:checked');
      if (!selected) {
        feedback.textContent = "اختاري إجابة أولاً.";
        feedback.style.color = "#b45309";
        return;
      }

      const chosenValue = selected.value.trim();
      const isCorrect = chosenValue === correctAnswer;

      card.querySelectorAll(".option-item").forEach((label) => {
        label.style.borderColor = "#80deea";
        label.style.background = "#ffffff";
      });

      const chosenLabel = selected.closest(".option-item");

      if (isCorrect) {
        chosenLabel.style.borderColor = "#16a34a";
        chosenLabel.style.background = "#dcfce7";
        feedback.textContent = `الإجابة صحيحة: ${correctAnswer}`;
        feedback.style.color = "#15803d";

        if (!answeredCards.has(index)) {
          score += 1;
          answeredCards.add(index);
        }
      } else {
        chosenLabel.style.borderColor = "#dc2626";
        chosenLabel.style.background = "#fee2e2";
        feedback.textContent = `الإجابة خاطئة — الصحيحة: ${correctAnswer}`;
        feedback.style.color = "#b91c1c";
      }

      inputs.forEach((inp) => (inp.disabled = true));
      submitBtn.disabled = true;
      updateScore();
    });
  });

  function resetQuiz() {
    score = 0;
    answeredCards.clear();
    updateScore();

    cards.forEach((card) => {
      card.querySelectorAll('input[type="radio"]').forEach((inp) => {
        inp.checked = false;
        inp.disabled = false;
      });
      card.querySelectorAll(".option-item").forEach((label) => {
        label.style.borderColor = "";
        label.style.background = "#ffffff";
      });
      const feedback = card.querySelector(".feedback");
      if (feedback) feedback.textContent = "";
      const submitBtn = card.querySelector(".submit-q-btn");
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  resetTopBtn?.addEventListener("click", resetQuiz);
  retryBottomBtn?.addEventListener("click", resetQuiz);
  updateScore();
});
