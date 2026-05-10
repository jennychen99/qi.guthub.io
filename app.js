const STORAGE_KEY = "accompanyJourney.settings.v2";

const defaultSettings = {
  momName: "妈妈",
  address: "",
  resolvedName: "",
  latitude: null,
  longitude: null,
  sleepTime: "23:00",
  wakeTime: "07:00",
  foodPreference: "清淡、温热、规律",
  foodAvoid: "辛辣、生冷、过油",
  reminderFocus: "记得吃早饭，午后少久坐，晚上早点休息。",
  customMessage: "妈，今天也别总是把自己放在最后。先好好吃饭，再慢慢做事。"
};

const greetings = [
  "愿晨光轻轻落在你的肩头，也愿今天的琐碎都变得温柔。",
  "风从窗前经过的时候，也替我轻声问候你：今天要好好照顾自己。",
  "愿你今日有热饭可吃，有清茶可饮，有片刻安静，也有一整天的安心。",
  "把今天过得慢一点、暖一点，不必着急，生活会在温柔里展开。",
  "愿今天的天空、饭菜和睡眠，都刚刚好地照顾到你。",
  "日子也许平常，但愿这一页小小的问候，能替我陪在你身边。",
  "今天也请把自己放在心上，先好好吃饭，再慢慢做事。",
  "愿你今日心情像晴光一样明朗，身体像春风一样轻松。",
  "若今天略有疲惫，那就把步子放慢一点，世界不会催得太紧。",
  "愿你被温柔的天气包围，被细碎的日常照顾，也被远方的惦念拥抱。",
  "今天不用太赶，也不用太撑。慢慢来，先把自己照顾好。",
  "愿这一小页陪在你旁边，提醒你喝水、吃饭，也提醒你被人惦记。"
];

const mealTemplates = {
  cool: {
    breakfast: ["山药小米粥 + 水煮蛋 + 温豆浆", "南瓜粥 + 全麦面包 + 鸡蛋", "红枣燕麦粥 + 蒸玉米 + 牛奶"],
    lunch: ["清蒸鱼 + 西兰花 + 米饭 + 紫菜汤", "番茄鸡胸肉 + 时蔬 + 杂粮饭", "香菇炖豆腐 + 青菜 + 小米饭"],
    dinner: ["莲藕排骨汤 + 青菜 + 少量米饭", "番茄蛋花汤 + 清炒时蔬 + 山药", "菌菇汤面 + 菠菜 + 煎蛋"]
  },
  warm: {
    breakfast: ["豆浆 + 鸡蛋 + 玉米", "燕麦牛奶 + 少量水果 + 全麦面包", "温粥 + 鸡蛋 + 清淡小菜"],
    lunch: ["清蒸虾 + 时蔬 + 米饭", "芹菜炒牛肉 + 紫米饭 + 冬瓜汤", "番茄炒蛋 + 西兰花 + 杂粮饭"],
    dinner: ["丝瓜蛋汤 + 青菜 + 少量米饭", "清炒时蔬 + 豆腐 + 小米粥", "冬瓜虾皮汤 + 蒸南瓜"]
  },
  hot: {
    breakfast: ["绿豆百合粥 + 鸡蛋 + 清淡小菜", "燕麦粥 + 水果 + 全麦面包", "豆浆 + 紫薯 + 水煮蛋"],
    lunch: ["清蒸鱼 + 苦瓜炒蛋 + 米饭", "冬瓜汤 + 青菜 + 鸡胸肉", "凉拌木耳 + 番茄炒蛋 + 杂粮饭"],
    dinner: ["南瓜粥 + 清炒丝瓜", "百合莲子汤 + 时蔬", "山药粥 + 凉拌黄瓜 + 蒸蛋"]
  }
};

