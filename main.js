const question = [
        {
          q: "كم يساوي 2 + 2؟",
          answers: ["3", "4", "5", "6"],
          correct: 1
        },
        {
          q: "ما هي عاصمة فرنسا؟",
          answers: ["برلين", "مدريد", "باريس", "روما"],
          correct: 2
        },
        {
          q: "ما هو أكبر كوكب في مجموعتنا الشمسية؟",
          answers: ["الأرض", "المريخ", "المشتري", "زحل"],
          correct: 2
        },
        {
          q: "ما هي درجة غليان الماء؟",
          answers: ["90°C", "100°C", "110°C", "120°C"],
          correct: 1
        },
        {
          q: "من هو مؤلف مسرحية 'روميو وجولييت'؟",
          answers: ["تشارلز ديكنز", "ويليام شكسبير", "مارك توين", "جين أوستن"],
          correct: 1
        }
      ];

      let current = 0;
      let score = 0;
      let toastTimeout;

      const qEl = document.getElementById("question");
      const aEl = document.getElementById("answers");
      const nextBtn = document.getElementById("next");
      const toastEl = document.getElementById("toast");

      function load() {
        const q = question[current];
        qEl.textContent = q.q;

        q.answers.forEach((ans, i) => {
          const btn = document.createElement("button");
          btn.textContent = ans;
          btn.classList.add("answer");
          btn.onclick = () => selectAnswer(i);
          aEl.appendChild(btn);
        });
      }

      function showToast(message, isCorrect) {
        clearTimeout(toastTimeout);
        toastEl.textContent = message;
        toastEl.className = "show " + (isCorrect ? "correct-toast" : "wrong-toast");

        toastTimeout = setTimeout(() => {
          toastEl.className = toastEl.className.replace("show", "");
        }, 2000);
      }

      function selectAnswer(selectedIndex) {
        const correctIndex = question[current].correct;
        const buttons = aEl.querySelectorAll("button");

        if (selectedIndex === correctIndex) {
          score++;
          showToast("إجابة صحيحة! 🎉", true);
        } else {
          showToast("إجابة خاطئة! ❌", false);
        }

        buttons.forEach((btn, i) => {
          btn.disabled = true;
          
          if (i === correctIndex) {
            btn.classList.add("correct");
          } else if (i === selectedIndex) {
            btn.classList.add("wrong");
          }
        });
      }

      // دالة حركة زيادة السكور بشكل تصاعدي
      function animateScore(finalScore, totalQuestions) {
        qEl.textContent = "كتمل الاختبار!";
        aEl.innerHTML = `
          <div class="score-container">
            <span class="score-label">نتيجتك النهائية</span>
            <div class="score-circle"><span id="score-num">0</span>/${totalQuestions}</div>
          </div>
        `;
        nextBtn.style.display = "none";

        const scoreNumEl = document.getElementById("score-num");
        let currentCount = 0;
        
        if (finalScore === 0) {
          scoreNumEl.textContent = "0";
          return;
        }

        const duration = 1200; // مدة الحركة بالمللي ثانية
        const intervalTime = Math.floor(duration / finalScore);

        const counter = setInterval(() => {
          currentCount++;
          scoreNumEl.textContent = currentCount;
          if (currentCount >= finalScore) {
            clearInterval(counter);
          }
        }, intervalTime);
      }

      nextBtn.addEventListener("click", () => {
        current++;
        toastEl.className = "";
        
        if (current < question.length) {
          aEl.innerHTML = "";
          load();
        } else {
          animateScore(score, question.length);
        }
      });

      load();