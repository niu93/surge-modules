function encode(value) {
  return encodeURIComponent(value || "");
}

function queryValue(query, key) {
  var parts = (query || "").split("&");
  for (var i = 0; i < parts.length; i++) {
    var pair = parts[i].split("=");
    if (decodeURIComponent(pair[0] || "") === key) {
      return decodeURIComponent((pair.slice(1).join("=") || "").replace(/\+/g, " "));
    }
  }
  return "";
}

var schemes = {
  Nagram: "na",
  Swiftgram: "sg",
  Turrit: "turrit",
  iMe: "ime",
  Nicegram: "ng",
  Lingogram: "lingo",
  Regram: "regram",
  Petergram: "petergram",
};

var client = ($argument || "Telegram").trim();
var scheme = schemes[client];
if (!scheme) {
  $done({});
} else {
  var match = $request.url.match(/^https?:\/\/(?:t\.me|telegram\.me)\/([^?#]+)(?:\?([^#]*))?/i);
  if (!match) {
    $done({});
  } else {
    var path = match[1].split("/").filter(Boolean);
    if (path[0] === "s") path = path.slice(1);
    var query = match[2] || "";
    var location = "";

    if (path.length === 1 && /^\+[A-Za-z0-9_-]+$/.test(path[0])) {
      location = scheme + "://join?invite=" + encode(path[0].slice(1));
    } else if (path.length === 2 && path[0] === "joinchat" && /^[A-Za-z0-9_-]+$/.test(path[1])) {
      location = scheme + "://join?invite=" + encode(path[1]);
    } else if (path.length === 2 && path[0] === "addstickers" && /^[A-Za-z0-9_]+$/.test(path[1])) {
      location = scheme + "://addstickers?set=" + encode(path[1]);
    } else if (path.length === 2 && path[0] === "share" && path[1] === "url") {
      var shareUrl = queryValue(query, "url");
      if (shareUrl) {
        location = scheme + "://msg_url?url=" + encode(shareUrl) + "&text=" + encode(queryValue(query, "text"));
      }
    } else if (path.length === 1 && /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(path[0]) && !query) {
      location = scheme + "://resolve?domain=" + encode(path[0]);
    } else if (path.length === 2 && /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(path[0]) && /^\d+$/.test(path[1]) && !query) {
      location = scheme + "://resolve?domain=" + encode(path[0]) + "&post=" + path[1];
    }

    if (!location) {
      $done({});
    } else {
      $done({
        response: {
          status: 302,
          headers: { Location: location, "Cache-Control": "no-store, no-cache" },
          body: "",
        },
      });
    }
  }
}