const careData = {
  good: {
    title: "今天状态不错，也要把舒服延长下去",
    advice: ["保持规律吃饭和喝水，不要因为精神好就把事情排得太满。", "可以散步 15–30 分钟，活动到微微舒展即可。", "午后如果困倦，闭眼休息 10–20 分钟，不必硬撑。"],
    food: ["饮食保持均衡：主食、蔬菜、蛋白质都要有。", "适合清淡家常菜，不要过油过咸。", "按自己的饮食偏好调整，但不要漏掉早餐。"],
    words: "今天状态好，我也放心一点。但你还是别太忙，身体舒服的时候，更应该温柔地对待自己。",
    notes: "状态好不等于可以透支，规律作息仍然最重要。"
  },
  tired: {
    title: "今天先把节奏放慢一点",
    advice: ["减少不必要的家务和奔波，把要紧的事情优先处理。", "每隔一段时间坐下或躺下休息一会儿，别连续劳累。", "晚上尽量按设置的入睡时间休息。"],
    food: ["适合热粥、鸡蛋、鱼肉、豆腐等温和且有营养的食物。", "少喝浓茶和咖啡，避免影响睡眠。", "疲惫时也要吃正餐，不要只靠零食或水果。"],
    words: "如果今天有点累，就不要勉强自己。慢一点也没关系，我更希望你舒服、安心。",
    notes: "若长期明显乏力或伴随胸闷、头晕等症状，应及时咨询医生。"
  },
  cold: {
    title: "感冒时别硬撑，先让身体恢复",
    advice: ["减少外出和劳累，保持室内通风但避免直吹冷风。", "多喝温水，早晚注意保暖。", "若需要用药，请遵医嘱或按药品说明使用，不要随意混药。"],
    food: ["适合热粥、清汤面、蒸蛋、炖菜等容易消化的食物。", "饮食以温热、清淡、少油为主。", "暂时少吃辛辣、生冷、过甜食物。"],
    words: "感冒了就先别逞强。今天最重要的不是做多少事，而是让身体一点点好起来。",
    notes: "若症状持续加重、咳嗽明显、胸闷或长时间不缓解，应及时就医。"
  },
  fever: {
    title: "发烧时优先休息，密切观察体温",
    advice: ["尽量卧床或安静休息，减少体力活动。", "少量多次补水，避免脱水。", "记录体温变化；如需退热药，请遵医嘱或按药品说明使用。"],
    food: ["适合清淡流质或半流质，如粥、汤、面、蒸蛋。", "食欲不好时少量多餐，不必强迫一次吃很多。", "避免油腻、辛辣和刺激性食物。"],
    words: "如果发烧了，其他事情都可以先放一放。今天要安安静静地把身体养回来。",
    notes: "若高热持续不退、精神状态差、呼吸困难、持续呕吐、意识不清，应尽快就医。"
  },
  heat: {
    title: "上火时少熬夜，饮食清一点",
    advice: ["减少熬夜，晚上尽量早点休息。", "多喝温水，避免过度焦躁和劳累。", "少吃辛辣、油炸、重口味食物。"],
    food: ["适合冬瓜、百合、莲子、绿叶菜等清淡食物。", "可以喝温水、淡汤，饮食少油少辣。", "少吃过甜、过咸和煎炸食物。"],
    words: "如果今天觉得上火或烦躁，就给自己一点缓冲。慢慢吃饭，慢慢喝水，今晚早点睡。",
    notes: "若口腔溃疡严重、疼痛明显、持续不适或反复发热，应及时就医。"
  },
  stomach: {
    title: "肠胃不舒服时，先吃温和容易消化的",
    advice: ["减少油腻和刺激性食物，避免暴饮暴食。", "注意腹部保暖，暂时不要吃太凉的东西。", "如果腹泻、呕吐明显，要注意补水。"],
    food: ["适合米粥、清汤面、蒸蛋、软米饭等温和食物。", "少量多餐，先不要吃过多粗纤维或油炸食物。", "避免生冷、辛辣、浓茶、酒类。"],
    words: "肠胃不舒服的时候，今天就吃简单一点、热乎一点。别急着把状态拉满，先让身体缓过来。",
    notes: "若腹痛剧烈、持续呕吐、便血、明显脱水或症状加重，应及时就医。"
  }
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultSettings };
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return { ...defaultSettings };
  }
}

function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

function el(id) { return document.getElementById(id); }

function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}

function pickDaily(items, extra = 0) {
  const now = new Date();
  return items[(dayOfYear(now) + extra) % items.length];
}

