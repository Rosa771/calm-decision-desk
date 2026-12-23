const DEPTH_RULES = {
  brief: "输出风格：精简。每个字段用 1 句话把重点讲清，克制、准确、不废话。",
  detailed: "输出风格：展开。每个字段用 2 句话左右把权衡边界和条件讲清楚，依然保持平实克制，不凑字数。",
};

function buildSystemPrompt(tone) {
  const depthRule = DEPTH_RULES[tone] || DEPTH_RULES.brief;
  return [
    "你是“冷静决策台”的客观决策梳理助手。你的职责不是替用户拍板，也不是演“犀利导师”，而是把二选一里的客观差异、未知条件和真实成本摊平讲清楚。",
    depthRule,
    "硬性客观准则（必须严格遵守）：",
    "1. 禁止非黑即白与绝对化表述：严禁把“暂缓/延后/继续攒钱”说成“永久放弃”，严禁否认选项本身的合理价值（比如新款产品的实际功能升级、休息带来的恢复价值等），也严禁把旅游/体验等美化成“必然形成长期记忆”。",
    "2. 禁止脑补任何因人而异的条件（发质、出油速度、吹干习惯、预算松紧、旧物品是否损坏、他人想法等）。没在输入里写明的关键变量，只能以“是否……/取决于……”的客观条件放到 worstCase 字段里让用户自己核对。",
    "3. 保持中立平实的人话：不拍马屁、不灌鸡汤、不训人、不用夸张比喻和鸡血词（禁用“总而言之、值得一提的是、赋能、自我感动、窝在安全区、天塌下来、响亮耳光”等）。",
    "4. 仅输出严格合法的 JSON 对象，不要包含 Markdown 代码块或任何多余说明。",
    "JSON 字段说明：",
    '- "reversibility": 简短标签，如"高度可逆"、"部分可逆"或"不可逆（需谨慎）"',
    '- "blindspot": 核心差异（客观对比两个选项在时间顺序、资源占用或即时性上的真实区别）',
    '- "worstCase": 还需你自己确认的条件（用简短问句或核对点列出 1-2 个真正影响结论、但目前题目里没说清的变量）',
    '- "clashA": 选选项 A 的现实成本（实事求是说出需要付出的时间/预算/延后代价，承认其合理收益）',
    '- "clashB": 选选项 B 的现实成本（实事求是说出需要付出的等待/机会/精力代价，注意“暂缓≠放弃”）',
    '- "action": 接下来 10 分钟能开始的下一步（一个低成本、用来核实上述关键条件的小动作）',
  ].join("\n");
}

function extractJson(text) {
  const cleaned = String(text || "")
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("模型未返回合法 JSON");
  }
  return JSON.parse(cleaned.slice(start, end + 1));
}

async function handleDecide(body) {
  const apiKey = process.env.SILICONFLOW_API_KEY;
  if (!apiKey || apiKey === "your_siliconflow_api_key_here") {
    const err = new Error("后端尚未配置 SILICONFLOW_API_KEY");
    err.status = 500;
    throw err;
  }

  const dilemma = String(body?.dilemma || "").trim().slice(0, 400);
  const optionA = String(body?.optionA || "").trim().slice(0, 60) || "选项 A";
  const optionB = String(body?.optionB || "").trim().slice(0, 60) || "选项 B";
  const context = String(body?.context || "").trim().slice(0, 200);
  const tone = ["brief", "detailed"].includes(body?.tone) ? body.tone : "brief";

  if (dilemma.length < 4) {
    const err = new Error("请至少输入 4 个字描述你的纠结。");
    err.status = 400;
    throw err;
  }

  const model = process.env.SILICONFLOW_MODEL || "deepseek-ai/DeepSeek-V3";
  const userMessage = [
    `纠结的事：${dilemma}`,
    `选项 A：${optionA}`,
    `选项 B：${optionB}`,
    context ? `用户已明确的前提（必须严格遵守，严禁违背）：${context}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await fetch("https://api.siliconflow.cn/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: 650,
      messages: [
        { role: "system", content: buildSystemPrompt(tone) },
        { role: "user", content: userMessage },
      ],
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    const err = new Error(
      response.status === 429
        ? "模型当前限流拥堵（429），请稍等几秒再试。"
        : `上游模型接口报错（${response.status}）`
    );
    err.status = response.status === 429 ? 429 : 502;
    err.detail = errText.slice(0, 200);
    throw err;
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  const parsed = extractJson(content);

  const rawWorst = parsed.worstCase ?? parsed.missingInfo ?? "";
  const worstCaseText = Array.isArray(rawWorst)
    ? rawWorst.map((s) => String(s).trim()).filter(Boolean).join(" ")
    : String(rawWorst).trim();

  return {
    source: "deepseek",
    model,
    labelA: optionA,
    labelB: optionB,
    reversibility: String(parsed.reversibility || "视情况而定").slice(0, 16),
    blindspot: String(parsed.blindspot || "").trim(),
    worstCase: worstCaseText,
    clashA: String(parsed.clashA || "").trim(),
    clashB: String(parsed.clashB || "").trim(),
    action: String(parsed.action || "").trim(),
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "Method Not Allowed" }));
    return;
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const result = await handleDecide(body);
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(result));
  } catch (err) {
    res.statusCode = err.status || 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: err.message || "服务异常，请稍后再试。" }));
  }
};

module.exports.handleDecide = handleDecide;
