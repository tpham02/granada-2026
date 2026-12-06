/* Granada 2026 — daily trip planner */
(() => {
  "use strict";

  const TZ = "Europe/Madrid";
  const BOSTON_OFFSET = -6; // hours, December (both on standard time)
  const WORK_START = 15, WORK_END = 23; // Spain time = 9:00–17:00 Boston
  const KEY = "granada2026.v1";

  /* ───────── storage ───────── */
  const S = Object.assign({ choices: {}, packed: {}, todos: {}, lastSeen: "", priv: {} }, safeParse(localStorage.getItem(KEY)));
  function safeParse(s) { try { return JSON.parse(s) || {}; } catch { return {}; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(S)); }

  /* ───────── language (English / Tiếng Việt) ───────── */
  let LANG = S.lang === "vi" ? "vi" : "en";
  const UI_VI = {
    "Today": "Hôm nay", "Places": "Địa điểm", "Food & Buy": "Ăn & Mua", "Phrases": "Câu nói", "Info": "Thông tin",
    "🔁 Flexible": "🔁 Linh hoạt", "🎟️ Ticket · keep": "🎟️ Có vé · giữ nguyên", "✈️ Flight": "✈️ Chuyến bay", "📌 Fixed": "📌 Cố định", "💼 Thảo works": "💼 Thảo làm việc",
    "Now": "Bây giờ", "✓ Following the plan": "✓ Theo kế hoạch", "See other ideas": "Xem ý tưởng khác", "Back to plan": "Về kế hoạch gốc",
    "✓ Follow plan": "✓ Theo kế hoạch", "🔒 Booked with a ticket — keep this time": "🔒 Đã có vé — giữ đúng giờ này", "Open booking ↗": "Mở trang đặt chỗ ↗",
    "🚕 Show address to taxi": "🚕 Đưa địa chỉ cho taxi", "🗺️ Maps": "🗺️ Bản đồ", "📄 My documents": "📄 Giấy tờ của tôi",
    "💼 During Thảo's work hours — Ba Mẹ can go, or move a meeting.": "💼 Trùng giờ Thảo làm việc — Ba Mẹ có thể đi, hoặc dời cuộc họp.",
    "Times are Spain time · Boston time shown underneath": "Giờ Tây Ban Nha · giờ Boston ghi bên dưới",
    "Original plan": "Kế hoạch gốc", "Easy": "Nhẹ nhàng", "Some walking": "Đi bộ một chút", "Full day": "Cả ngày", "⚠️ Closed this day": "⚠️ Ngày này đóng cửa",
    "✓ Current choice": "✓ Đang chọn", "Choose this": "Chọn cái này", "Choose what to do": "Chọn việc để làm",
    "🫒 Free tapa with each drink": "🫒 Tặng tapas theo mỗi ly", "🍢 Tapas to order": "🍢 Tapas gọi riêng (trả tiền)", "🍽️ No tapas · meals/café": "🍽️ Không có tapas · bữa ăn/cà phê",
    "Map": "Bản đồ", "Order:": "Nên gọi:", "Hours:": "Giờ mở:", "Photo: Wikimedia": "Ảnh: Wikimedia",
    "🚕 Taxi card": "🚕 Thẻ taxi", "Visiting": "Tham quan", "Lịch sử · History": "Lịch sử", "Eat nearby": "Ăn gần đây",
    "🫒 = order a drink and a free tapa comes with it. ": "🫒 = gọi đồ uống là được tặng kèm tapas. ", "Opening hours change — check Maps before going.": "Giờ mở cửa hay thay đổi — xem Bản đồ trước khi đi.",
    "Try here": "Nên thử", "Buy here": "Nên mua", "Shops nearby": "Cửa hàng gần đây", "Open in Google Maps ↗": "Mở trong Google Maps ↗",
    "Where to try it": "Ăn ở đâu", "Show to the waiter": "Đưa cho người phục vụ", "Show to waiter": "Đưa người phục vụ", "Done": "Xong",
    "Add the Airbnb address first": "Hãy nhập địa chỉ Airbnb trước", "Today's plan": "Kế hoạch hôm nay", "Coming up": "Sắp tới",
    "✓ Follow today's plan": "✓ Theo kế hoạch hôm nay", "Let me look at other ideas": "Để tôi xem ý tưởng khác", "Let's go": "Đi thôi",
    "Granada": "Granada", "Day trips": "Đi chơi xa trong ngày", "On the road": "Trên đường đi", "Madrid": "Madrid",
    "Search in Spanish, English or Vietnamese": "Tìm bằng tiếng Tây Ban Nha, Anh hoặc Việt",
    "🫒 Tapas bars": "🫒 Quán tapas", "🍤 Dishes": "🍤 Món ăn", "🍩 Sweets": "🍩 Đồ ngọt", "🍷 Drinks": "🍷 Đồ uống", "🚫 No lamb": "🚫 Không thịt cừu", "🛍️ Souvenirs": "🛍️ Quà lưu niệm", "🛒 Shops": "🛒 Cửa hàng",
    "🐑 No lamb — watch for these words on menus": "🐑 Không ăn thịt cừu — để ý những chữ này trong thực đơn", "Ask the waiter": "Hỏi người phục vụ",
    "Safe bets: pork (cerdo), ham (jamón), chicken (pollo), beef (ternera), fish (pescado), seafood (marisco). \"Queso manchego\" is sheep's-milk cheese, not meat.": "Món an toàn: thịt heo (cerdo), giăm bông (jamón), gà (pollo), bò (ternera), cá (pescado), hải sản (marisco). \"Queso manchego\" là phô mai sữa cừu, không phải thịt.",
    "Restaurants, cafés and tea houses without tapas are listed on each place's page.": "Nhà hàng, quán cà phê và quán trà không có tapas được ghi trong trang của từng địa điểm.",
    "Hours are from guides and store listings and change, especially in December. Check Maps before you go.": "Giờ mở cửa lấy từ sách hướng dẫn và danh bạ cửa hàng, có thể thay đổi, nhất là tháng 12. Xem Bản đồ trước khi đi.",
    "Free tapa with every drink": "Mỗi ly đồ uống kèm tapas", "🔊 tap to hear": "🔊 bấm để nghe",
    "Tap 🔊 to hear it in Spanish. Tap the text to show it full screen.": "Bấm 🔊 để nghe tiếng Tây Ban Nha. Bấm vào chữ để hiện toàn màn hình.",
    "Basics": "Cơ bản", "Getting around": "Đi lại", "Help": "Khi cần giúp", "Restaurant": "Nhà hàng",
    "Trip info": "Thông tin chuyến đi", "Tickets, bookings, insurance. Saved only on this phone (not on the website) and they open without internet.": "Vé, giấy đặt chỗ, bảo hiểm. Chỉ lưu trên điện thoại này (không có trên trang web) và mở được khi không có mạng.",
    "＋ Add PDF or photo": "＋ Thêm PDF hoặc ảnh", "🔒 My private details": "🔒 Thông tin riêng", "Saved only on this phone, not on the website. Type them once on each phone.": "Chỉ lưu trên điện thoại này, không có trên trang web. Mỗi điện thoại nhập một lần.",
    "address": "— địa chỉ", "Street, number, postcode, Granada": "Đường, số nhà, mã bưu chính, Granada", "✈️ Flight numbers & bookings": "✈️ Số hiệu chuyến bay & mã đặt chỗ",
    "e.g. flight numbers, car rental booking": "vd. số hiệu chuyến bay, mã thuê xe", "Save": "Lưu", "✈️ Flights": "✈️ Chuyến bay", "Wed 9 Dec, 20:30": "Thứ Tư 9/12, 20:30",
    "Booking page ↗": "Trang đặt vé ↗", "💡 Good to know": "💡 Nên biết", "🧳 To bring": "🧳 Cần mang theo", "📷 Photos offline": "📷 Ảnh khi không có mạng",
    "Photos load from Wikimedia. Tap once on Wi-Fi so every photo works without signal.": "Ảnh tải từ Wikimedia. Bấm một lần khi có Wi-Fi để xem được ảnh cả khi mất sóng.",
    "Save all photos for offline": "Lưu tất cả ảnh để xem offline", "⏰ Morning reminder": "⏰ Nhắc nhở buổi sáng",
    "↺ Reset": "↺ Đặt lại", "Clear all \"Follow plan / Other ideas\" choices.": "Xóa mọi lựa chọn \"Theo kế hoạch / Ý tưởng khác\".", "Reset my choices": "Xóa lựa chọn của tôi", "Show today's popup": "Hiện bảng kế hoạch hôm nay",
    "Restaurant info is from travel guides and can change. Photos: Wikipedia / Wikimedia Commons (CC licenses).": "Thông tin nhà hàng lấy từ sách hướng dẫn du lịch và có thể thay đổi. Ảnh: Wikipedia / Wikimedia Commons (giấy phép CC).",
    "Couldn't save — try again on Wi-Fi": "Không lưu được — thử lại khi có Wi-Fi", "Plan updated": "Đã cập nhật kế hoạch", "✓ Today's plan set": "✓ Đã chọn kế hoạch hôm nay",
    "Removed": "Đã xóa", "Name this document": "Đặt tên cho giấy tờ này", "Clear all your plan choices?": "Xóa mọi lựa chọn kế hoạch?", "Choices cleared": "Đã xóa lựa chọn",
    "✓ Saved on this phone": "✓ Đã lưu trên điện thoại này", "Only PDFs and photos can be added": "Chỉ thêm được PDF và ảnh", "No documents yet.": "Chưa có giấy tờ nào.",
    "tap to open": "bấm để mở", "My documents": "Giấy tờ của tôi", "Add or remove documents in the Info tab.": "Thêm hoặc xóa giấy tờ ở mục Thông tin.",
    "Opening…": "Đang mở…", "Couldn't open this PDF.": "Không mở được tệp PDF này.", "Speech isn't available on this device": "Thiết bị này không đọc được", "Do it here": "Làm ngày này", "🏠 Backup plan — local, no driving": "🏠 Kế hoạch dự phòng — ở gần, không lái xe", "Use this plan": "Chọn kế hoạch này"
  };
  const T = s => (LANG === "vi" && UI_VI[s] != null ? UI_VI[s] : s);
  const LOC = () => (LANG === "vi" ? "vi-VN" : "en-US");
  const tagT = t => (LANG === "vi" && typeof VI_TAGS !== "undefined" && VI_TAGS[t]) || t;
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const TF = {
    tripStarts: n => LANG === "vi" ? `Còn <b>${n} ngày</b> nữa là đến chuyến đi.` : `Trip starts in <b>${plural(n, "day")}</b>.`,
    tripStartsPlain: n => LANG === "vi" ? `Còn ${n} ngày nữa là đi` : `Trip starts in ${plural(n, "day")}`,
    planFor: i => LANG === "vi" ? ` Đây là kế hoạch Ngày ${i}.` : ` Here's the plan for Day ${i}.`,
    work: () => LANG === "vi" ? `Ngày làm việc giờ Boston của Thảo: <b>15:00–23:00</b> giờ ở đây (9 giờ sáng–5 giờ chiều Boston). Buổi tối giữ nhẹ nhàng và gần nhà.` : `Thảo's Boston workday: <b>15:00–23:00</b> here (9 AM–5 PM Boston). Evenings are kept easy and close to home.`,
    todo: t => (LANG === "vi" ? "Việc cần làm: " : "To do: ") + t,
    day: i => (LANG === "vi" ? "Ngày " : "Day ") + i,
    today: () => (LANG === "vi" ? " · Hôm nay" : " · Today"),
    changed: t => (LANG === "vi" ? "↺ Đã đổi từ: " : "↺ Changed from: ") + t,
    otherIdeas: n => (LANG === "vi" ? `Ý tưởng khác (${n})` : `Other ideas (${n})`),
    backupFrom: d => LANG === "vi" ? `📌 Dự phòng — bị bỏ ngày ${d}` : `📌 Backup — skipped on ${d}`,
    savedFor: d => LANG === "vi" ? `📌 Kế hoạch gốc đã chuyển thành dự phòng cho ngày ${d}` : `📌 The original plan is now a backup on ${d}`,
    movedToast: (t, d) => LANG === "vi" ? `📌 "${t}" đã chuyển sang dự phòng ngày ${d}` : `📌 "${t}" moved to a backup on ${d}`,
    noFit: daytrip => LANG === "vi" ? (daytrip ? "Chuyến đi cả ngày cần một ngày trống, mà không còn ngày nào trống. Vẫn có trong Ý tưởng khác." : "Không còn ngày nào phù hợp. Vẫn có trong Ý tưởng khác.") : (daytrip ? "A full-day trip needs a free day, and no other day has one. It stays in Other ideas." : "No other day fits this one. It stays in Other ideas."),
    alsoOn: d => (LANG === "vi" ? "Cũng chọn ngày " : "Also on ") + d,
    places: n => LANG === "vi" ? `${n} địa điểm` : `${n} places`,
    savedDocs: n => LANG === "vi" ? `✓ Đã lưu ${n} giấy tờ trên điện thoại này` : `✓ Saved ${plural(n, "document")} on this phone`,
    removeDoc: t => LANG === "vi" ? `Xóa "${t}" khỏi điện thoại này?` : `Remove "${t}" from this phone?`,
    saving: (a, b) => (LANG === "vi" ? "Đang lưu… " : "Saving… ") + `${a}/${b}`,
    saved: (a, b) => LANG === "vi" ? `✓ Đã lưu ${a}/${b} ảnh` : `✓ ${a}/${b} photos saved`,
    reminder: () => LANG === "vi" ? `App hiện kế hoạch hôm nay vào lần mở đầu tiên mỗi ngày. Muốn có nhắc nhở: mở app <b>Phím tắt</b> (Shortcuts) → <b>Tự động hóa</b> → <b>+</b> → <b>Thời gian trong ngày</b> 8:00 sáng, Hằng ngày, <b>Chạy ngay lập tức</b> → tác vụ <b>Mở ứng dụng</b> → chọn <b>Granada</b>.` : `The app shows today's plan the first time you open it each day. For a reminder: open the <b>Shortcuts</b> app → <b>Automation</b> → <b>+</b> → <b>Time of Day</b> 8:00 AM, Daily, <b>Run Immediately</b> → action <b>Open App</b> → pick <b>Granada</b>.`
  };
  // Swap the trip data between English and Vietnamese in place (English is kept as a snapshot)
  const EN = JSON.parse(JSON.stringify({ IDEAS, DAYS, INFO, PLACES, FOOD, SOUVENIRS, SHOPS }));
  function applyLang() {
    const vi = LANG === "vi" && typeof VI_IDEAS !== "undefined";
    const pick = (en, v) => (vi && v != null && v !== "" ? v : en);
    for (const [id, x] of Object.entries(IDEAS)) {
      const e = EN.IDEAS[id], v = vi ? VI_IDEAS[id] : null;
      x.title = pick(e.title, v && v.title); x.sub = pick(e.sub, v && v.sub);
      x.steps.forEach((st_, i) => st_.t = pick(e.steps[i].t, v && v.steps && v.steps[i]));
    }
    DAYS.forEach((d, i) => {
      const e = EN.DAYS[i], v = vi ? (VI_DAYS[d.date] || {}) : {};
      d.title = vi ? e.vi : e.title; d.vi = vi ? e.title : e.vi; d.city = pick(e.city, v.city);
      if (e.notes) d.notes = e.notes.map((n, k) => pick(n, v.notes && v.notes[k]));
      if (e.todo) d.todo = e.todo.map((n, k) => pick(n, v.todo && v.todo[k]));
      d.blocks.forEach((b, k) => {
        const eb = e.blocks[k], vb = vi ? VI_BLOCKS[b.id] : null;
        if (eb.title) b.title = pick(eb.title, vb && vb.title);
        if (eb.steps) b.steps.forEach((st_, j) => st_.t = pick(eb.steps[j].t, vb && vb.steps && vb.steps[j]));
      });
    });
    INFO.airbnb.label = pick(EN.INFO.airbnb.label, vi && VI_INFO.airbnbLabel);
    ["flights", "packing", "tips"].forEach(k => INFO[k] = EN.INFO[k].map((x, i) => pick(x, vi && VI_INFO[k][i])));
    for (const [id, p] of Object.entries(PLACES)) {
      const e = EN.PLACES[id], v = vi ? (VI_PLACES[id] || {}) : {};
      p.visit = pick(e.visit, v.visit);
      p.eat.forEach((r, i) => { const ve = v.eat && v.eat[i]; r.name = vi ? e.eat[i].name.replace("Seafood counters", "Quầy hải sản").replace("(inside the market)", "(trong chợ)") : e.eat[i].name; r.note = pick(e.eat[i].note, ve && ve.note); r.order = pick(e.eat[i].order, ve && ve.order); });
      if (e.buy) p.buy = e.buy.map((b, i) => pick(b, v.buy && v.buy[i]));
    }
    for (const [id, f] of Object.entries(FOOD)) f.desc = pick(EN.FOOD[id].desc, vi && VI_FOOD[id]);
    SOUVENIRS.forEach((x, i) => {
      const e = EN.SOUVENIRS[i], v = vi ? VI_SOUVENIRS[i] : null;
      x.name = vi ? e.vi : e.name; x.vi = vi ? e.name : e.vi;
      x.where = pick(e.where, v && v.where); x.note = pick(e.note, v && v.note);
    });
    SHOPS.forEach((x, i) => {
      const e = EN.SHOPS[i], v = vi ? VI_SHOPS[i] : null;
      x.addr = pick(e.addr, v && v.addr); x.what = pick(e.what, v && v.what); x.hours = pick(e.hours, v && v.hours);
    });
    document.documentElement.lang = LANG;
  }
  const shopTip = () => (LANG === "vi" ? VI_SHOP_TIP : SHOP_TIP);
  const customsNote = () => (LANG === "vi" ? VI_CUSTOMS_NOTE : CUSTOMS_NOTE);
  const tapasNote = () => (LANG === "vi" ? VI_TAPAS_NOTE : TAPAS_NOTE);
  const shopGroupLabel = (g, l) => (LANG === "vi" ? VI_SHOP_GROUPS[g] || l : l);
  function langSwitch() {
    return `<div class="lang" role="group" aria-label="Language"><button data-lang="en" class="${LANG === "en" ? "on" : ""}" aria-label="English">🇺🇸</button><button data-lang="vi" class="${LANG === "vi" ? "on" : ""}" aria-label="Tiếng Việt">🇻🇳</button></div>`;
  }
  const topBar = (title, sub = "") => `<div class="top"><div><h1>${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ""}</div>${langSwitch()}</div>`;

  /* ───────── helpers ───────── */
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const spainNow = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { date: `${p.year}-${p.month}-${p.day}`, mins: (+p.hour) * 60 + (+p.minute) };
  };
  const toMins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmt12 = mins => { mins = ((mins % 1440) + 1440) % 1440; let h = Math.floor(mins / 60), m = mins % 60; const ap = h < 12 ? "AM" : "PM"; h = h % 12 || 12; return `${h}:${String(m).padStart(2, "0")} ${ap}`; };
  const boston = t => fmt12(toMins(t) + BOSTON_OFFSET * 60);
  const dateObj = d => new Date(d + "T12:00:00");
  const longDate = d => dateObj(d).toLocaleDateString(LOC(), { weekday: "long", month: "long", day: "numeric" });
  const isWeekday = d => { const x = dateObj(d).getDay(); return x >= 1 && x <= 5; };
  const mapsApple = q => `https://maps.apple.com/?q=${encodeURIComponent(q)}`;
  const mapsGoogle = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  // Private details (Airbnb address, flight numbers) live only in this phone's storage, never in the published files
  const homeAddr = () => (S.priv && S.priv.address || "").trim();
  const photo = id => PHOTOS[id] && PHOTOS[id].src;
  const bg = id => photo(id) ? `style="background-image:url('${photo(id)}')"` : "";
  const placeholder = id => photo(id) ? "" : (PLACES[id]?.city === "daytrip" ? "🏖️" : "🏛️");

  function todayIndex() {
    const t = spainNow().date;
    const i = DAYS.findIndex(d => d.date === t);
    if (i >= 0) return i;
    return t < DAYS[0].date ? 0 : DAYS.length - 1;
  }
  function daysUntilTrip() {
    const t = dateObj(spainNow().date), s = dateObj(DAYS[0].date);
    return Math.round((s - t) / 864e5);
  }

  // A flexible block's current activity + status
  function resolve(block) {
    const c = S.choices[block.id];
    const pick = c && c.state === "swap" && c.pick && IDEAS[c.pick] ? c.pick : block.plan;
    return { id: pick, idea: IDEAS[pick], state: c ? c.state : null, original: IDEAS[block.plan] };
  }
  // Skipped plans are offered as a backup on the best other day (same time of day, open, light walking)
  const NO_RESCUE = new Set(["am-slow", "pm-rest", "lunch-home", "eve-home", "trip-stay"]);
  const RESCUE_SLOTS = new Set(["daytrip", "gr-morning", "gr-afternoon", "gr-lunch", "gr-evening"]);
  const FITS = { "trip-alhambra-free": ["am-alhambra-south"], "am-carmen": ["pm-carmen"], "pm-carmen": ["am-carmen"], "am-botanico": ["pm-botanico"], "pm-botanico": ["am-botanico"], "am-salon": ["pm-salon"], "pm-salon": ["am-salon"] };
  function backupPlan() {
    const flex = DAYS.flatMap((d, di) => d.blocks.filter(b => b.kind === "flex").map(b => ({ d, di, b, cur: resolve(b).id })));
    const inUse = new Set(flex.map(x => x.cur));
    const from = spainNow().date, taken = {}, out = { byBlock: {}, bySource: {} };
    flex.filter(x => S.choices[x.b.id] && S.choices[x.b.id].state === "swap" && RESCUE_SLOTS.has(x.b.slot) && !NO_RESCUE.has(x.b.plan)).forEach(src => {
      const forms = [src.b.plan, ...(FITS[src.b.plan] || [])];
      if (forms.some(f => inUse.has(f))) return; // it's still happening on some day
      let best = null;
      flex.forEach(t => {
        if (t.d.date < from || t.d.date === src.d.date) return;
        const form = forms.find(f => IDEAS[f].slot === t.b.slot);
        if (!form || (IDEAS[form].closed || []).includes(t.d.date)) return;
        const busy = t.d.blocks.some(o => o !== t.b && (o.kind === "ticket" || (o.kind === "flex" && resolve(o).idea.effort !== "easy")));
        // earliest day wins; avoid two walking-heavy outings in one day (Ba can't walk a lot), days you already changed, and doubling up
        const score = t.di + (t.d.date < src.d.date ? 3 : 0) + (IDEAS[form].effort !== "easy" && busy ? 25 : 0) + (S.choices[t.b.id] && S.choices[t.b.id].state === "swap" ? 10 : 0) + (taken[t.b.id] ? 5 : 0) - (NO_RESCUE.has(t.cur) ? 0.5 : 0);
        if (!best || score < best.score) best = { score, t, form };
      });
      const info = { src, id: src.b.plan, form: best && best.form, target: best && best.t };
      out.bySource[src.b.id] = info;
      if (best) { taken[best.t.b.id] = 1; (out.byBlock[best.t.b.id] = out.byBlock[best.t.b.id] || []).push(info); }
    });
    return out;
  }
  const shortDay = date => { const o = dateObj(date); return LANG === "vi" ? `${o.getDate()}/12` : `${o.toLocaleDateString("en-US", { weekday: "short" })} ${o.getDate()}`; };

  function blockContent(block) {
    if (block.kind === "flex") { const r = resolve(block); return { title: r.idea.title, sub: r.idea.sub, steps: r.idea.steps }; }
    return { title: block.title, sub: "", steps: block.steps || [] };
  }
  const placesIn = steps => [...new Set(steps.filter(s => s.p).map(s => s.p))];

  let speaking = null;
  function speak(text) {
    if (!("speechSynthesis" in window)) return toast(T("Speech isn't available on this device"));
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-ES"; u.rate = 0.85;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("es-ES")) || speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("es"));
    if (v) u.voice = v;
    speaking = u; speechSynthesis.speak(u);
  }
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), msg.length > 40 ? 4000 : 1800);
  }

  /* ───────── private documents: IndexedDB, this phone only ───────── */
  const DOCDB = "granada2026-docs";
  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DOCDB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore("docs", { keyPath: "id" });
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function docsTx(mode, fn) {
    const db = await idb();
    return new Promise((res, rej) => {
      const tx = db.transaction("docs", mode), req = fn(tx.objectStore("docs"));
      tx.oncomplete = () => res(req.result); tx.onerror = () => rej(tx.error);
    });
  }
  let DOCS = []; // metadata only; file bytes stay in IndexedDB
  async function loadDocs() {
    try { DOCS = (await docsTx("readonly", s => s.getAll())).map(({ data, ...m }) => m).sort((a, b) => a.added - b.added); }
    catch { DOCS = []; }
  }
  async function addDocs(files) {
    let n = 0;
    for (const f of files) {
      const isPdf = f.type === "application/pdf" || /\.pdf$/i.test(f.name);
      if (!isPdf && !f.type.startsWith("image/")) { toast(T("Only PDFs and photos can be added")); continue; }
      const data = await f.arrayBuffer();
      await docsTx("readwrite", s => s.put({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name: f.name, title: f.name.replace(/\.[^.]+$/, ""), type: isPdf ? "application/pdf" : f.type, size: f.size, added: Date.now(), data }));
      n++;
    }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    await loadDocs(); render();
    if (n) toast(TF.savedDocs(n));
  }
  const kb = n => n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
  function docRows() {
    if (!DOCS.length) return `<div class="muted" style="font-size:14px;margin-top:8px">${T("No documents yet.")}</div>`;
    return DOCS.map(d => `<div class="docrow"><button class="doc-open" data-doc="${d.id}"><span class="dico">${d.type === "application/pdf" ? "📄" : "🖼️"}</span><span class="dtxt"><b>${esc(d.title)}</b><small>${esc(kb(d.size))} · ${T("tap to open")}</small></span></button>
      <button class="doc-act" data-doc-ren="${d.id}" aria-label="Rename">✎</button><button class="doc-act" data-doc-del="${d.id}" aria-label="Remove">✕</button></div>`).join("");
  }
  function docsSheet() {
    openSheet(T("My documents"), `<div class="body">${docRows()}<p class="muted" style="font-size:13px">${T("Add or remove documents in the Info tab.")}</p></div>`);
  }
  async function openDoc(id) {
    const d = await docsTx("readonly", s => s.get(id)); if (!d) return;
    const el = document.createElement("div"); el.className = "doc-view";
    el.innerHTML = `<div class="dv-bar"><div class="dv-title">${esc(d.title)}</div><button class="btn primary small dv-close">${T("Done")}</button></div><div class="dv-pages"><div class="muted dv-msg">${T("Opening…")}</div></div>`;
    el.querySelector(".dv-close").onclick = () => { el.remove(); document.body.style.overflow = ""; };
    document.body.appendChild(el); document.body.style.overflow = "hidden";
    const pages = el.querySelector(".dv-pages");
    if (d.type.startsWith("image/")) { pages.innerHTML = `<img src="${URL.createObjectURL(new Blob([d.data], { type: d.type }))}" alt="">`; return; }
    try {
      const pdfjs = await import("./vendor/pdfjs/pdf.min.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("vendor/pdfjs/pdf.worker.min.mjs", location.href).href;
      const pdf = await pdfjs.getDocument({ data: new Uint8Array(d.data) }).promise;
      pages.innerHTML = "";
      const cssW = pages.clientWidth - 16;
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const w1 = page.getViewport({ scale: 1 }).width;
        const px = Math.min(cssW * Math.min(window.devicePixelRatio || 1, 3) * 1.5, 2600); // sharp enough to pinch-zoom
        const vp = page.getViewport({ scale: px / w1 });
        const c = document.createElement("canvas");
        c.width = Math.floor(vp.width); c.height = Math.floor(vp.height); c.style.width = cssW + "px";
        pages.appendChild(c);
        await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
      }
    } catch (e) {
      pages.innerHTML = `<div class="muted dv-msg">${T("Couldn't open this PDF.")} (${esc(e && e.message || e)})</div>`;
    }
  }

  /* ───────── state ───────── */
  const st = { tab: "today", day: todayIndex(), foodSeg: "tapas", q: "" };

  /* ───────── render: app shell ───────── */
  const TABS = [["today", "📅", "Today"], ["places", "🏛️", "Places"], ["food", "🍽️", "Food & Buy"], ["phrases", "💬", "Phrases"], ["info", "🧳", "Info"]];
  function render() {
    const views = { today: viewToday, places: viewPlaces, food: viewFood, phrases: viewPhrases, info: viewInfo };
    $("#app").innerHTML = `<main class="screen">${views[st.tab]()}</main>
      <nav class="tabbar">${TABS.map(([k, i, l]) => `<button data-tab="${k}" class="${st.tab === k ? "on" : ""}"><span class="ico">${i}</span>${T(l)}</button>`).join("")}</nav>`;
    if (st.tab === "today") {
      const on = $(".day-pill.on"); if (on) on.scrollIntoView({ inline: "center", block: "nearest" });
    }
  }

  /* ───────── TODAY ───────── */
  function viewToday() {
    const day = DAYS[st.day];
    const now = spainNow();
    const isToday = now.date === day.date;
    const until = daysUntilTrip();

    const strip = `<div class="days">${DAYS.map((d, i) => {
      const o = dateObj(d.date);
      return `<button class="day-pill ${i === st.day ? "on" : ""} ${d.date === now.date ? "today" : ""}" data-day="${i}">
        <div class="dow">${o.toLocaleDateString(LOC(), { weekday: "short" }).replace(/^Th(ứ)? ?/i, LANG === "vi" ? "T" : "$&")}</div><div class="num">${o.getDate()}</div><div class="dot"></div></button>`;
    }).join("")}</div>`;

    let banners = "";
    if (until > 0) banners += `<div class="banner count"><span class="b-ico">✈️</span><div>${TF.tripStarts(until)}${TF.planFor(st.day + 1)}</div></div>`;
    if (day.work) {
      banners += `<div class="banner work"><span class="b-ico">💼</span><div>${TF.work()}</div></div>`;
    }
    (day.notes || []).forEach(n => banners += `<div class="banner note"><span class="b-ico">💡</span><div>${esc(n)}</div></div>`);
    (day.todo || []).forEach((t, i) => {
      const k = day.date + ":" + i, done = !!S.todos[k];
      banners += `<div class="banner todo"><label><input type="checkbox" data-todo="${k}" ${done ? "checked" : ""}><span class="${done ? "done" : ""}">${esc(TF.todo(t))}</span></label></div>`;
    });

    // which block is "now"
    let nowId = null;
    if (isToday) {
      const sorted = day.blocks.map(b => ({ id: b.id, s: toMins(b.time), e: b.end ? toMins(b.end) : null }));
      sorted.forEach((b, i) => {
        const e = b.e ?? (sorted[i + 1] ? sorted[i + 1].s : b.s + 90);
        if (now.mins >= b.s && now.mins < e) nowId = b.id;
      });
    }

    return `${topBar("Granada 2026", `🇪🇸 ${esc(day.city)}`)}
      ${strip}
      <div class="dayhead">
        <div class="eyebrow">${TF.day(st.day + 1)} · ${longDate(day.date)}${isToday ? TF.today() : ""}</div>
        <h2>${esc(day.title)}</h2>
        <div class="vi">${esc(day.vi)}</div>
      </div>
      ${banners}
      <div class="timeline">${day.blocks.map(b => blockCard(day, b, b.id === nowId)).join("")}</div>
      <p class="muted" style="text-align:center;margin-top:18px">${T("Times are Spain time · Boston time shown underneath")}</p>`;
  }

  const KIND = {
    flex: ["flex", "🔁 Flexible"], ticket: ["ticket", "🎟️ Ticket · keep"], flight: ["flight", "✈️ Flight"],
    booking: ["booking", "📌 Fixed"], work: ["work", "💼 Thảo works"]
  };

  function blockCard(day, b, isNow, BK = backupPlan()) {
    const c = blockContent(b);
    const [cls, label0] = KIND[b.kind]; const label = T(label0);
    const places = placesIn(c.steps);
    const sMin = toMins(b.time);
    const inWork = (day.work || false) && b.kind !== "work" && sMin >= WORK_START * 60 && sMin < WORK_END * 60;

    let footer = "";
    if (b.kind === "flex") {
      const r = resolve(b);
      const nAlt = Object.values(IDEAS).filter(x => x.slot === b.slot).length - 1;
      const bkHtml = (BK.byBlock[b.id] || []).filter(i => r.id !== i.form).map(i => `<div class="backup"><div class="bk-h">${esc(TF.backupFrom(shortDay(i.src.d.date)))}</div><div class="bk-t">${esc(IDEAS[i.form].title)}</div><button class="btn soft small" data-pick="${b.id}|${i.form}">${T("Do it here")}</button></div>`).join("");
      if (r.state === "follow") {
        footer = `<div class="status follow"><span>${T("✓ Following the plan")}</span><button data-other="${b.id}">${T("See other ideas")}</button></div>`;
      } else if (r.state === "swap") {
        const sv = BK.bySource[b.id];
        footer = `<div class="status swap"><span>${esc(TF.changed(r.original.title))}</span><button data-undo="${b.id}">${T("Back to plan")}</button></div>
          ${sv ? `<div class="bk-note">${esc(sv.target ? TF.savedFor(shortDay(sv.target.d.date)) : TF.noFit(b.slot === "daytrip"))}</div>` : ""}
          <div class="actions"><button class="btn ghost small" data-other="${b.id}">${TF.otherIdeas(nAlt)}</button></div>`;
      } else {
        footer = `<div class="actions"><button class="btn green" data-follow="${b.id}">${T("✓ Follow plan")}</button><button class="btn soft" data-other="${b.id}">${TF.otherIdeas(nAlt)}</button></div>`;
      }
      footer += bkHtml;
      if (b.backup && IDEAS[b.backup] && r.id !== b.backup) footer += `<div class="backup"><div class="bk-h">${T("🏠 Backup plan — local, no driving")}</div><div class="bk-t">${esc(IDEAS[b.backup].title)}</div><div class="csub" style="margin-bottom:8px">${esc(IDEAS[b.backup].sub)}</div><button class="btn soft small" data-pick="${b.id}|${b.backup}">${T("Use this plan")}</button></div>`;
    } else if (b.kind === "ticket") {
      footer = `<div class="lock">${T("🔒 Booked with a ticket — keep this time")}</div>` + (b.link ? `<div class="actions"><a class="btn ghost small" href="${esc(b.link)}" target="_blank" rel="noopener">${T("Open booking ↗")}</a></div>` : "");
    } else if (b.home) {
      footer = `<div class="actions"><button class="btn ghost small" data-taxi="home">${T("🚕 Show address to taxi")}</button>${homeAddr() ? `<a class="btn ghost small" href="${mapsApple(homeAddr())}">${T("🗺️ Maps")}</a>` : ""}</div>`;
    }

    if ((b.kind === "flight" || b.kind === "ticket") && DOCS.length) footer += `<div class="actions"><button class="btn ghost small" data-docs="1">${T("📄 My documents")}</button></div>`;
    return `<div class="block ${isNow ? "now" : ""}">
      <div class="when"><div class="t">${b.time}</div>${b.end ? `<div class="bos">– ${b.end}</div>` : ""}<div class="bos"><b>${boston(b.time)}</b><br>Boston</div></div>
      <div class="card">
        <span class="badge ${cls}">${label}</span>${isNow ? `<span class="badge now">${T("Now")}</span>` : ""}
        <h3>${esc(c.title)}</h3>
        ${c.sub ? `<div class="csub">${esc(c.sub)}</div>` : ""}
        <ul class="steps">${c.steps.map(s => stepLi(s)).join("")}</ul>
        ${places.length ? `<div class="thumbs">${places.map(thumb).join("")}</div>` : ""}
        ${inWork ? `<div class="overlap">${T("💼 During Thảo's work hours — Ba Mẹ can go, or move a meeting.")}</div>` : ""}
        ${footer}
      </div></div>`;
  }
  function stepLi(s) {
    if (!s.p) return `<li>${esc(s.t)}</li>`;
    return `<li class="has-place" data-place="${s.p}">${esc(s.t)}</li>`;
  }
  function thumb(id) {
    const p = PLACES[id]; if (!p) return "";
    return `<button class="thumb" data-place="${id}"><div class="img" ${bg(id)}>${placeholder(id)}</div><div class="cap">${esc(p.es)}</div></button>`;
  }

  /* ───────── sheets ───────── */
  function openSheet(title, html, cls = "") {
    $("#sheet-root").innerHTML = `<div class="scrim" data-close></div>
      <div class="sheet ${cls}" role="dialog"><div class="grab"><span class="bar"></span><span class="ttl">${esc(title)}</span><button class="close" data-close aria-label="Close">✕</button></div>${html}</div>`;
    document.body.style.overflow = "hidden";
  }
  function closeSheet() { $("#sheet-root").innerHTML = ""; document.body.style.overflow = ""; }

  function ideasSheet(blockId) {
    const { block } = findBlock(blockId);
    const r = resolve(block);
    const list = Object.entries(IDEAS).filter(([, x]) => x.slot === block.slot)
      .sort(([a], [b]) => (a === block.plan ? -1 : b === block.plan ? 1 : 0));
    const { day: bday } = findBlock(blockId);
    const isClosed = x => (x.closed || []).includes(bday.date);
    const bks = {}; (backupPlan().byBlock[blockId] || []).forEach(i => bks[i.form] = i);
    const rank = ([id, x]) => (id === block.plan ? 0 : id === block.backup || bks[id] ? 1 : 2) + (isClosed(x) ? 3 : 0);
    list.sort((a, b) => rank(a) - rank(b));
    const usedElsewhere = id => DAYS.flatMap(d => d.blocks.filter(b => b.kind === "flex" && b.id !== blockId && resolve(b).id === id).map(() => shortDay(d.date)));
    const html = `<div class="body">${list.map(([id, x]) => {
      const places = placesIn(x.steps);
      const also = usedElsewhere(id);
      const isCur = id === r.id;
      const closed = isClosed(x);
      return `<div class="idea ${isCur ? "current" : ""} ${closed ? "closed" : ""}">
        ${id === block.plan ? `<div class="label">${T("Original plan")}</div>` : bks[id] ? `<div class="label bk">${esc(TF.backupFrom(shortDay(bks[id].src.d.date)))}</div>` : id === block.backup ? `<div class="label bk">${T("🏠 Backup plan — local, no driving")}</div>` : ""}
        <h3 style="margin-top:4px">${esc(x.title)}</h3>
        <div class="csub">${esc(x.sub)}</div>
        <div class="tags"><span class="tag ${x.effort}">${T(x.effort === "easy" ? "Easy" : x.effort === "moderate" ? "Some walking" : "Full day")}</span>${x.tags.map(t => `<span class="tag">${esc(tagT(t))}</span>`).join("")}${also.length ? `<span class="tag">${esc(TF.alsoOn(also.join(", ")))}</span>` : ""}${closed ? `<span class="tag warn">${T("⚠️ Closed this day")}</span>` : ""}</div>
        <ul class="steps">${x.steps.map(stepLi).join("")}</ul>
        ${places.length ? `<div class="thumbs">${places.map(thumb).join("")}</div>` : ""}
        <div class="actions">${isCur ? `<span class="btn ghost small">${T("✓ Current choice")}</span>` : `<button class="btn primary" data-pick="${blockId}|${id}">${T("Choose this")}</button>`}</div>
      </div>`;
    }).join("")}</div>`;
    openSheet(T("Choose what to do"), html);
  }

  function findBlock(id) {
    for (const d of DAYS) for (const b of d.blocks) if (b.id === id) return { day: d, block: b };
    return {};
  }

  // where is a dish/place used
  const TAPAS = { free: ["free", "🫒 Free tapa with each drink"], order: ["order", "🍢 Tapas to order"], none: ["none", "🍽️ No tapas · meals/café"] };
  const tapasBadge = k => TAPAS[k] ? `<span class="tp ${TAPAS[k][0]}">${T(TAPAS[k][1])}</span>` : "";
  const TAPAS_NOTE = "Free tapas are the custom at Granada bars (also in Guadix and Jaén): order a drink and a small plate comes with it, a different one each round. Labels follow that custom, so check when you order.";
  function restoCard(r) {
    return `<div class="resto"><div class="rrow"><div class="rn">${esc(r.name)}</div><a class="btn ghost small" href="${mapsApple(r.q)}">${T("Map")}</a></div>
      ${tapasBadge(r.tapas)}
      <div class="rnote">${esc(r.note)}</div>
      ${r.order ? `<div class="rorder"><b>${T("Order:")}</b> ${esc(r.order)}</div>` : ""}</div>`;
  }
  const placesForDish = dishId => Object.entries(PLACES).filter(([, p]) => (p.try || []).includes(dishId)).map(([id]) => id);

  function placeSheet(id) {
    const p = PLACES[id]; if (!p) return;
    const ph = PHOTOS[id];
    const paras = (p.history || "").split(/\n\n+/).map(x => `<p>${esc(x).replace(/\n/g, "<br>")}</p>`).join("");
    const html = `
      <div class="hero" ${bg(id)}>${placeholder(id)}${ph ? `<a class="credit" href="${esc(ph.page)}" target="_blank" rel="noopener">${T("Photo: Wikimedia")}</a>` : ""}</div>
      <div class="body">
        <div class="pname">
          <div class="es">${esc(p.es)}</div>
          <div class="en"><span class="flag">EN</span>${esc(p.en)}</div>
          <div class="vi"><span class="flag">VI</span>${esc(p.vi)}</div>
        </div>
        <div class="row-btns">
          <a class="btn primary" href="${mapsApple(p.q)}">${T("🗺️ Maps")}</a>
          <button class="btn soft" data-taxi="${id}">${T("🚕 Taxi card")}</button>
          <button class="btn ghost" data-speak="${esc(p.es)}" aria-label="Say it">🔊</button>
        </div>
        ${p.visit ? `<div class="section"><h4>${T("Visiting")}</h4><div class="visit">${esc(p.visit)}</div></div>` : ""}
        ${paras ? `<div class="section"><h4>${T("Lịch sử · History")}</h4><div class="prose">${paras}</div></div>` : ""}
        ${p.eat && p.eat.length ? `<div class="section"><h4>${T("Eat nearby")}</h4>${p.eat.map(restoCard).join("")}
          <div class="muted">${p.eat.some(r => r.tapas === "free") ? T("🫒 = order a drink and a free tapa comes with it. ") : ""}${T("Opening hours change — check Maps before going.")}</div></div>` : ""}
        ${p.try && p.try.length ? `<div class="section"><h4>${T("Try here")}</h4><div class="chips">${p.try.map(d => FOOD[d] ? `<button class="chip" data-dish="${d}">${esc(FOOD[d].es)}</button>` : "").join("")}</div></div>` : ""}
        ${p.buy && p.buy.length ? `<div class="section"><h4>${T("Buy here")}</h4><ul class="buy">${p.buy.map(b => `<li>🛍️ ${esc(b)}</li>`).join("")}</ul></div>` : ""}
        ${shopsNear(id).length ? `<div class="section"><h4>${T("Shops nearby")}</h4>${shopsNear(id).map(shopCard).join("")}</div>` : ""}
        <div class="section"><a class="muted" href="${mapsGoogle(p.q)}" target="_blank" rel="noopener">${T("Open in Google Maps ↗")}</a></div>
      </div>`;
    openSheet(p.es, html);
  }

  const shopsNear = id => SHOPS.filter(s => (s.near || []).includes(id));
  function shopCard(s) {
    return `<div class="resto shop"><div class="rrow"><div><div class="rn">${esc(s.name)}</div><div class="svi">${esc(s.vi)}</div></div><a class="btn ghost small" href="${mapsApple(s.q)}">${T("Map")}</a></div>
      <div class="saddr">📍 ${esc(s.addr)}</div>
      <div class="rnote">${esc(s.what)}</div>
      ${s.hours ? `<div class="rorder"><b>${T("Hours:")}</b> ${esc(s.hours)}</div>` : ""}</div>`;
  }

  function dishSheet(id) {
    const d = FOOD[id]; if (!d) return;
    const where = placesForDish(id);
    openSheet(d.es, `<div class="body">
      <div class="dish"><div class="dtop"><div><div class="des">${esc(d.es)}</div><div class="den">${esc(d.en)}</div><div class="dvi">${esc(d.vi)}</div></div><button class="speak" data-speak="${esc(d.es)}">🔊</button></div>
      <div class="ddesc">${esc(d.desc)}</div></div>
      ${where.length ? `<div class="section"><h4>${T("Where to try it")}</h4>${where.map(placeRow).join("")}</div>` : ""}
      <button class="btn soft block" data-show="${esc(d.es)}|${esc("Quiero pedir:")}|${esc(d.en)}">${T("Show to the waiter")}</button>
    </div>`);
  }

  function bigShow(main, lead = "", sub = "") {
    const el = document.createElement("div");
    el.className = "big-show";
    el.innerHTML = `${lead ? `<div class="bs-lead">${esc(lead)}</div>` : ""}<div class="bs-main">${esc(main)}</div>${sub ? `<div class="bs-sub">${esc(sub)}</div>` : ""}
      <button class="btn primary bs-close">${T("Done")}</button>`;
    el.querySelector(".bs-close").onclick = () => el.remove();
    document.body.appendChild(el);
  }
  function taxiCard(id) {
    if (id === "home") {
      if (!homeAddr()) { closeSheet(); st.tab = "info"; render(); window.scrollTo(0, 0); toast(T("Add the Airbnb address first")); return; }
      return bigShow(homeAddr(), "Por favor, lléveme a esta dirección:", "Gracias 🙏");
    }
    const p = PLACES[id];
    bigShow(p.es, "Por favor, lléveme a:", p.q !== p.es ? p.q : "Gracias 🙏");
  }

  function morningPopup() {
    const i = todayIndex(), day = DAYS[i];
    const now = spainNow();
    const onTrip = now.date >= DAYS[0].date && now.date <= DAYS[DAYS.length - 1].date;
    const icon = { flex: "🔁", ticket: "🎟️", flight: "✈️", booking: "📌", work: "💼" };
    const hasFlex = day.blocks.some(b => b.kind === "flex");
    openSheet(T(onTrip ? "Today's plan" : "Coming up"), `<div class="body morning">
      <div class="mh"><div class="sun">${onTrip ? "☀️" : "✈️"}</div>
        <h2>${onTrip ? "¡Buenos días!" : TF.tripStartsPlain(daysUntilTrip())}</h2>
        <div class="muted" style="font-size:15px;margin-top:4px">${TF.day(i + 1)} · ${longDate(day.date)}<br><b style="color:var(--ink)">${esc(day.title)}</b> · ${esc(day.vi)}</div></div>
      <div class="mlist">${day.blocks.map(b => `<div class="mitem"><span class="mt">${b.time}</span><span class="mi">${icon[b.kind]}</span><span>${esc(blockContent(b).title)}</span></div>`).join("")}</div>
      ${hasFlex ? `<button class="btn green block" data-follow-day="${i}">${T("✓ Follow today's plan")}</button>
      <button class="btn ghost block" style="margin-top:8px" data-close>${T("Let me look at other ideas")}</button>` : `<button class="btn primary block" data-close>${T("Let's go")}</button>`}
    </div>`);
  }
  function maybeMorning() {
    const t = spainNow().date;
    if (S.lastSeen !== t) {
      S.lastSeen = t; save();
      st.day = todayIndex(); st.tab = "today"; render();
      morningPopup();
    }
  }

  /* ───────── PLACES ───────── */
  function placeRow(id) {
    const p = PLACES[id];
    return `<button class="prow" data-place="${id}"><div class="img" ${bg(id)}>${placeholder(id)}</div>
      <div><div class="t1">${esc(p.es)}</div><div class="t2">${esc(p.en)}</div><div class="t3">${esc(p.vi)}</div></div></button>`;
  }
  function viewPlaces() {
    const groups = [["granada", "Granada"], ["daytrip", "Day trips"], ["road", "On the road"], ["madrid", "Madrid"]];
    const q = st.q.trim().toLowerCase();
    const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const match = p => !q || norm([p.es, p.en, p.vi].join(" ")).includes(norm(q));
    return `${topBar(T("Places"), TF.places(Object.keys(PLACES).length))}
      <input class="search" id="q" placeholder="${T("Search in Spanish, English or Vietnamese")}" value="${esc(st.q)}" autocomplete="off">
      ${groups.map(([k, label]) => {
        const ids = Object.keys(PLACES).filter(id => PLACES[id].city === k && match(PLACES[id]));
        return ids.length ? `<div class="group-h">${T(label)}</div>${ids.map(placeRow).join("")}` : "";
      }).join("")}`;
  }

  /* ───────── FOOD & BUY ───────── */
  function viewFood() {
    const segs = [["tapas", "🫒 Tapas bars"], ["dishes", "🍤 Dishes"], ["sweets", "🍩 Sweets"], ["drinks", "🍷 Drinks"], ["avoid", "🚫 No lamb"], ["buy", "🛍️ Souvenirs"], ["shops", "🛒 Shops"]];
    let body = "";
    const dishCard = ([id, d]) => {
      const where = placesForDish(id).map(pid => PLACES[pid].es);
      return `<div class="dish"><div class="dtop"><div><div class="des">${esc(d.es)}</div><div class="den">${esc(d.en)}</div><div class="dvi">${esc(d.vi)}</div></div>
        <button class="speak" data-speak="${esc(d.es)}" aria-label="Say it">🔊</button></div>
        <div class="ddesc">${esc(d.desc)}</div>
        ${where.length ? `<div class="where">📍 ${esc(where.slice(0, 4).join(" · "))}${where.length > 4 ? " …" : ""}</div>` : ""}
        <div class="actions"><button class="btn ghost small" data-show="${esc(d.es)}|Quiero pedir:|${esc(d.en)}">${T("Show to waiter")}</button></div></div>`;
    };
    const kindMap = { dishes: "dish", sweets: "sweet", drinks: "drink" };
    if (kindMap[st.foodSeg]) {
      body = Object.entries(FOOD).filter(([, d]) => d.kind === kindMap[st.foodSeg]).map(dishCard).join("");
    } else if (st.foodSeg === "avoid") {
      body = `<div class="avoid"><h3>${T("🐑 No lamb — watch for these words on menus")}</h3>
        ${AVOID.map(a => `<div class="ar"><b>${esc(a.es)}</b><br>${esc(a.en)}<span class="avi">${esc(a.vi)}</span></div>`).join("")}</div>
        <div class="section"><h4>${T("Ask the waiter")}</h4>
        ${["No como cordero", "¿Lleva cordero?"].map(es => { const p = PHRASES.find(x => x.es === es); return phraseCard(p); }).join("")}</div>
        <p class="muted">${esc(T('Safe bets: pork (cerdo), ham (jamón), chicken (pollo), beef (ternera), fish (pescado), seafood (marisco). "Queso manchego" is sheep\'s-milk cheese, not meat.'))}</p>`;
    } else if (st.foodSeg === "tapas") {
      const seen = new Set(), groups = [["granada", "Granada"], ["daytrip", "Day trips"], ["road", "On the road"], ["madrid", "Madrid"]];
      const rows = k => Object.entries(PLACES).filter(([, p]) => p.city === k).flatMap(([id, p]) => (p.eat || []).filter(r => r.tapas !== "none" && !seen.has(r.name) && seen.add(r.name)).map(r => ({ r, id, p })));
      body = `<div class="banner note"><span class="b-ico">🫒</span><div>${esc(tapasNote())}</div></div>`
        + groups.map(([k, label]) => { const list = rows(k).sort((a, b) => (a.r.tapas === "free" ? 0 : 1) - (b.r.tapas === "free" ? 0 : 1)); return list.length ? `<div class="group-h">${T(label)}</div>${list.map(({ r, id, p }) => restoCard(r).replace('<div class="rnote">', `<button class="tnear" data-place="${id}">📍 ${esc(p.es)}</button><div class="rnote">`)).join("")}` : ""; }).join("")
        + `<p class="muted">${T("Restaurants, cafés and tea houses without tapas are listed on each place's page.")}</p>`;
    } else if (st.foodSeg === "shops") {
      body = `<div class="banner note"><span class="b-ico">📅</span><div>${esc(shopTip())}</div></div>`
        + SHOP_GROUPS.map(([g, label]) => { const list = SHOPS.filter(s => s.group === g); return list.length ? `<div class="group-h">${shopGroupLabel(g, label)}</div>${list.map(shopCard).join("")}` : ""; }).join("")
        + `<p class="muted">${T("Hours are from guides and store listings and change, especially in December. Check Maps before you go.")}</p>`;
    } else {
      body = SOUVENIRS.map(s => `<div class="dish"><div class="des">${esc(s.name)}</div><div class="dvi">${esc(s.vi)}</div>
        <div class="ddesc">${esc(s.note)}</div><div class="where">📍 ${esc(s.where)}</div></div>`).join("")
        + `<div class="banner note" style="margin-top:12px"><span class="b-ico">🛃</span><div>${esc(customsNote())}</div></div>`;
    }
    return `${topBar(T("Food & Buy"), T("Free tapa with every drink"))}
      <div class="seg">${segs.map(([k, l]) => `<button data-seg="${k}" class="${st.foodSeg === k ? "on" : ""}">${T(l)}</button>`).join("")}</div>${body}`;
  }

  /* ───────── PHRASES ───────── */
  function phraseCard(p) {
    return `<div class="phrase"><div class="pt" data-show="${esc(p.es)}||${esc(p.en)}"><div class="pes">${esc(p.es)}</div><div class="psay">${esc(p.say)}</div>
      ${LANG === "vi" ? `<div class="pen">${esc(p.vi)}</div><div class="pvi">${esc(p.en)}</div>` : `<div class="pen">${esc(p.en)}</div><div class="pvi">${esc(p.vi)}</div>`}</div>
      <button class="speak" data-speak="${esc(p.es)}" aria-label="Say it">🔊</button></div>`;
  }
  function viewPhrases() {
    const groups = [...new Set(PHRASES.map(p => p.group))];
    return `${topBar(T("Phrases"), T("🔊 tap to hear"))}
      <p class="muted" style="margin:-4px 2px 6px">${T("Tap 🔊 to hear it in Spanish. Tap the text to show it full screen.")}</p>
      ${groups.map(g => `<div class="group-h">${T(g)}</div>${PHRASES.filter(p => p.group === g).map(phraseCard).join("")}`).join("")}`;
  }

  /* ───────── INFO ───────── */
  function viewInfo() {
    return `${topBar(T("Trip info"))}
      <div class="info-card"><h3>${T("📄 My documents")}</h3>
        <div class="muted" style="font-size:14px">${T("Tickets, bookings, insurance. Saved only on this phone (not on the website) and they open without internet.")}</div>
        ${docRows()}
        <div class="actions"><label class="btn green small filebtn">${T("＋ Add PDF or photo")}<input type="file" id="doc-file" accept="application/pdf,image/*" multiple></label></div></div>
      <div class="info-card"><h3>${T("🔒 My private details")}</h3>
        <div class="muted" style="font-size:14px">${T("Saved only on this phone, not on the website. Type them once on each phone.")}</div>
        <label class="pf">🏠 ${esc(INFO.airbnb.label)} ${T("address")}<input id="pv-address" value="${esc(homeAddr())}" placeholder="${T("Street, number, postcode, Granada")}" autocomplete="off"></label>
        <label class="pf">${T("✈️ Flight numbers & bookings")}<textarea id="pv-notes" rows="3" placeholder="${T("e.g. flight numbers, car rental booking")}">${esc(S.priv.notes || "")}</textarea></label>
        <div class="actions"><button class="btn green small" id="pv-save">${T("Save")}</button>${homeAddr() ? `<button class="btn primary small" data-taxi="home">${T("🚕 Taxi card")}</button><a class="btn ghost small" href="${mapsApple(homeAddr())}">${T("🗺️ Maps")}</a>` : ""}</div></div>
      <div class="info-card"><h3>${T("✈️ Flights")}</h3><ul>${INFO.flights.map(f => `<li>${esc(f)}</li>`).join("")}</ul></div>
      <div class="info-card"><h3>💃 Flamenco — Cueva La Faraona</h3><div>${T("Wed 9 Dec, 20:30")}</div><div class="actions"><a class="btn ghost small" href="${esc(INFO.flamenco)}" target="_blank" rel="noopener">${T("Booking page ↗")}</a></div></div>
      <div class="info-card"><h3>${T("💡 Good to know")}</h3><ul>${INFO.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      <div class="info-card"><h3>${T("🧳 To bring")}</h3>${INFO.packing.map((p, i) => { const on = !!S.packed[i]; return `<label class="check ${on ? "done" : ""}"><input type="checkbox" data-pack="${i}" ${on ? "checked" : ""}><span>${esc(p)}</span></label>`; }).join("")}</div>
      <div class="info-card"><h3>${T("📷 Photos offline")}</h3><div class="muted" style="font-size:14px">${T("Photos load from Wikimedia. Tap once on Wi-Fi so every photo works without signal.")}</div>
        <div class="actions"><button class="btn green small" id="cache-photos">${T("Save all photos for offline")}</button></div></div>
      <div class="info-card"><h3>${T("⏰ Morning reminder")}</h3><div style="font-size:14px">${TF.reminder()}</div></div>
      <div class="info-card"><h3>${T("↺ Reset")}</h3><div class="muted" style="font-size:14px">${T('Clear all "Follow plan / Other ideas" choices.')}</div><div class="actions"><button class="btn ghost small" id="reset">${T("Reset my choices")}</button><button class="btn ghost small" id="show-morning">${T("Show today's popup")}</button></div></div>
      <p class="muted" style="text-align:center">${T("Restaurant info is from travel guides and can change. Photos: Wikipedia / Wikimedia Commons (CC licenses).")}</p>`;
  }

  async function cachePhotos(btn) {
    const urls = Object.values(PHOTOS).map(p => p.src);
    let ok = 0;
    btn.disabled = true;
    try {
      const cache = await caches.open("photos-v1");
      for (const u of urls) {
        try {
          if (!(await cache.match(u))) { const r = await fetch(u, { mode: "no-cors" }); await cache.put(u, r); }
          ok++;
        } catch { /* skip */ }
        btn.textContent = TF.saving(ok, urls.length);
      }
      btn.textContent = TF.saved(ok, urls.length);
    } catch { btn.textContent = T("Couldn't save — try again on Wi-Fi"); btn.disabled = false; }
  }

  /* ───────── events ───────── */
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-tab],[data-day],[data-follow],[data-other],[data-undo],[data-pick],[data-place],[data-close],[data-taxi],[data-speak],[data-dish],[data-show],[data-seg],[data-follow-day],#cache-photos,#reset,#show-morning,#pv-save,[data-doc],[data-doc-del],[data-doc-ren],[data-docs],[data-lang]");
    if (!t) return;
    const d = t.dataset;
    if (d.lang) { if (d.lang !== LANG) { LANG = S.lang = d.lang; save(); applyLang(); closeSheet(); render(); } return; }
    if (d.tab) { st.tab = d.tab; closeSheet(); render(); window.scrollTo(0, 0); return; }
    if (d.day) { st.day = +d.day; render(); return; }
    if (d.follow) { S.choices[d.follow] = { state: "follow", pick: findBlock(d.follow).block.plan }; save(); render(); toast(T("✓ Following the plan")); return; }
    if (d.followDay) { DAYS[+d.followDay].blocks.filter(b => b.kind === "flex" && !S.choices[b.id]).forEach(b => S.choices[b.id] = { state: "follow", pick: b.plan }); save(); closeSheet(); render(); toast(T("✓ Today's plan set")); return; }
    if (d.other) { ideasSheet(d.other); return; }
    if (d.undo) { S.choices[d.undo] = { state: "follow", pick: findBlock(d.undo).block.plan }; save(); render(); return; }
    if (d.pick) {
      const [bid, iid] = d.pick.split("|"); const b = findBlock(bid).block;
      S.choices[bid] = { state: iid === b.plan ? "follow" : "swap", pick: iid }; save(); closeSheet(); render();
      const sv = iid !== b.plan && backupPlan().bySource[bid];
      toast(sv ? (sv.target ? TF.movedToast(IDEAS[sv.form].title, shortDay(sv.target.d.date)) : TF.noFit(b.slot === "daytrip")) : T("Plan updated")); return;
    }
    if (d.docDel) { const x = DOCS.find(z => z.id === d.docDel); if (x && confirm(TF.removeDoc(x.title))) docsTx("readwrite", s => s.delete(d.docDel)).then(loadDocs).then(() => { closeSheet(); render(); toast(T("Removed")); }); return; }
    if (d.docRen) { const x = DOCS.find(z => z.id === d.docRen); const v = x && prompt(T("Name this document"), x.title); if (v && v.trim()) docsTx("readonly", s => s.get(d.docRen)).then(full => docsTx("readwrite", s => s.put({ ...full, title: v.trim() }))).then(loadDocs).then(render); return; }
    if (d.doc) { openDoc(d.doc); return; }
    if (d.docs) { docsSheet(); return; }
    if (d.place) { e.preventDefault(); placeSheet(d.place); return; }
    if (d.close !== undefined) { closeSheet(); return; }
    if (d.taxi) { taxiCard(d.taxi); return; }
    if (d.speak) { e.stopPropagation(); speak(d.speak); return; }
    if (d.dish) { dishSheet(d.dish); return; }
    if (d.show) { const [main, lead, sub] = d.show.split("|"); bigShow(main, lead, sub); return; }
    if (d.seg) { st.foodSeg = d.seg; render(); return; }
    if (t.id === "cache-photos") { cachePhotos(t); return; }
    if (t.id === "reset") { if (confirm(T("Clear all your plan choices?"))) { S.choices = {}; save(); toast(T("Choices cleared")); } return; }
    if (t.id === "show-morning") { morningPopup(); return; }
    if (t.id === "pv-save") { S.priv = { address: $("#pv-address").value.trim(), notes: $("#pv-notes").value.trim() }; save(); render(); toast(T("✓ Saved on this phone")); return; }
  });
  document.addEventListener("change", e => {
    const d = e.target.dataset;
    if (d.pack !== undefined) { S.packed[d.pack] = e.target.checked; save(); render(); }
    if (d.todo) { S.todos[d.todo] = e.target.checked; save(); render(); }
    if (e.target.id === "doc-file" && e.target.files.length) addDocs([...e.target.files]);
  });
  document.addEventListener("input", e => {
    if (e.target.id === "q") {
      st.q = e.target.value; const pos = e.target.selectionStart; render();
      const q = $("#q"); q.focus(); q.setSelectionRange(pos, pos);
    }
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { maybeMorning(); if (st.tab === "today") render(); } });
  if ("speechSynthesis" in window) speechSynthesis.getVoices();

  applyLang();
  render();
  maybeMorning();
  loadDocs().then(() => { if (DOCS.length) render(); });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