function formatDateCN(date) {
  const week = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 · ${week[date.getDay()]}`;
}

function getTimeGreeting(hour) {
  if (hour < 6) return "夜深了";
  if (hour < 11) return "早上好";
  if (hour < 14) return "中午好";
  if (hour < 18) return "下午好";
  if (hour < 22) return "晚上好";
  return "该休息啦";
}

function weatherCodeToText(code) {
  const map = {
    0: "晴朗", 1: "大致晴", 2: "局部多云", 3: "阴天", 45: "有雾", 48: "雾凇",
    51: "小毛毛雨", 53: "毛毛雨", 55: "较强毛毛雨", 61: "小雨", 63: "中雨", 65: "大雨",
    71: "小雪", 73: "中雪", 75: "大雪", 80: "阵雨", 81: "较强阵雨", 82: "强阵雨", 95: "雷暴"
  };
  return map[code] || "天气平稳";
}

function weatherIcon(text) {
  if (text.includes("晴")) return "☀";
  if (text.includes("雨")) return "☔";
  if (text.includes("雪")) return "❄";
  if (text.includes("雾")) return "♨";
  if (text.includes("雷")) return "⚡";
  if (text.includes("云") || text.includes("阴")) return "☁";
  return "◌";
}

function getClothingSuggestion(minTemp, maxTemp, rainProb, weatherText) {
  let base;
  if (maxTemp >= 30) base = "今天偏热，适合轻薄透气的衣物；如果长时间待在空调房，可以备一件薄外搭。";
  else if (maxTemp >= 24) base = "今天温度比较舒适，薄衬衫或短袖都可以，早晚可以加一件轻薄外套。";
  else if (maxTemp >= 18) base = "今天略有凉意，建议长袖或薄外套，早晚别让风吹着。";
  else if (maxTemp >= 12) base = "今天偏凉，适合卫衣、针织衫或稍厚一点的外套。";
  else base = "今天较冷，建议穿厚外套，注意颈部、腹部和腿脚保暖。";
  if (rainProb >= 40 || weatherText.includes("雨")) base += " 外出记得带伞，鞋子尽量选防滑、舒适的。";
  if (minTemp !== null && maxTemp - minTemp >= 8) base += " 今天温差较明显，可以采用分层穿法，热了方便脱，冷了能及时加。";
  return base;
}

function buildMealPlan(maxTemp, settings) {
  let group = "warm";
  if (maxTemp >= 28) group = "hot";
  else if (maxTemp <= 18) group = "cool";
  const seed = (settings.momName || "妈妈").length;
  const breakfast = pickDaily(mealTemplates[group].breakfast, seed);
  const lunch = pickDaily(mealTemplates[group].lunch, seed + 2);
  const dinner = pickDaily(mealTemplates[group].dinner, seed + 4);
  const pref = settings.foodPreference ? `偏好：${settings.foodPreference}。` : "";
  const avoid = settings.foodAvoid ? `注意少吃：${settings.foodAvoid}。` : "";
  return `
    <ul>
      <li><strong>早餐：</strong>${breakfast}</li>
      <li><strong>午餐：</strong>${lunch}</li>
      <li><strong>晚餐：</strong>${dinner}</li>
      <li><strong>补充：</strong>${pref}${avoid}别将就着不吃，热乎、规律、不过量最稳妥。</li>
    </ul>
  `;
}

function getWaterTip(maxTemp) {
  let ml = "1500–1700 ml";
  if (maxTemp >= 30) ml = "1700–2200 ml";
  else if (maxTemp <= 15) ml = "1400–1600 ml";
  const hour = new Date().getHours();
  if (hour < 11) return `今日建议饮水量约 ${ml}。上午可以先喝 1–2 杯温水，慢慢补水。`;
  if (hour < 17) return `今日建议饮水量约 ${ml}。中午到下午别忙忘了喝水，可以少量多次。`;
  return `今日建议饮水量约 ${ml}。晚上适量补水即可，睡前不要一次喝太多。`;
}

function parseTimeToMinutes(value) {
  const [h, m] = (value || "23:00").split(":").map(Number);
  return h * 60 + m;
}

function getSleepMessage(settings) {
  const now = new Date();
  const current = now.getHours() * 60 + now.getMinutes();
  const target = parseTimeToMinutes(settings.sleepTime || "23:00");
  const wake = settings.wakeTime || "07:00";

  let diff = target - current;
  if (diff < -30 || current < 360) {
    return `已经接近或进入休息时间了。今晚尽量放下事情，好好睡一觉，明天 ${wake} 左右再慢慢醒来。`;
  }
  if (diff <= 30) return `快到设置的入睡时间 ${settings.sleepTime} 了。可以开始洗漱、放下手机，让身体慢慢安静下来。`;
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `建议 ${settings.sleepTime} 左右入睡，距离休息还有 ${h} 小时 ${m} 分钟。今天也请给自己留一点安静时间。`;
}

async function geocodeAddress(address) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(address)}&count=1&language=zh&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("地址解析失败");
  const data = await res.json();
  if (!data.results || data.results.length === 0) throw new Error("没有找到匹配地点");
  const r = data.results[0];
  return {
    name: [r.name, r.admin1, r.country].filter(Boolean).join(" · "),
    latitude: r.latitude,
    longitude: r.longitude
  };
}

function getCurrentPositionPromise() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("浏览器不支持定位"));
    navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 });
  });
}

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("天气读取失败");
  return res.json();
}

async function resolveWeatherSource(settings) {
  if (Number.isFinite(settings.latitude) && Number.isFinite(settings.longitude)) {
    return { lat: settings.latitude, lon: settings.longitude, label: settings.resolvedName || settings.address || "已设置地点" };
  }
  if (settings.address) {
    const result = await geocodeAddress(settings.address);
    const updated = { ...settings, resolvedName: result.name, latitude: result.latitude, longitude: result.longitude };
    saveSettings(updated);
    return { lat: result.latitude, lon: result.longitude, label: result.name };
  }
  const position = await getCurrentPositionPromise();
  return { lat: position.coords.latitude, lon: position.coords.longitude, label: "当前位置" };
}

async function initHomePage() {
  if (document.body.dataset.page !== "home") return;
  const settings = loadSettings();
  const now = new Date();
  el("dateText").textContent = formatDateCN(now);
  el("homeGreetingTitle").textContent = `${getTimeGreeting(now.getHours())}，${settings.momName || "妈妈"}`;
  el("dailyGreeting").textContent = pickDaily(greetings, (settings.momName || "妈妈").length);
  el("personalMessage").textContent = settings.customMessage || defaultSettings.customMessage;
  el("sleepText").textContent = getSleepMessage(settings);

  try {
    const source = await resolveWeatherSource(settings);
    el("locationText").textContent = source.label;
    const data = await fetchWeather(source.lat, source.lon);
    const cur = data.current;
    const daily = data.daily;
    const desc = weatherCodeToText(cur.weather_code);
    const maxTemp = daily.temperature_2m_max[0];
    const minTemp = daily.temperature_2m_min[0];
    const rainProb = daily.precipitation_probability_max[0] ?? 0;

    el("weatherNow").textContent = desc;
    el("weatherTemp").textContent = `${Math.round(cur.temperature_2m)}°C`;
    el("weatherIcon").textContent = weatherIcon(desc);
    el("weatherDetail").textContent = `今日 ${Math.round(minTemp)}°C ~ ${Math.round(maxTemp)}°C，体感约 ${Math.round(cur.apparent_temperature)}°C，相对湿度 ${cur.relative_humidity_2m}% ，降水概率约 ${rainProb}% 。`;
    el("clothingText").textContent = getClothingSuggestion(minTemp, maxTemp, rainProb, desc);
    el("mealText").innerHTML = buildMealPlan(maxTemp, settings);
    el("waterText").textContent = getWaterTip(maxTemp);
  } catch (err) {
    el("locationText").textContent = "需要设置地址";
    el("weatherNow").textContent = "天气未读取";
    el("weatherTemp").textContent = "--";
    el("weatherIcon").textContent = "◌";
    el("weatherDetail").innerHTML = `可以到 <a href="settings.html">设置页</a> 填写城市/区县，或允许浏览器定位。`;
    el("clothingText").textContent = "今天先按通用建议：偏凉就加薄外套，偏热就穿轻薄透气衣物，外出前再看一眼实时天气。";
    el("mealText").innerHTML = buildMealPlan(24, settings);
    el("waterText").textContent = getWaterTip(24);
  }

  const waterButton = el("waterButton");
  if (waterButton) {
    waterButton.addEventListener("click", () => {
      el("waterFeedback").textContent = `很好，${settings.momName || "妈妈"}今天也有认真照顾自己。`;
    });
  }

  const notifyButton = el("notifyButton");
  if (notifyButton) {
    notifyButton.addEventListener("click", requestNotificationPermission);
  }

  setInterval(() => {
    el("sleepText").textContent = getSleepMessage(loadSettings());
    maybeFireSleepNotification();
  }, 60000);
}

async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    alert("当前浏览器不支持通知提醒。页面内仍会显示休息提醒。");
    return;
  }
  const permission = await Notification.requestPermission();
  if (permission === "granted") alert("已开启提醒。网页打开时，会在接近入睡时间时提示休息。");
  else alert("没有获得通知权限。可以继续使用页面内提醒。");
}

function maybeFireSleepNotification() {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const settings = loadSettings();
  const now = new Date();
  const key = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const target = parseTimeToMinutes(settings.sleepTime);
  const current = now.getHours() * 60 + now.getMinutes();
  const last = localStorage.getItem("accompanyJourney.sleepNoticeDate");
  if (current >= target && current <= target + 5 && last !== key) {
    new Notification("陪伴之旅", { body: `${settings.momName || "妈妈"}，快到休息时间了。今天也该慢慢睡啦。` });
    localStorage.setItem("accompanyJourney.sleepNoticeDate", key);
  }
}

function initCarePage() {
  if (document.body.dataset.page !== "care") return;
  const settings = loadSettings();
  el("careGreetingTitle").textContent = `${settings.momName || "妈妈"}，今天感觉怎么样？`;
  const buttons = Array.from(document.querySelectorAll(".status-button"));

  function render(status) {
    const data = careData[status] || careData.good;
    el("careTitle").textContent = data.title;
    el("careAdvice").innerHTML = data.advice.map(x => `<li>${x}</li>`).join("");
    el("careFood").innerHTML = data.food.map(x => `<li>${x}</li>`).join("");
    el("careWords").textContent = data.words;
    el("careNotes").textContent = data.notes;
    buttons.forEach(btn => btn.classList.toggle("active", btn.dataset.status === status));
    localStorage.setItem("accompanyJourney.lastStatus", status);
  }

  buttons.forEach(btn => btn.addEventListener("click", () => render(btn.dataset.status)));
  render(localStorage.getItem("accompanyJourney.lastStatus") || "good");
}

function initSettingsPage() {
  if (document.body.dataset.page !== "settings") return;
  const settings = loadSettings();
  const fields = ["momName", "address", "sleepTime", "wakeTime", "foodPreference", "foodAvoid", "reminderFocus", "customMessage"];
  fields.forEach(id => { if (el(id)) el(id).value = settings[id] || ""; });
  updateGeoResult(settings);

  el("resolveAddressButton").addEventListener("click", async () => {
    const address = el("address").value.trim();
    if (!address) {
      el("geoResult").textContent = "请先填写城市、区县或地址关键词。";
      return;
    }
    el("geoResult").textContent = "正在解析地址……";
    try {
      const result = await geocodeAddress(address);
      const updated = { ...loadSettings(), address, resolvedName: result.name, latitude: result.latitude, longitude: result.longitude };
      saveSettings(updated);
      updateGeoResult(updated);
    } catch (err) {
      el("geoResult").textContent = `解析失败：${err.message}。可以尝试只填城市或区县。`;
    }
  });

  el("useGpsButton").addEventListener("click", async () => {
    el("geoResult").textContent = "正在读取当前位置……";
    try {
      const pos = await getCurrentPositionPromise();
      const updated = { ...loadSettings(), resolvedName: "当前位置", latitude: pos.coords.latitude, longitude: pos.coords.longitude };
      saveSettings(updated);
      updateGeoResult(updated);
    } catch (err) {
      el("geoResult").textContent = "无法读取当前位置。可以改为手动填写城市/区县。";
    }
  });

  el("settingsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const old = loadSettings();
    const next = { ...old };
    fields.forEach(id => { next[id] = el(id).value.trim(); });
    // 如果地址文字改了，旧坐标可能不再对应，保存时清除坐标，提示重新解析。
    if (next.address !== old.address) {
      next.resolvedName = "";
      next.latitude = null;
      next.longitude = null;
    }
    saveSettings(next);
    updateGeoResult(next);
    el("saveResult").textContent = "已保存。回到首页后会使用新的称呼、地址、作息和偏好。";
  });

  el("resetButton").addEventListener("click", () => {
    if (!confirm("确认恢复默认设置吗？")) return;
    saveSettings({ ...defaultSettings });
    location.reload();
  });
}

function updateGeoResult(settings) {
  const box = el("geoResult");
  if (!box) return;
  if (Number.isFinite(settings.latitude) && Number.isFinite(settings.longitude)) {
    box.textContent = `已定位：${settings.resolvedName || settings.address || "已设置地点"}（${settings.latitude.toFixed(3)}, ${settings.longitude.toFixed(3)}）`;
  } else if (settings.address) {
    box.textContent = "已保存地址文字，但尚未解析坐标。点击“解析地址”后天气会更稳定。";
  } else {
    box.textContent = "尚未设置地址。建议填写城市或区县，例如“武汉 洪山区”。";
  }
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

document.addEventListener("DOMContentLoaded", () => {
  registerServiceWorker();
  initHomePage();
  initCarePage();
  initSettingsPage();
});
