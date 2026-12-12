// v1.1.2：支持数字选择客户端（0=Telegram，1=Petergram，2~8=其他客户端，并兼容英文名大小写不敏感）；仅处理 HTTP GET，保留路径与 /s/ 透传，严格参数白名单，所有分支统一 $done()。
(function () {
  var SCHEMES = {
    "1": "petergram",
    "2": "na",
    "3": "sg",
    "4": "turrit",
    "5": "ime",
    "6": "ng",
    "7": "lingo",
    "8": "regram",
    petergram: "petergram",
    nagram: "na",
    swiftgram: "sg",
    turrit: "turrit",
    ime: "ime",
    nicegram: "ng",
    lingogram: "lingo",
    regram: "regram",
  };

  var RESERVED_PATHS = {
    a: true,
    addemoji: true,
    addlist: true,
    addstickers: true,
    addtheme: true,
    android: true,
    api: true,
    apps: true,
    auth: true,
    bg: true,
    blog: true,
    bot: true,
    bots: true,
    bugs: true,
    c: true,
    confirmphone: true,
    contact: true,
    contest: true,
    core: true,
    desktop: true,
    dl: true,
    el: true,
    evolution: true,
    faq: true,
    fragment: true,
    giftcode: true,
    invoice: true,
    ios: true,
    iv: true,
    jobs: true,
    joinchat: true,
    k: true,
    login: true,
    m: true,
    macos: true,
    moderation: true,
    nft: true,
    oauth: true,
    passport: true,
    premium: true,
    press: true,
    privacy: true,
    proxy: true,
    s: true,
    setlanguage: true,
    share: true,
    socks: true,
    stars: true,
    support: true,
    tdesktop: true,
    terms: true,
    tos: true,
    translations: true,
    verify: true,
    wallet: true,
    web: true,
    weba: true,
    webk: true,
    z: true,
  };

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function encode(value) {
    return encodeURIComponent(value || "");
  }

  function encodeAdmin(value) {
    return encodeURIComponent(value).replace(/%20/g, "+");
  }

  function safeDecodeForm(value) {
    try {
      return decodeURIComponent(value.replace(/\+/g, " "));
    } catch (_) {
      return null;
    }
  }

  function parseQueryPairs(query) {
    if (!query) return [];
    var parts = query.split("&");
    var pairs = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part) continue;
      var eq = part.indexOf("=");
      var rawKey = eq === -1 ? part : part.slice(0, eq);
      var rawVal = eq === -1 ? "" : part.slice(eq + 1);
      var key = safeDecodeForm(rawKey);
      var val = safeDecodeForm(rawVal);
      if (key === null || val === null || !key) return null;
      pairs.push({ key: key, value: val, hasValue: eq !== -1 });
    }
    return pairs;
  }

  function parseShareQuery(query) {
    var pairs = parseQueryPairs(query);
    if (!pairs) return null;
    var values = Object.create(null);
    for (var i = 0; i < pairs.length; i++) {
      var item = pairs[i];
      var key = item.key;
      var keyLower = key.toLowerCase();
      if (keyLower.indexOf("utm_") === 0) continue;
      if (key !== "url" && key !== "text") return null;
      if (hasOwn(values, key)) return null;
      values[key] = item.value;
    }
    return values;
  }

  function buildPhoneQuery(query) {
    var pairs = parseQueryPairs(query);
    if (!pairs) return null;
    if (pairs.length === 0) return "";
    if (pairs.length > 1) return null;
    var item = pairs[0];
    if (item.key !== "text" || !item.hasValue || !item.value) return null;
    return "&text=" + encode(item.value);
  }

  function buildUsernameQuery(query) {
    var pairs = parseQueryPairs(query);
    if (!pairs) return null;
    if (pairs.length === 0) return "";

    var map = Object.create(null);
    for (var i = 0; i < pairs.length; i++) {
      var item = pairs[i];
      var key = item.key;
      if (
        key !== "start" &&
        key !== "startapp" &&
        key !== "startgroup" &&
        key !== "startchannel" &&
        key !== "admin"
      ) {
        return null;
      }
      if (hasOwn(map, key)) return null;
      map[key] = item;
    }

    var hasStart = hasOwn(map, "start");
    var hasStartApp = hasOwn(map, "startapp");
    var hasStartGroup = hasOwn(map, "startgroup");
    var hasStartChannel = hasOwn(map, "startchannel");
    var hasAdmin = hasOwn(map, "admin");

    var primaryCount =
      (hasStart ? 1 : 0) +
      (hasStartApp ? 1 : 0) +
      (hasStartGroup ? 1 : 0) +
      (hasStartChannel ? 1 : 0);

    if (primaryCount !== 1) return null;

    if (hasStart) {
      if (hasAdmin || !map.start.hasValue || !map.start.value) return null;
      return "&start=" + encode(map.start.value);
    }

    if (hasStartApp) {
      if (hasAdmin) return null;
      return map.startapp.value ? "&startapp=" + encode(map.startapp.value) : "&startapp";
    }

    var result = "";
    if (hasStartGroup) {
      result += map.startgroup.value
        ? "&startgroup=" + encode(map.startgroup.value)
        : "&startgroup";
    } else if (hasStartChannel) {
      result += map.startchannel.value
        ? "&startchannel=" + encode(map.startchannel.value)
        : "&startchannel";
    }

    if (hasAdmin) {
      var adminVal = map.admin.value;
      if (!map.admin.hasValue || !/^[A-Za-z0-9_]+(?: [A-Za-z0-9_]+)*$/.test(adminVal)) {
        return null;
      }
      result += "&admin=" + encodeAdmin(adminVal);
    }

    return result;
  }

  function buildPostQuery(query) {
    var pairs = parseQueryPairs(query);
    if (!pairs) return null;
    if (pairs.length === 0) return "";

    var map = Object.create(null);
    for (var i = 0; i < pairs.length; i++) {
      var item = pairs[i];
      var key = item.key;
      if (key !== "single" && key !== "comment") return null;
      if (hasOwn(map, key)) return null;
      map[key] = item;
    }

    var result = "";
    if (hasOwn(map, "comment")) {
      if (!map.comment.hasValue || !/^[1-9]\d*$/.test(map.comment.value)) return null;
      result += "&comment=" + map.comment.value;
    }
    if (hasOwn(map, "single")) {
      if (
        map.single.hasValue &&
        map.single.value !== "" &&
        map.single.value !== "1" &&
        map.single.value !== "true"
      ) {
        return null;
      }
      result += "&single";
    }
    return result;
  }

  function redirect() {
    if (typeof $request !== "object" || !$request || typeof $request.url !== "string") {
      return {};
    }

    var method = typeof $request.method === "string" ? $request.method.toUpperCase() : "";
    if (method !== "GET") {
      return {};
    }

    var client = (typeof $argument === "string" ? $argument : "0").trim().toLowerCase();
    var scheme = hasOwn(SCHEMES, client) ? SCHEMES[client] : null;
    if (!scheme) {
      return {};
    }

    var match = $request.url.match(
      /^https?:\/\/(?:t\.me|telegram\.me)\/([^?#]+)(?:\?([^#]*))?(?:#.*)?$/i
    );
    if (!match) {
      return {};
    }

    var rawPath = match[1].replace(/\/$/, "");
    if (!rawPath) {
      return {};
    }
    var path = rawPath.split("/");
    for (var i = 0; i < path.length; i++) {
      if (!path[i]) return {};
    }

    var firstLower = path[0].toLowerCase();
    if (firstLower === "s") {
      return {};
    }

    var query = match[2] || "";
    var location = "";

    if (path.length === 1 && path[0].charAt(0) === "+") {
      var body = path[0].slice(1);
      if (/^\d+$/.test(body)) {
        if (/^\d{7,15}$/.test(body)) {
          var phoneSuffix = buildPhoneQuery(query);
          if (phoneSuffix !== null) {
            location = scheme + "://resolve?phone=" + encode(body) + phoneSuffix;
          }
        }
      } else if (/^[A-Za-z0-9_-]{8,64}$/.test(body)) {
        var invitePairs = parseQueryPairs(query);
        if (invitePairs && invitePairs.length === 0) {
          location = scheme + "://join?invite=" + encode(body);
        }
      }
    } else if (path.length === 2 && firstLower === "joinchat") {
      if (/^[A-Za-z0-9_-]{8,64}$/.test(path[1]) && !/^\d+$/.test(path[1])) {
        var joinPairs = parseQueryPairs(query);
        if (joinPairs && joinPairs.length === 0) {
          location = scheme + "://join?invite=" + encode(path[1]);
        }
      }
    } else if (path.length === 2 && firstLower === "addstickers") {
      if (/^[A-Za-z0-9_]{1,64}$/.test(path[1])) {
        var stickerPairs = parseQueryPairs(query);
        if (stickerPairs && stickerPairs.length === 0) {
          location = scheme + "://addstickers?set=" + encode(path[1]);
        }
      }
    } else if (path.length === 2 && firstLower === "share" && path[1].toLowerCase() === "url") {
      var values = parseShareQuery(query);
      if (values && values.url) {
        location = scheme + "://msg_url?url=" + encode(values.url);
        if (values.text) {
          location += "&text=" + encode(values.text);
        }
      }
    } else if (!hasOwn(RESERVED_PATHS, firstLower)) {
      if (path.length === 1 && /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(path[0])) {
        var userSuffix = buildUsernameQuery(query);
        if (userSuffix !== null) {
          location = scheme + "://resolve?domain=" + encode(path[0]) + userSuffix;
        }
      } else if (
        path.length === 2 &&
        /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(path[0]) &&
        /^[1-9]\d*$/.test(path[1])
      ) {
        var postSuffix = buildPostQuery(query);
        if (postSuffix !== null) {
          location = scheme + "://resolve?domain=" + encode(path[0]) + "&post=" + path[1] + postSuffix;
        }
      }
    }

    if (!location) {
      return {};
    }

    return {
      response: {
        status: 302,
        headers: {
          Location: location,
          "Cache-Control": "no-store, no-cache",
        },
        body: "",
      },
    };
  }

  var result = {};
  try {
    result = redirect() || {};
  } catch (_) {
    result = {};
  }
  $done(result);
})();
