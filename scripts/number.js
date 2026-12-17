function getIncrementButtonValue() {
  let numberToGive = new Decimal(0);

  numberToGive = numberToGive.add(1); // base 1
  if (!game.upgrades.derivative.plult) {
    numberToGive = numberToGive.add(game.numbers.numberTab.plus);
  } else {
    numberToGive = numberToGive.add(game.numbers.numberTab.plus.mul(2));
  }

  numberToGive = numberToGive.mul(game.numbers.numberTab.mult.add(1));

  return numberToGive;
}

function incrementButton() {
  game.numbers.number = game.numbers.number.add(getIncrementButtonValue()); // give the number
}

function purchaseNumUpg(upgrade, returnPrice = false) {
  if (upgrade == 1) {
    let plusPrice = new Decimal(50)
      .add(
        new Decimal(10).mul(
          new Decimal(1.2).pow(game.numbers.numberTab.plus).sub(1),
        ),
      )
      .ceil();
    if (returnPrice) {
      return plusPrice;
    }
    if (game.numbers.number.gte(plusPrice)) {
      game.numbers.numberTab.plus = game.numbers.numberTab.plus.add(1);
      game.numbers.number = game.numbers.number.sub(plusPrice);
    }
  } else if (upgrade == 2) {
    let multPrice = new Decimal(500).mul(
      new Decimal(1.2).pow(game.numbers.numberTab.mult.mul(0.9)).ceil(),
    );
    if (returnPrice) {
      return multPrice;
    }
    if (game.numbers.number.gte(multPrice)) {
      game.numbers.numberTab.mult = game.numbers.numberTab.mult.add(1);
      game.numbers.number = game.numbers.number.sub(multPrice);
    }
  } else if (upgrade == 3) {
    let autoclickPrice = new Decimal("1e4").add(
      new Decimal("1e3").mul(game.numbers.numberTab.autoclick.pow(3)),
    );
    if (returnPrice) {
      return autoclickPrice;
    }
    if (game.numbers.number.gte(autoclickPrice)) {
      game.numbers.numberTab.autoclick =
        game.numbers.numberTab.autoclick.add(1);
      game.numbers.number = game.numbers.number.sub(autoclickPrice);
    }
  }
}

function numberVisual() {
  document.getElementById("plusAmount").textContent = formatNumber(
    game.numbers.numberTab.plus,
  );
  document.getElementById("incrementAmount").textContent = formatNumber(
    getIncrementButtonValue(),
  );
  document.getElementById("plusCost").textContent = formatNumber(
    purchaseNumUpg(1, true),
  );
  document.getElementById("number").textContent = formatNumber(
    game.numbers.number,
  );
  if (game.numbers.numberTab.plus.gte(25)) {
    document.getElementById("multButton").style.display = "block";
    document.getElementById("multAmount").textContent = formatNumber(
      game.numbers.numberTab.mult,
    );
    document.getElementById("multCost").textContent = formatNumber(
      purchaseNumUpg(2, true),
    );
  }
  if (game.numbers.numberTab.mult.gte(5)) {
    document.getElementById("autoclickButton").style.display = "block";
    document.getElementById("autoclickAmount").textContent = formatNumber(
      game.numbers.numberTab.autoclick,
    );
    document.getElementById("autoclickCost").textContent = formatNumber(
      purchaseNumUpg(3, true),
    );
  }
  if (game.upgrades.derivative.plult) {
    document.getElementById("plusGiveAmount").textContent = 2;
  } else {
    document.getElementById("plusGiveAmount").textContent = 1;
  }
  if (numPerSec().gt(0)) {
    document.getElementById("idleNumber").style.display = "block"
    document.getElementById("numberPerSec").textContent = formatNumber(numPerSec())
  }
}

function numPerSec() {
  let addNumber;
  addNumber = getIncrementButtonValue()
    .mul(game.numbers.numberTab.autoclick)
  return addNumber;
}

function numberResource(timeScale) {
  game.numbers.number = game.numbers.number.add(numPerSec().mul(timeScale));
}
