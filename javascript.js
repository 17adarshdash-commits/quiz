const questions = [
    { question: "What comes after alphabet A?", options: ["X", "F", "B", "K"], answer: "B" },
    { question: "Which planet is closest to the sun?", options: ["Earth", "Mars", "Mercury", "Venus"], answer: "Mercury" },
    { question: "What is 3+2?", options: ["7","10","9","5"], answer: "5"},
    { question: "How many continents are there in the world?", options:["3","7","5","6"], answer: "7"},
    { question: "What is 6X4?", options:["18","24","30","36"], answer:"24"}
  ];
  
  let currentIndex = 0;
  let score = 0;

  function loadQuestion(){
    const current = questions[currentIndex];
    document.getElementById("question").textContent = current.question;
    
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    
    current.options.forEach(option => {
      const button = document.createElement("button");
      button.textContent = option;
      button.addEventListener("click", checkAnswer);
      optionsDiv.appendChild(button);
    });
  }

  function checkAnswer(event){
    const selected = event.target;
    const correct = questions[currentIndex].answer;
    
    if (selected.textContent === correct){
      score++;
      selected.style.backgroundColor = "green";
    } else {
      selected.style.backgroundColor = "red";
      
      const allButtons = document.querySelectorAll("#options button");
      allButtons.forEach(btn => {
        if (btn.textContent === correct) btn.style.backgroundColor = "green";
      });
    }
    
    
    document.querySelectorAll("#options button").forEach(btn => {
      btn.disabled = true;
    });
  }
  document.getElementById("next").addEventListener("click", function(){
    currentIndex++;
    if (currentIndex < questions.length){
      loadQuestion();
    } else {
      document.getElementById("question").textContent = "Quiz Over!";
      document.getElementById("options").innerHTML = "";
      document.getElementById("next").style.display = "none";
      document.getElementById("score").textContent = "Your score: " + score + "/" + questions.length;
    }
  });
  loadQuestion();