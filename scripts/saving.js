let game = {};
const defaultGame = {
  numbers: {
    settings: {
      updateInterval: new Decimal(10),
    },
    numberTab: {
      plus: new Decimal(0),
      mult: new Decimal(0),
      autoclick: new Decimal(0),
    },
    number: new Decimal(0),
  },
  galaxy: {
    slot: 0,
    slotName: "autosave",
  },
  style: "light",
  screen: 0,
  styleChanged: false,
  timeSaved: new Decimal(0),
};

function reset() {
  game = defaultGame;
}

function resetButton() {
  reset();
  game.timeSaved = Date.now();
  localStorage.setItem("save", JSON.stringify(game));
  window.location.reload();
}

function save() {
  game.timeSaved = Date.now();
  localStorage.setItem("save", JSON.stringify(game));
}

function dictToDecimal(dict) {
  let keys = Object.keys(dict);

  for (let i = 0; i < keys.length; i++) {
    let currentKey = keys[i];

    if (!dict[currentKey]) continue;

    if (typeof dict[currentKey] == "object") {
      dictToDecimal(dict[currentKey]);
    }

    if (
      typeof dict[currentKey] == "number" ||
      typeof dict[currentKey] == "string" ||
      typeof dict[currentKey] == "bigint"
    ) {
      console.log("Making " + currentKey + " a decimal...");
      dict[currentKey] = new Decimal(dict[currentKey]);
    }
  }
}



function settleUpdates(dict, settleTo) {
  let keys = Object.keys(settleTo);

  for (let i = 0; i < keys.length; i++) {
    let currentKey = keys[i];

    if (!settleTo[currentKey]) continue;

    if (!dict[currentKey]) {
      dict[currentKey] = settleTo[currentKey];
      continue;
    }

    if (dict[currentKey] == settleTo[currentKey]) continue;

    if (typeof dict[currentKey] == "object") {
      settleUpdates(dict[currentKey], settleTo[currentKey]);
    }
  }
}

function load() {
  // okay this one kinda gonna sucl
  reset();
  let loadgame = JSON.parse(localStorage.getItem("save"));
  if (!loadgame) return;
  console.log(loadgame);
  game = loadgame;
  dictToDecimal(game.numbers);
  settleUpdates(game, defaultGame);
}

load();

function loadFromString(string) {
  console.log(string);
  let loadgame;
  reset();
  if (typeof string == "string" && string.charAt(0) == "{") {
    // char at??? chara t????????????????????? OH MY GOD look upon my perfect genocide there is not a shred of good left inside
    loadgame = string;
  } else if (typeof string == "string") {
    loadgame = atob(string);
  } else return;
  loadgame = JSON.parse(loadgame);
  if (!loadgame) return;
  console.log(loadgame);
  game = loadgame;
  dictToDecimal(game.numbers);
  settleUpdates(game, defaultGame);
}

setInterval(save, 30 * 1000);
