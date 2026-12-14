formatObject = EternalNotations.Presets.MixedSI;
function setFormat(notation) {
  if (!notation) {
    return EternalNotations.Presets.MixedSI;
  }
}

function formatNumber(number) {
  if (!number) {
    console.warn("you forgot a number dummy");
    return new Decimal(0);
  }
  return formatObject.format(number);
}
