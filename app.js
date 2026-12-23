const STORAGE_KEY = "calm_decision_desk_history_v3";

const PRESETS = [
  {
    label: "买耳机 vs 留钱旅游",
    keywords: ["耳机", "旅游", "2000", "新款"],
    dilemma: "有 2000 块预算，纠结买新耳机还是先留着以后旅游用。",
    optionA: "先买新耳机",
    optionB: "先攒着以后旅游",
    context: "旧耳机目前完好，只是想体验新款的新功能。",
    reversibility: "高度可逆",
    blindspot: {
      brief: "核心区别在于“立刻获得高频使用的硬件升级”还是“保留这笔钱作为未来出行的预留预算”。",
      detailed: "这不是“花钱 vs 放弃旅游”的二选一，而是同一笔预算的先后分配：买耳机是现在拿到新款功能提升，攒着是加快下次出行的预算进度。",
    },
    worstCase: {
      brief: "还需你确认：买完耳机后，你的旅游计划大概会延后多久？新款的哪些新功能是你平时真正用得上的？",
      detailed: "1）如果把这 2000 块花掉，你原本打算旅游的时间会不会被迫推迟很久？2）对比现有耳机，新款带来的具体升级（如降噪、佩戴或连接体验）值不值这段等待时间？",
    },
    clashA: {
      brief: "立刻享受到新款功能提升，代价是旅游攒钱进度暂时往后挪一点。",
      detailed: "优点是日常使用频率高、马上就能体验到新款改进；现实成本是旅游预算要重新补回这 2000 块，可能让出行稍微延后。",
    },
    clashB: {
      brief: "旅游预算更宽裕、选择更灵活，代价是暂时错过体验新款的阶段。",
      detailed: "优点是现金流更充裕、出行计划不受挤压；现实成本是这段时间继续用旧耳机，后续如果还是想买新款，需要再安排一次预算。",
    },
    action: {
      brief: "写下新款比旧耳机多出的 1 个你最在意的具体功能，以及买完它后攒回 2000 块需要几周。",
      detailed: "花 10 分钟列两行数字：① 新款最打动你的 1–2 个具体功能升级；② 如果现在买了，你大概需要多长时间补回这 2000 块预算。",
    },
  },
  {
    label: "投不投 15K 岗位",
    keywords: ["投", "岗位", "面试", "jd", "工作", "resume", "简历"],
    dilemma: "看到一个写着“需要 1–3 年经验”的 15K AI 产品岗，纠结现在直接投还是再打磨两周。",
    optionA: "先投递并附作品集",
    optionB: "再完善两周后投",
    context: "目前作品集已有核心成品，但不确定年限要求是不是硬门槛。",
    reversibility: "高度可逆",
    blindspot: {
      brief: "核心差异在于“更早获得市场真实反馈”还是“多花两周把展示材料再打磨一轮”。",
      detailed: "两周后再投不等于放弃机会，现在先投也不代表没有改进空间；主要区别是你想先拿外部反馈再改，还是先按自己的判断改。",
    },
    worstCase: {
      brief: "还需你确认：这个岗位是不是近期就截止招聘？你心里最希望两周内补齐的具体短板是哪一块？",
      detailed: "1）招聘方一般是否接受用作品集抵消部分经验年限？2）如果你决定再等两周，有没有明确知道要补的 1–2 个具体缺口，而不是笼统的“感觉还不够好”？",
    },
    clashA: {
      brief: "能最快知道市场反馈，代价是要接受可能未获回复或需要边聊边补细节。",
      detailed: "能早点拿到招聘端真实反应、省下闭门猜测的时间；现实成本是如果材料里还有明显漏洞，可能错失这一次初筛机会。",
    },
    clashB: {
      brief: "材料可以准备得更扎实，代价是可能错过这批面试窗口且缺少外部校准。",
      detailed: "准备过程更从容、展示细节更完整；现实成本是这段时间岗位可能已经进入终面或关闭，同时改动方向未必贴合面试官关注点。",
    },
    action: {
      brief: "对照 JD 逐条标出已满足和未满足的项，看看真正影响初筛的是哪 1 条。",
      detailed: "花 10 分钟打开 JD，用两色笔标出“已具备的作品证据”和“暂时缺的部分”，据此判断先投还是补完关键项再投。",
    },
  },
  {
    label: "买不买 600 元外套",
    keywords: ["买", "外套", "衣服", "花钱", "元", "值得", "消费", "下单"],
    dilemma: "看中一件 600 元的极简风外套，挺喜欢版型，犹豫现在下单还是先观望几天。",
    optionA: "现在下单",
    optionB: "先观望几天",
    context: "还没检查家里现有下装搭配情况。",
    reversibility: "高度可逆",
    blindspot: {
      brief: "核心差异在于“提前拿到并试穿确认”还是“多留几天看热度是否消退、再确认实穿度”。",
      detailed: "在支持无理由退货的前提下，两个选项都可以低成本调整；关键差别是你更愿意靠实物试穿判断，还是靠时间冷静筛选。",
    },
    worstCase: {
      brief: "还需你确认：这件是否支持 7 天无理由退货？近期是否有断码风险？",
      detailed: "1）如果支持退货且不急着剪吊牌，买回来试穿后再留/退的实际成本有多低？2）它和你现有衣柜里的衣服好不好搭？",
    },
    clashA: {
      brief: "能尽快看到实物和上身效果，代价是可能需要花时间退货或占用 600 元预算。",
      detailed: "直接解决“到底合不合适”的猜测，若确实百搭就能早点穿；现实成本是短期占用 600 元，若不满意还要走退货流程。",
    },
    clashB: {
      brief: "暂不花钱也不折腾退换，代价是如果尺码刚好卖完可能买不到。",
      detailed: "零资金占用、零退货麻烦，同时能过滤掉短暂的冲动；现实成本是遇到断货或优惠结束时，需要再另找替代款。",
    },
    action: {
      brief: "看一眼商品页的退货规则，顺手数出家里能配它的 2–3 件现有单品。",
      detailed: "花 10 分钟确认两件事：商品是否支持免费退换，以及家里现有衣柜里至少能配出几套你愿意穿出门的搭配。",
    },
  },
];

