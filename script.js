// everything here will be for the user inputs
correctAnswers = 0;

function checkBoardAnswer() {
  // check for correct answer
  let boardGuess = document.getElementById("boardText").value;
  boardGuess = boardGuess.toLowerCase();
  if (boardGuess.includes("5")) {
    document.getElementById("correct").play();
    document.getElementById("chop").play();
    document.getElementById("boardImage").classList.add("unclickable");
    correctAnswers = correctAnswers + 1;
  } else if (boardGuess.includes("five")) {
    document.getElementById("correct").play();
    document.getElementById("chop").play();
    document.getElementById("boardImage").classList.add("unclickable");
    correctAnswers = correctAnswers + 1;
  } else {
    document.getElementById("incorrect").play();
  }
  document.getElementById("boardModal").style.display = "none";
  // trigger completion
  if (correctAnswers == 3) {
    nextRoom();
  }
}

function checkSinkAnswer() {
  // check for correct answer
  let sinkGuess = document.getElementById("sinkText").value;
  sinkGuess = sinkGuess.toLowerCase();
  if (sinkGuess.includes("10")) {
    document.getElementById("correct").play();
    document.getElementById("water").play();
    document.getElementById("sinkImage").classList.add("unclickable");
    correctAnswers = correctAnswers + 1;
  } else if (sinkGuess.includes("ten")) {
    document.getElementById("correct").play();
    document.getElementById("water").play();
    document.getElementById("sinkImage").classList.add("unclickable");
    correctAnswers = correctAnswers + 1;
  } else {
    document.getElementById("incorrect").play();
  }
  document.getElementById("sinkModal").style.display = "none";
  // trigger completion
  if (correctAnswers == 3) {
    nextRoom();
  }
}

function checkStoveAnswer() {
  // check for correct answer
  let stoveGuess = document.getElementById("stoveText").value;
  stoveGuess = stoveGuess.toLowerCase();
  if (stoveGuess.includes("1000")) {
    document.getElementById("correct").play();
    document.getElementById("fire").play();
    document.getElementById("stoveImage").classList.add("unclickable");
    correctAnswers = correctAnswers + 1;
  } else if (stoveGuess.includes("one thousand")) {
    document.getElementById("correct").play();
    document.getElementById("fire").play();
    document.getElementById("stoveImage").classList.add("unclickable");
    correctAnswers = correctAnswers + 1;
  } else if (stoveGuess.includes("1,000")) {
    document.getElementById("correct").play();
    document.getElementById("fire").play();
    document.getElementById("stoveImage").classList.add("unclickable");
    correctAnswers = correctAnswers + 1;
  } else {
    document.getElementById("incorrect").play();
  }
  document.getElementById("stoveModal").style.display = "none";
  // trigger completion
  if (correctAnswers == 3) {
    nextRoom();
  }
}

// sending the player to the next room
function nextRoom() {
  window.location.href = "https://jboogie0801-dot.github.io/Cook-For-Your-Life-Room-3/";
}

// everything here is for the dialogue
dialogueList = [
  "I heard that, you b******d!",
  "Will you get to preparing the ingredients already?!",
  "If you can't even interpret some simple instructions, then you don't deserve to call yourself a chef.",
  "Now shoo!",
  "And I better not catch you using mustard! I'll die if I have any!",
];
currentLine = 0;

function advanceDialogue() {
  document.getElementById("click").play();
  currentLine = currentLine + 1;
  document.getElementById("dialogue").textContent = dialogueList[currentLine];
  document.getElementById("goBack").classList.remove("unclickable");
  if (currentLine == 4) {
    document.getElementById("advance").classList.add("unclickable");
    document.getElementById("close").classList.remove("hidden");
  }
}

function goBackDialogue() {
  document.getElementById("click").play();
  currentLine = currentLine - 1;
  document.getElementById("dialogue").textContent = dialogueList[currentLine];
  document.getElementById("advance").classList.remove("unclickable");
  if (currentLine == 0) {
    document.getElementById("goBack").classList.add("unclickable");
  } else {
    document.getElementById("goBack").classList.remove("unclickable");
  }
}

function closeDialogue() {
  document.getElementById("click").play();
  document.getElementById("dialogueModal").style.display = "none";
  document.getElementById("boardImage").classList.remove("hidden");
  document.getElementById("instrImage").classList.remove("hidden");
  document.getElementById("sinkImage").classList.remove("hidden");
  document.getElementById("stoveImage").classList.remove("hidden");
}

// everything here is just for opening and closing the modals

function openModal() {
  document.getElementById("page").play();
  document.getElementById("myModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("page").play();
  document.getElementById("myModal").style.display = "none";
}

function openBoardModal() {
  document.getElementById("click").play();
  document.getElementById("boardModal").style.display = "flex";
}

function closeBoardModal() {
  document.getElementById("click").play();
  document.getElementById("boardModal").style.display = "none";
}

function openSinkModal() {
  document.getElementById("click").play();
  document.getElementById("sinkModal").style.display = "flex";
}

function closeSinkModal() {
  document.getElementById("click").play();
  document.getElementById("sinkModal").style.display = "none";
}

function openStoveModal() {
  document.getElementById("click").play();
  document.getElementById("stoveModal").style.display = "flex";
}

function closeStoveModal() {
  document.getElementById("click").play();
  document.getElementById("stoveModal").style.display = "none";
}
