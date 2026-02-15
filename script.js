let score = 0
let time = 0
let maxTime = 0
let timer
let currentAnswer = 0
let mode = null

const answerInput = document.getElementById("answer")
const resultEl = document.getElementById("result")
const bar = document.getElementById("bar")

// ENTER = submit
answerInput.addEventListener("keydown", e => {
  if (e.key === "Enter") checkAnswer()
})

// load high score
let highScore = localStorage.getItem("mathHighScore") || 0
document.getElementById("high").textContent = highScore

function startGame(selectedMode) {
  mode = selectedMode
  score = 0
  document.getElementById("score").textContent = score
  answerInput.disabled = false
  highlightModeButton()
  nextQuestion()
}

function highlightModeButton() {
  document.querySelectorAll(".controls button").forEach(b => b.classList.remove("active"))
  document.querySelector(`[onclick="startGame('${mode}')"]`).classList.add("active")
}

function nextQuestion() {
  clearInterval(timer)

  let a, b, op

  if (mode === "normal") {
    a = rand(1, 20)
    b = rand(1, 20)
    maxTime = 10
  } else {
    a = rand(10, 100)
    b = rand(10, 100)
    maxTime = 5
  }

  const operations = ["+", "-", "*"]
  op = operations[rand(0, 2)]

  currentAnswer = eval(`${a} ${op} ${b}`)
  document.getElementById("question").textContent = `${a} ${op} ${b}`

  time = maxTime
  updateTimerUI()

  answerInput.value = ""
  answerInput.focus()
  resultEl.textContent = ""

  timer = setInterval(() => {
    time--
    updateTimerUI()
    if (time <= 0) endGame()
  }, 1000)
}

function updateTimerUI() {
  const percent = (time / maxTime) * 100
  bar.style.width = percent + "%"
}

function checkAnswer() {
  const userAnswer = Number(answerInput.value)
  if (!mode) return

  if (userAnswer === currentAnswer) {
    score++
    document.getElementById("score").textContent = score
    resultEl.textContent = "Benar!"
    resultEl.className = "correct"
    nextQuestion()
  } else {
    resultEl.textContent = "Salah!"
    resultEl.className = "wrong"
    shakeInput()
  }
}

function shakeInput() {
  answerInput.animate(
    [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }],
    { duration: 200 }
  )
}

function endGame() {
  clearInterval(timer)
  answerInput.disabled = true
  document.getElementById("question").textContent = "Game Over"

  if (score > highScore) {
    highScore = score
    localStorage.setItem("mathHighScore", highScore)
    document.getElementById("high").textContent = highScore
  }
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