const TONE_LABELS = {
  brief: "精简",
  detailed: "展开",
};

const state = {
  tone: "brief",
  history: loadHistory(),
  currentVerdict: null,
  timerSeconds: 600,
  timerId: null,
};

const el = {
  presetChips: document.getElementById("presetChips"),
  form: document.getElementById("decisionForm"),
  submitBtn: document.getElementById("submitBtn"),
  modePill: document.getElementById("modePill"),
  sourceNote: document.getElementById("sourceNote"),
  dilemmaInput: document.getElementById("dilemmaInput"),
  optionA: document.getElementById("optionA"),
  optionB: document.getElementById("optionB"),
  contextInput: document.getElementById("contextInput"),
  formError: document.getElementById("formError"),
  toneBtns: document.querySelectorAll(".seg-btn"),
  verdictSection: document.getElementById("verdictSection"),
  verdictId: document.getElementById("verdictId"),
  verdictTone: document.getElementById("verdictTone"),
  verdictTime: document.getElementById("verdictTime"),
  verdictQuestion: document.getElementById("verdictQuestion"),
  verdictBlindspot: document.getElementById("verdictBlindspot"),
  reversibilityTag: document.getElementById("reversibilityTag"),
  verdictWorst: document.getElementById("verdictWorst"),
  clashTitleA: document.getElementById("clashTitleA"),
  clashBodyA: document.getElementById("clashBodyA"),
  clashTitleB: document.getElementById("clashTitleB"),
  clashBodyB: document.getElementById("clashBodyB"),
  verdictAction: document.getElementById("verdictAction"),
  timerDisplay: document.getElementById("timerDisplay"),
  timerToggleBtn: document.getElementById("timerToggleBtn"),
  timerResetBtn: document.getElementById("timerResetBtn"),
  copyBtn: document.getElementById("copyBtn"),
  resetFormBtn: document.getElementById("resetFormBtn"),
  historyBtn: document.getElementById("historyBtn"),
  historyCount: document.getElementById("historyCount"),
  historyDrawer: document.getElementById("historyDrawer"),
  drawerBackdrop: document.getElementById("drawerBackdrop"),
  closeDrawerBtn: document.getElementById("closeDrawerBtn"),
  historyList: document.getElementById("historyList"),
  clearHistoryBtn: document.getElementById("clearHistoryBtn"),
  toast: document.getElementById("toast"),
};

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history.slice(0, 30)));
  updateHistoryBadge();
}

function updateHistoryBadge() {
  el.historyCount.textContent = String(state.history.length);
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.hidden = false;
  clearTimeout(showToast._tid);
  showToast._tid = setTimeout(() => {
    el.toast.hidden = true;
  }, 2200);
}

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function matchPreset(text) {
  const lower = text.toLowerCase();
  return PRESETS.find((p) => p.keywords.some((k) => lower.includes(k))) || null;
}

