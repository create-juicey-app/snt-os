// cache navbar
(function () {
  var lastScroll = 0;
  var nav = document.querySelector("nav");
  if (!nav) return;
  window.addEventListener("scroll", function () {
    var curr = window.scrollY;
    if (curr > lastScroll + 10) {
      nav.classList.add("navbar-hidden");
    } else if (curr < lastScroll - 10) {
      nav.classList.remove("navbar-hidden");
    }
    lastScroll = curr;
  });
})();

// images
document.querySelectorAll(".grow-img-container img").forEach(function (img) {
  img.addEventListener("click", function () {
    var overlay = document.createElement("div");
    overlay.className = "grow-img-overlay";
    var bigImg = document.createElement("img");
    bigImg.src = img.src;
    bigImg.alt = img.alt;
    overlay.appendChild(bigImg);
    overlay.onclick = function () {
      document.body.removeChild(overlay);
    };
    document.body.appendChild(overlay);
  });
});

// aaaaaaaaaaaa
(function () {
  if (!document.getElementById("quiz-form")) return;

  function updateQuizProgress() {
    let total = 7;
    let answered = 0;

    for (let i = 1; i <= 6; i++) {
      if (document.querySelector('input[name="q' + i + '"]:checked')) {
        answered++;
      }
    }

    let q7checked = document.querySelectorAll(
      'input[name="q7"]:checked'
    ).length;
    if (q7checked > 0) answered++;

    var bar = document.getElementById("quiz-progress");
    var text = document.getElementById("quiz-progress-text");
    if (bar) bar.style.width = Math.round((answered / total) * 100) + "%";
    if (text) text.innerText = answered + "/" + total + " répondu";
  }

  document
    .querySelectorAll(
      "#quiz-form input[type=radio], #quiz-form input[type=checkbox]"
    )
    .forEach(function (input) {
      input.addEventListener("change", updateQuizProgress);
    });

  updateQuizProgress();

  window.resetQuiz = function () {
    document.getElementById("quiz-form").reset();
    var result = document.getElementById("result");
    if (result) {
      result.innerText = "";
      result.className = "";
    }
    updateQuizProgress();
  };

  // alerte au code de merde faite attention
  window.checkQuiz = function () {
    let score = 0;

    if (
      document.getElementById("q1b") &&
      document.getElementById("q1b").checked
    )
      score++;
    if (
      document.getElementById("q2a") &&
      document.getElementById("q2a").checked
    )
      score++;
    if (
      document.getElementById("q3c") &&
      document.getElementById("q3c").checked
    )
      score++;
    if (
      document.getElementById("q4b") &&
      document.getElementById("q4b").checked
    )
      score++;
    if (
      document.getElementById("q5a") &&
      document.getElementById("q5a").checked
    )
      score++;
    if (
      document.getElementById("q6b") &&
      document.getElementById("q6b").checked
    )
      score++;

    let q7a = document.getElementById("q7a").checked;
    let q7b = document.getElementById("q7b").checked;
    let q7c = document.getElementById("q7c").checked;
    let q7d = document.getElementById("q7d").checked;
    if (q7a && q7d && !q7b && !q7c) score++;

    var result = document.getElementById("result");
    if (result) {
      result.innerText = "Votre score : " + score + "/7";
      result.className =
        score === 7
          ? "quiz-success"
          : score === 0
          ? "quiz-fail"
          : "quiz-partial";
    }
  };
})();
// fin du code de merde

// je vais utiliser un hashmap!!!1!!1!
(function () {
  function highlightRefFromHash() {
    var hash = window.location.hash;
    if (hash && hash.length > 1) {
      var el = document.getElementById(hash.substring(1));
      if (el) {
        el.classList.add("ref-highlight");
        setTimeout(function () {
          el.classList.remove("ref-highlight");
        }, 1200);
      }
    }
  }

  window.addEventListener("hashchange", highlightRefFromHash);
  window.addEventListener("DOMContentLoaded", function () {
    if (window.location.hash) highlightRefFromHash();
  });
})();

// fin du gro code merdique
