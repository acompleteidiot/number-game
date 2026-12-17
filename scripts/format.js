formatObject = "numberDefault";
function setFormat(notation) {
  if (!notation) {
    formatObject = "numberDefault";
  }
}

function formatNumber(number) {
  if (!number) {
    console.warn("you forgot a number dummy");
    return new Decimal(0);
  }
  if ((formatObject = "numberDefault")) {
    if (number.gte("1e6")) {
      return EternalNotations.Presets.Scientific.format(number);
    } else {
      return EternalNotations.Presets.Default.format(number);
    }
  }
  return formatObject.format(number);
}