function buildVerdict(dilemma, optionA, optionB, tone) {
  const matched = matchPreset(dilemma);
  const labelA = optionA || "选项 A";
  const labelB = optionB || "选项 B";
  const idNum = String(state.history.length + 1).padStart(3, "0");
  const mode = tone === "detailed" ? "detailed" : "brief";

  if (matched) {
    return {
      id: idNum,
      time: formatNow(),
      tone: mode,
      question: dilemma,
      labelA: optionA || matched.optionA,
      labelB: optionB || matched.optionB,
      reversibility: matched.reversibility,
      blindspot: matched.blindspot[mode],
      worstCase: matched.worstCase[mode],
      clashA: matched.clashA[mode],
      clashB: matched.clashB[mode],
      action: matched.action[mode],
    };
  }

  return {
    id: idNum,
    time: formatNow(),
    tone: mode,
    question: dilemma,
    labelA,
    labelB,
    reversibility: "视情况而定",
    blindspot: "核心差异在于两个选项各自占用的资源（时间、预算或精力）以及顺序先后，并不必然互相排斥。",
    worstCase: "还需你结合自身情况确认：哪个选项更容易调整或撤回？哪个对后续安排影响更大？",
    clashA: `选「${labelA}」需要优先投入相应资源，可能会让另一件事顺延，但能提前拿到该选项的实际收益。`,
    clashB: `选「${labelB}」会优先保留现有弹性或推进另一件事，延后并不等于放弃「${labelA}」。`,
    action: "花 10 分钟写下 1 个你最在意的核心标准，再补一条题目里没说清的现实前提。",
  };
}

function renderVerdict(v) {
  state.currentVerdict = v;
  resetTimer();

  el.verdictId.textContent = `梳理单 #${v.id}`;
  el.verdictTone.textContent = TONE_LABELS[v.tone] || "精简";
  el.verdictTone.dataset.tone = v.tone;
  el.verdictTime.textContent = v.time;
  el.verdictQuestion.textContent = `“${v.question}”`;
  el.verdictBlindspot.textContent = v.blindspot;
  el.reversibilityTag.textContent = v.reversibility;
  el.verdictWorst.textContent = v.worstCase;
  el.clashTitleA.textContent = `选「${v.labelA}」的成本`;
  el.clashBodyA.textContent = v.clashA;
  el.clashTitleB.textContent = `选「${v.labelB}」的成本`;
  el.clashBodyB.textContent = v.clashB;
  el.verdictAction.textContent = v.action;

  if (v.source === "deepseek") {
    el.sourceNote.textContent = `本次梳理由真实模型 ${v.model || "DeepSeek-V3"} 生成（密钥仅存放于后端，前端不可见）。`;
    el.modePill.textContent = "已接真 AI";
    el.modePill.dataset.live = "true";
  } else {
    el.sourceNote.textContent = v.fallbackReason
      ? `后端暂未就绪（${v.fallbackReason}），已先用本地示例兜底。`
      : "当前为本地示例。运行 node server.js 后即可调用真实 DeepSeek-V3。";
    el.modePill.textContent = "演示兜底";
    delete el.modePill.dataset.live;
  }

  el.verdictSection.hidden = false;
  el.verdictSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderHistory() {
  if (!state.history.length) {
    el.historyList.innerHTML = `<p class="empty-state">还没有记录。先写一件正在犹豫的事试试。</p>`;
    return;
  }
  el.historyList.innerHTML = state.history
    .map(
      (item, idx) => `
      <button type="button" class="history-item" data-idx="${idx}">
        <p class="history-q">${escapeHtml(item.question)}</p>
        <span class="history-meta">#${item.id} · ${TONE_LABELS[item.tone] || "精简"} · ${item.time}</span>
      </button>`
    )
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatTimer(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function resetTimer() {
  clearInterval(state.timerId);
  state.timerId = null;
  state.timerSeconds = 600;
  el.timerDisplay.textContent = formatTimer(state.timerSeconds);
  el.timerToggleBtn.textContent = "开始 10 分钟倒计时";
}

function toggleTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
    el.timerToggleBtn.textContent = "继续倒计时";
    return;
  }
  el.timerToggleBtn.textContent = "暂停";
  state.timerId = setInterval(() => {
    state.timerSeconds -= 1;
    el.timerDisplay.textContent = formatTimer(Math.max(0, state.timerSeconds));
    if (state.timerSeconds <= 0) {
      resetTimer();
      showToast("10 分钟到啦，去核实了吗？");
    }
  }, 1000);
}

function initPresets() {
  el.presetChips.innerHTML = PRESETS.map(
    (p, i) => `<button type="button" class="chip-btn" data-preset="${i}">${p.label}</button>`
  ).join("");

  el.presetChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-preset]");
    if (!btn) return;
    const preset = PRESETS[Number(btn.dataset.preset)];
    el.dilemmaInput.value = preset.dilemma;
    el.optionA.value = preset.optionA;
    el.optionB.value = preset.optionB;
    el.contextInput.value = preset.context || "";
    el.formError.hidden = true;
    el.dilemmaInput.focus();
  });
}

