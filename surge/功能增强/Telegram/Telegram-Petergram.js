// v1.0.1：异常分享参数透传，所有分支统一结束。
(function () {
function redirect() {
function encode(value) {
  return encodeURIComponent(value || "");
}

function shareValues(query) {
  var values = Object.create(null);
  var parts = query.split("&");
  for (var i = 0; i < parts.length; i++) {
    var pair = parts[i].split("=");
    var key = decodeURIComponent((pair.shift() || "").replace(/\+/g, " "));
    if ((key !== "url" && key !== "text") || Object.prototype.hasOwnProperty.call(values, key)) return null;
    values[key] = decodeURIComponent(pair.join("=").replace(/\+/g, " "));
  }
  return values;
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

var client = (typeof $argument === "string" ? $argument : "Telegram").trim();
var scheme = Object.prototype.hasOwnProperty.call(schemes, client) ? schemes[client] : null;
if (!scheme) {
  return {};
} else {
  var match = $request.url.match(/^https?:\/\/(?:t\.me|telegram\.me)\/([^?#]+)(?:\?([^#]*))?/i);
  if (!match) {
    return {};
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
      var values = shareValues(query);
      if (values && values.url) {
        location = scheme + "://msg_url?url=" + encode(values.url) + "&text=" + encode(values.text);
      }
    } else if (path.length === 1 && /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(path[0]) && !query) {
      location = scheme + "://resolve?domain=" + encode(path[0]);
    } else if (path.length === 2 && /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(path[0]) && /^\d+$/.test(path[1]) && !query) {
      location = scheme + "://resolve?domain=" + encode(path[0]) + "&post=" + path[1];
    }

    if (!location) {
      return {};
    } else {
      return {
        response: {
          status: 302,
          headers: { Location: location, "Cache-Control": "no-store, no-cache" },
          body: "",
        },
      };
    }
  }
}

}
var result = {};
try { result = redirect(); } catch (_) {}
$done(result);
})();
