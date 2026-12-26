document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("quizForm");
    if (!form) return;

    const questions = Array.from(form.querySelectorAll(".quiz-question"));
    const total = questions.length;

    const nextBtn = document.getElementById("quizNext");
    const progressFill = document.getElementById("quizProgressFill");
    const progressBar = document.getElementById("quizProgress");
    const progressText = document.getElementById("quizProgressText");
    const resultPanel = document.getElementById("quizResult");
    const scoreEl = document.getElementById("quizScore");
    const messageEl = document.getElementById("quizMessage");
    const reviewEl = document.getElementById("quizReview");
    const retakeBtn = document.getElementById("quizRetake");

    const state = {
        current: 0,
        score: 0,
        log: []
    };

    function updateChrome() {
        if (state.current >= total) {
            progressFill.style.width = "100%";
            progressText.textContent = "Quiz complete";
            progressBar.setAttribute("aria-valuenow", String(total));
            return;
        }

        progressFill.style.width = ((state.current / total) * 100) + "%";
        progressText.textContent = "Question " + (state.current + 1) + " of " + total;
        progressBar.setAttribute("aria-valuenow", String(state.current));
    }

    function showQuestion(index) {
        questions.forEach((q, i) => {
            q.classList.toggle("is-active", i === index);
        });

        updateChrome();

        nextBtn.disabled = questions[index].dataset.locked !== "true";
        nextBtn.textContent = index === total - 1 ? "See My Result" : "Next Question";
    }

    function handleAnswer(questionEl, index, chosenInput) {
        if (questionEl.dataset.locked === "true") return;
        questionEl.dataset.locked = "true";

        const correctValue = questionEl.dataset.answer;
        const inputs = Array.from(questionEl.querySelectorAll('input[type="radio"]'));
        const isCorrect = chosenInput.value === correctValue;

        inputs.forEach((input) => {
            input.disabled = true;
            const label = input.closest(".quiz-option");
            if (!label) return;

            if (input.value === correctValue) {
                label.classList.add("is-correct");
            } else if (input.value === chosenInput.value) {
                label.classList.add("is-incorrect");
            }

            if (input.value === chosenInput.value) {
                label.classList.add("is-chosen");
            }
        });

        const feedback = questionEl.querySelector(".quiz-feedback");
        if (feedback) {
            feedback.classList.remove("is-correct", "is-incorrect");
            feedback.classList.add(isCorrect ? "is-correct" : "is-incorrect");
            feedback.textContent = (isCorrect ? "Correct. " : "Not quite. ") + questionEl.dataset.explanation;
        }

        if (isCorrect) {
            state.score++;
        }

        state.log.push({ number: index + 1, correct: isCorrect });

        nextBtn.disabled = false;
        nextBtn.focus();
    }

    function showResult() {
        form.hidden = true;
        resultPanel.hidden = false;

        state.current = total;
        updateChrome();

        const percent = Math.round((state.score / total) * 100);
        scoreEl.textContent = state.score + " / " + total;

        let message;
        if (percent === 100) {
            message = "Perfect score. You are a coral reef expert.";
        } else if (percent >= 70) {
            message = "Great work. You know Malaysia's reefs well.";
        } else if (percent >= 40) {
            message = "Good effort. Revisit the Education page to fill the gaps.";
        } else {
            message = "Keep learning. Explore the About and Education pages, then try again.";
        }
        messageEl.textContent = message;

        reviewEl.innerHTML = "";
        state.log.forEach((entry) => {
            const li = document.createElement("li");
            li.className = "review-item " + (entry.correct ? "is-correct" : "is-incorrect");
            li.textContent = "Question " + entry.number + ": " + (entry.correct ? "Correct" : "Incorrect");
            reviewEl.appendChild(li);
        });

        resultPanel.focus();
    }

    function resetQuiz() {
        form.reset();

        questions.forEach((q) => {
            q.dataset.locked = "false";

            q.querySelectorAll('input[type="radio"]').forEach((input) => {
                input.disabled = false;
            });

            q.querySelectorAll(".quiz-option").forEach((label) => {
                label.classList.remove("is-correct", "is-incorrect", "is-chosen");
            });

            const feedback = q.querySelector(".quiz-feedback");
            if (feedback) {
                feedback.textContent = "";
                feedback.classList.remove("is-correct", "is-incorrect");
            }
        });

        state.current = 0;
        state.score = 0;
        state.log = [];

        resultPanel.hidden = true;
        form.hidden = false;

        showQuestion(0);
    }

    questions.forEach((questionEl, index) => {
        questionEl.querySelectorAll('input[type="radio"]').forEach((input) => {
            input.addEventListener("change", () => {
                handleAnswer(questionEl, index, input);
            });
        });
    });

    nextBtn.addEventListener("click", () => {
        if (state.current >= total - 1) {
            showResult();
            return;
        }

        state.current++;
        showQuestion(state.current);
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
    });

    if (retakeBtn) {
        retakeBtn.addEventListener("click", resetQuiz);
    }

    showQuestion(0);
});