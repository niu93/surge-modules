/**
 * 淘宝闪购（eleme 独立 App 12.11.68）防绕过脚本 v0.1.0
 * 作用：精准拦截 appkey=24894833 的阿里 AMDC 策略下发请求（兼容 Query 与 POST Body），
 *       迫使客户端放弃 TNET/SPDY 直连 IP，回退至标准 HTTPS 以支持 Surge MITM 抓包与去广告。
 *       对其他阿里系 App（如淘宝 21380790、盒马等）原样放行，零误伤。
 */
(() => {
  const TARGET_APPKEY = "24894833";
  let doneCalled = false;
  const finish = (val) => {
    if (doneCalled) return;
    doneCalled = true;
    $done(val);
  };

  const decodePart = (s) => {
    try {
      return decodeURIComponent(s.replace(/\+/g, " "));
    } catch (_) {
      return s;
    }
  };

  const hitAppkey = (raw) => {
    if (typeof raw !== "string") return false;
    const trimmed = raw.trim();
    if (!trimmed) return false;
    return trimmed.split("&").some((kv) => {
      const i = kv.indexOf("=");
      if (i < 0) return false;
      const k = decodePart(kv.slice(0, i)).trim().toLowerCase();
      const v = decodePart(kv.slice(i + 1)).trim();
      return k === "appkey" && v === TARGET_APPKEY;
    });
  };

  const extractBodyText = (body) => {
    if (typeof body === "string") return body;
    if (body && typeof body === "object" && typeof TextDecoder === "function") {
      try {
        return new TextDecoder("utf-8").decode(body);
      } catch (_) {
        return "";
      }
    }
    return "";
  };

  try {
    const req = typeof $request === "object" && $request !== null ? $request : {};
    const url = typeof req.url === "string" ? req.url : "";
    const queryIdx = url.indexOf("?");
    const query = queryIdx >= 0 ? url.slice(queryIdx + 1) : "";
    const body = extractBodyText(req.body);

    if (hitAppkey(query) || hitAppkey(body)) {
      console.log("[TaobaoShangou] Blocked AMDC (appkey=24894833): " + url);
      finish({
        response: {
          status: 404,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
          body: ""
        }
      });
      return;
    }
  } catch (e) {
    console.log("[TaobaoShangou] AMDC script error (pass-through): " + e);
  }

  finish({});
})();
