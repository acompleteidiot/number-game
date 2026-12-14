function getIncrementButtonValue() {
  let numberToGive = new Decimal(0);

  numberToGive = numberToGive.add(1); // base 1

  numberToGive = numberToGive.add(game.numbers.numberTab.plus);

  numberToGive = numberToGive.mul(game.numbers.numberTab.mult.add(1));

  return numberToGive;
}

function incrementButton() {
  game.numbers.number = game.numbers.number.add(getIncrementButtonValue()); // give the number
}

function purchasePlus() {
  let plusPrice = new Decimal(50)
    .add(
      new Decimal(10).mul(
        new Decimal(1.2).pow(game.numbers.numberTab.plus).sub(1),
      ),
    )
    .ceil();
  if (game.numbers.number.gte(plusPrice)) {
    game.numbers.numberTab.plus = game.numbers.numberTab.plus.add(1);
    game.numbers.number = game.numbers.number.sub(plusPrice);
  }
}

function purchaseMult() {
  let multPrice = new Decimal(500).mul(
    game.numbers.numberTab.mult.add(1).pow(1.3),
  );
  if (game.numbers.number.gte(multPrice)) {
    game.numbers.numberTab.mult = game.numbers.numberTab.mult.add(1);
    game.numbers.number = game.numbers.number.sub(multPrice);
  }
}

function purchaseAutoclick() {
  let autoclickPrice = new Decimal("1e4").add(
    new Decimal("1e3").mul(game.numbers.numberTab.autoclick.pow(1.4)),
  );
  if (game.numbers.number.gte(autoclickPrice)) {
    game.numbers.numberTab.autoclick = game.numbers.numberTab.autoclick.add(1);
    game.numbers.number = game.numbers.number.sub(autoclickPrice);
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
    new Decimal(50)
      .add(
        new Decimal(10).mul(
          new Decimal(1.2).pow(game.numbers.numberTab.plus).sub(1),
        ),
      )
      .ceil(),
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
      new Decimal(500).mul(game.numbers.numberTab.mult.add(1).pow(2)),
    );
  }
  if (game.numbers.numberTab.mult.gte(5)) {
    document.getElementById("autoclickButton").style.display = "block";
    document.getElementById("autoclickAmount").textContent = formatNumber(
      game.numbers.numberTab.autoclick,
    );
    document.getElementById("autoclickCost").textContent = formatNumber(
      new Decimal("1e4").add(
        new Decimal("1e3").mul(game.numbers.numberTab.autoclick.pow(1.4)),
      ),
    );
  }
}

function numberResource(timeScale) {
  let addNumber;
  addNumber = getIncrementButtonValue()
    .mul(game.numbers.numberTab.autoclick)
    .mul(timeScale);

  game.numbers.number = game.numbers.number.add(addNumber);
}