function initEvents() {
  el.toneBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tone = btn.dataset.tone;
      el.toneBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
    });
  });

  el.form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const dilemma = el.dilemmaInput.value.trim();
    if (dilemma.length < 4) {
      el.formError.textContent = "至少写 4 个字，我才能帮你理清。";
      el.formError.hidden = false;
      el.dilemmaInput.focus();
      return;
    }
    el.formError.hidden = true;

    const optionA = el.optionA.value.trim();
    const optionB = el.optionB.value.trim();
    const context = el.contextInput.value.trim();
    const originalText = el.submitBtn.textContent;
    el.submitBtn.disabled = true;
    el.submitBtn.textContent = "正在帮你理清…";

    let verdict;
    try {
      const resp = await fetch("/api/decide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dilemma, optionA, optionB, context, tone: state.tone }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(data.error || `接口状态 ${resp.status}`);
      }
      const idNum = String(state.history.length + 1).padStart(3, "0");
      verdict = {
        id: idNum,
        time: formatNow(),
        tone: state.tone,
        question: dilemma,
        source: "deepseek",
        model: data.model,
        labelA: data.labelA,
        labelB: data.labelB,
        reversibility: data.reversibility,
        blindspot: data.blindspot,
        worstCase: data.worstCase,
        clashA: data.clashA,
        clashB: data.clashB,
        action: data.action,
      };
    } catch (err) {
      verdict = buildVerdict(dilemma, optionA, optionB, state.tone);
      verdict.source = "demo";
      verdict.fallbackReason = err.message === "Failed to fetch" ? "未启动本地后端" : err.message;
      showToast("未连上真 AI，已切换本地示例");
    } finally {
      el.submitBtn.disabled = false;
      el.submitBtn.textContent = originalText;
    }

    state.history.unshift(verdict);
    saveHistory();
    renderVerdict(verdict);
  });

  el.timerToggleBtn.addEventListener("click", toggleTimer);
  el.timerResetBtn.addEventListener("click", resetTimer);

  el.copyBtn.addEventListener("click", async () => {
    const v = state.currentVerdict;
    if (!v) return;
    const text = [
      `【冷静决策台 · 梳理单 #${v.id}（${TONE_LABELS[v.tone] || "精简"}）】`,
      `纠结：${v.question}`,
      `▸ 核心差异：${v.blindspot}`,
      `▸ 还需确认的条件（${v.reversibility}）：${v.worstCase}`,
      `▸ 选「${v.labelA}」的成本：${v.clashA}`,
      `▸ 选「${v.labelB}」的成本：${v.clashB}`,
      `▸ 接下来 10 分钟先做：${v.action}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("已复制");
    } catch {
      showToast("复制失败，请手动选中复制");
    }
  });

  el.resetFormBtn.addEventListener("click", () => {
    el.dilemmaInput.value = "";
    el.optionA.value = "";
    el.optionB.value = "";
    el.contextInput.value = "";
    el.verdictSection.hidden = true;
    resetTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
    el.dilemmaInput.focus();
  });

  el.historyBtn.addEventListener("click", () => {
    renderHistory();
    el.historyDrawer.hidden = false;
    el.historyBtn.setAttribute("aria-expanded", "true");
  });

  const closeDrawer = () => {
    el.historyDrawer.hidden = true;
    el.historyBtn.setAttribute("aria-expanded", "false");
  };

  el.closeDrawerBtn.addEventListener("click", closeDrawer);
  el.drawerBackdrop.addEventListener("click", closeDrawer);

  el.historyList.addEventListener("click", (e) => {
    const item = e.target.closest("[data-idx]");
    if (!item) return;
    const v = state.history[Number(item.dataset.idx)];
    if (v) {
      renderVerdict(v);
      closeDrawer();
    }
  });

  el.clearHistoryBtn.addEventListener("click", () => {
    state.history = [];
    saveHistory();
    renderHistory();
    showToast("历史记录已清空");
  });
}

initPresets();
initEvents();
updateHistoryBadge();
