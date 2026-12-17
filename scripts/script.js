const root = document.documentElement;

function increment() {
  game.numbers.number = game.numbers.number.add(new Decimal(1));
}

function updateResource() {}

function updateVisual() {
  if (game.style == "dark") {
    root.style.setProperty("--main-color", "white");
    root.style.setProperty("--bg-color", "black");
  } else if (game.style == "light") {
    root.style.setProperty("--bg-color", "white");
    root.style.setProperty("--main-color", "black");
  }

  document.getElementById("currentStyle").textContent = game.style;

  if (game.numbers.numberTab.autoclick.gte(10)) {
    document.getElementById("derivativeButton").style.display = "inline-block";
  }
}

function switchScreen(screen, changeGame = true) {
  let screensDivs = document
    .getElementById("screens")
    .getElementsByTagName("screen");
  for (let i = 0; i < screensDivs.length; i++) {
    screensDivs[i].style.display = "none";
  }
  screensDivs[screen].style.display = "block";
  if (changeGame) game.screen = screen;
}

switchScreen(0);

const styles = ["light", "dark"];

function changeStyle() {
  let curStyle = styles.indexOf(game.style);
  let nextStyle = (curStyle + 1) % styles.length;
  game.style = styles[nextStyle];
}
