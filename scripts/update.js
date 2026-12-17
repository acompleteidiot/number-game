function bigUpdate() {
    let timeScale = game.numbers.settings.updateInterval.div(1000)
    numberVisual()
    updateVisual()
    numberResource(timeScale)
    derivativeVisual()
    derivativeResource(timeScale)
}

setInterval(bigUpdate, game.numbers.settings.updateInterval);