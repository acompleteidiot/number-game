function derivativeVisual() {
    document.getElementById("derivativeAmount").textContent = formatNumber(game.numbers.derivativeTab.derivative)
    document.getElementById("derivativePowerAmount").textContent = formatNumber(game.numbers.derivativeTab.derivativePower)
    document.getElementById("nextDerivative").textContent = formatNumber(
        new Decimal(294.5).pow(game.numbers.derivativeTab.derivative.add(1).add(3.5).root(1.68))
    )
    if (game.upgrades.derivative.plult) {
        document.getElementById("plultPrice").textContent = "purchased."
    } else {
        document.getElementById("plultPrice").textContent = "100 derivative power."
    }
}

function derivativeResource(timeScale) {
    let possibleNewDerivative = ((game.numbers.number.log(294.5)).pow(1.68)).sub(3.5).floor()
    if (possibleNewDerivative.gt(game.numbers.derivativeTab.derivative)) {
        game.numbers.derivativeTab.derivative = possibleNewDerivative
    }
    let addDerivPower = new Decimal(0)
    addDerivPower = addDerivPower.add(game.numbers.derivativeTab.derivative.pow(1.5).mul(timeScale))
    game.numbers.derivativeTab.derivativePower = game.numbers.derivativeTab.derivativePower.add(addDerivPower) 
}

function buyDerivUpg(upgrade) {
    if (upgrade == 1) {
        if (game.numbers.derivativeTab.derivativePower.gte(100)) {
            game.upgrades.derivative.plult = true
            game.numbers.derivativeTab.derivativePower = game.numbers.derivativeTab.derivativePower.sub(100)
        }
    }
}