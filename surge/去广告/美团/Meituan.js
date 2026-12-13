// 美团去广告与精简（Surge 适配维护版 v1.0.0）
// 基于 ZenmoFeiShi/Qx (MT.js) 维护升级：新增隐藏「我的」页钱包卡片（mine_walletV3）与工具栏（mine_serviceV3），支持 Surge 编辑参数开关。
(function () {
  var mtqxUrl = (typeof $request !== "undefined" && $request && $request.url) ? String($request.url) : "";
  var mtqxHideTabs = ["video", "xiaotuan"];
  var mtqxKeepTabs = ["homepage", "mine"];
  var mtqxFeedScenes = ["gwc_feed1_2265", "personalcenter_2154"];
  var mtqxSearchHide = ["EntranceHotwordsV2Hotwords", "EntranceHotwordsV2ContentCard"];

  function mtqxIsObj(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  function toBool(v, def) {
    if (v === undefined || v === null || v === "") return def;
    if (typeof v === "boolean") return v;
    var s = String(v).toLowerCase().trim();
    if (!s || (s.indexOf("{{{") === 0 && s.indexOf("}}}") >= 0)) return def;
    if (s === "true" || s === "1" || s === "yes" || s === "on") return true;
    if (s === "false" || s === "0" || s === "no" || s === "off") return false;
    return def;
  }

  function getArg(name, def) {
    try {
      if (typeof $argument === "undefined" || $argument === null) return def;
      if (typeof $argument === "object" && !Array.isArray($argument) && name in $argument) {
        return toBool($argument[name], def);
      }
      if (typeof $argument === "string") {
        var qs = $argument.split("&");
        for (var i = 0; i < qs.length; i++) {
          var eq = qs[i].indexOf("=");
          if (eq > 0 && qs[i].slice(0, eq).trim() === name) {
            return toBool(decodeURIComponent(qs[i].slice(eq + 1)), def);
          }
        }
      }
    } catch (e) {}
    return def;
  }

  function mtqxTab(obj) {
    var res = obj && obj.data && obj.data.resource;
    if (!mtqxIsObj(res) || !Array.isArray(res.tabArea)) return false;
    var names = res.tabArea.map(function (t) {
      return mtqxIsObj(t) ? t.tabName : "";
    });
    if (!mtqxKeepTabs.every(function (n) { return names.indexOf(n) >= 0; })) return false;
    var kept = res.tabArea.filter(function (t) {
      return !(mtqxIsObj(t) && mtqxHideTabs.indexOf(t.tabName) >= 0);
    });
    if (kept.length === res.tabArea.length) return false;
    res.tabArea = kept;
    return true;
  }

  function mtqxFeed(obj) {
    var m = mtqxUrl.match(/\/lycoris\/scene\/([A-Za-z0-9_]+)/);
    if (!m || mtqxFeedScenes.indexOf(m[1]) < 0) return false;
    if (!mtqxIsObj(obj) || !Array.isArray(obj.data)) return false;
    obj.data = [];
    obj.bottom = true;
    if (!mtqxIsObj(obj.ext)) obj.ext = {};
    obj.ext.forbidByExp = true;
    return true;
  }

  function mtqxMine(obj) {
    if (!mtqxIsObj(obj) || !Array.isArray(obj.children)) return false;
    var hideList = ["mine_cross_recommend"];
    if (getArg("mine_hide_wallet", true)) {
      hideList.push("mine_walletV3", "mine_wallet");
    }
    if (getArg("mine_hide_service", true)) {
      hideList.push("mine_serviceV3", "mine_service");
    }
    var kept = obj.children.filter(function (c) {
      return !(mtqxIsObj(c) && hideList.indexOf(c.name) >= 0);
    });
    if (kept.length === obj.children.length) return false;
    obj.children = kept;
    return true;
  }

  function mtqxDefaultWord(obj) {
    var res = obj && obj.searchIntroduceResponse;
    if (!mtqxIsObj(res)) return false;
    var changed = false;
    var dw = res.defaultWordRes;
    if (mtqxIsObj(dw) && Array.isArray(dw.defaultWordItems) && dw.defaultWordItems.length) {
      dw.defaultWordItems = [];
      changed = true;
    }
    if (Array.isArray(res.HotWordInfos) && res.HotWordInfos.length) {
      res.HotWordInfos = [];
      changed = true;
    }
    return changed;
  }

  function mtqxHotRecommend(obj) {
    var d = obj && obj.data;
    if (!mtqxIsObj(d) || !Array.isArray(d.segmentsV2)) return false;
    var changed = false;
    var kept = [];
    d.segmentsV2.forEach(function (s) {
      if (!mtqxIsObj(s) || !Array.isArray(s.hotwordSegments)) {
        kept.push(s);
        return;
      }
      var hs = s.hotwordSegments.filter(function (h) {
        return !(mtqxIsObj(h) && mtqxSearchHide.indexOf(h.pageName) >= 0);
      });
      if (hs.length === s.hotwordSegments.length) {
        kept.push(s);
        return;
      }
      changed = true;
      if (hs.length) {
        s.hotwordSegments = hs;
        kept.push(s);
      }
    });
    if (changed) d.segmentsV2 = kept;
    var b = d.aiSearchBubble;
    if (mtqxIsObj(b) && Array.isArray(b.bubbleTexts) && b.bubbleTexts.length) {
      b.bubbleTexts = [];
      changed = true;
    }
    return changed;
  }

  function mtqxAiSkill(obj) {
    if (!mtqxIsObj(obj) || typeof obj.data !== "string") return false;
    var d = JSON.parse(obj.data);
    if (!mtqxIsObj(d) || !mtqxIsObj(d.skills) || !Object.keys(d.skills).length) return false;
    d.skills = {};
    obj.data = JSON.stringify(d);
    return true;
  }

  function mtqxClearArea(root, key) {
    var holders = [root, root && root.data];
    var changed = false;
    holders.forEach(function (h) {
      if (!mtqxIsObj(h)) return;
      [h.resourcesMap, h.resource].forEach(function (r) {
        if (mtqxIsObj(r) && Array.isArray(r[key]) && r[key].length) {
          r[key] = [];
          changed = true;
        }
      });
    });
    return changed;
  }

  var body = (typeof $response !== "undefined" && $response && typeof $response.body === "string") ? $response.body : "";
  if (!body) {
    $done({});
    return;
  }

  var obj;
  try {
    obj = JSON.parse(body);
  } catch (e) {
    $done({});
    return;
  }

  var changed = false;
  try {
    if (/\/aggroup\/indexTab/.test(mtqxUrl)) changed = mtqxTab(obj);
    else if (/\/lycoris\/scene\//.test(mtqxUrl)) changed = mtqxFeed(obj);
    else if (/\/usercenter\/display/.test(mtqxUrl)) changed = mtqxMine(obj);
    else if (/\/searchpage\/defaultword/.test(mtqxUrl)) changed = mtqxDefaultWord(obj);
    else if (/\/searchpage\/hotword\/city\/divide\/hotrecommend\//.test(mtqxUrl)) changed = mtqxHotRecommend(obj);
    else if (/\/assistant\/getAppClientHornConfig/.test(mtqxUrl)) changed = mtqxAiSkill(obj);
    else if (/\/mop\/entry\/shoppingCartEntry/.test(mtqxUrl)) changed = mtqxClearArea(obj, "topBannerArea");
    else if (/\/entryModule\/startupPicture/.test(mtqxUrl)) changed = mtqxClearArea(obj, "startupPicArea");
  } catch (e) {
    changed = false;
  }

  if (changed) $done({ body: JSON.stringify(obj) });
  else $done({});
})();
