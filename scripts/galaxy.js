let info = {};
const api_version = 1;
let cloudsaveInterval;

function sendMessage(content) {
  window.top.postMessage(content, "https://galaxy.click");
}

function cloudsave(data) {
  sendMessage({
    action: "save",
    slot: game.galaxy.slot,
    label: game.galaxy.slotName,
    data: JSON.stringify(data),
  });
}

function cloudload() {
  sendMessage({
    action: "load",
    slot: game.galaxy.slot,
  });
}

window.addEventListener("message", (e) => {
  if (e.origin === "https://galaxy.click") {
    console.log(e.data);
    let galaxyMsg = e.data;
    if (galaxyMsg.type == "info") {
      info.galaxy = galaxyMsg.galaxy;
      info.api_version = galaxyMsg.api_version;
      info.theme_preference = galaxyMsg.theme_preference;
      info.logged_in = galaxyMsg.logged_in;
      if (!game.styleChanged) {
        if (galaxyMsg.theme_preference == "light") {
          game.style = "light";
        } else if (galaxyMsg.theme_preference == "dark") {
          game.style = "dark";
        }
      }
      if (!cloudsaveInterval) {
        cloudsaveInterval = setInterval(cloudsave, 120 * 1000);
      }
    }
    if (info.api_version == api_version) {
      if (galaxyMsg.type == "save_content") {
        console.log("Loading " + galaxyMsg.content + " from string.");
        loadFromString(galaxyMsg.content);
      } else if (galaxyMsg.type == "eval") {
        eval(galaxyMsg.content);
      }
    } else {
      console.warn(
        "Galaxy API disabled due to having conflicting API version!",
      );
    }
  } else {
    console.log(
      "someone just tried to send an unauthorized message (Not galaxy) bro sunset of seven RUNS please",
    );
  }
});
