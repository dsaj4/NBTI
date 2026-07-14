const tickets = document.querySelectorAll(".ticket");
const cameoTitle = document.querySelector("#cameoTitle");
const cameoCopy = document.querySelector("#cameoCopy");
const dimensionRows = document.querySelectorAll(".dimension-row");
const dimensionExplain = document.querySelector("#dimensionExplain");
const shareButton = document.querySelector("#shareButton");

const cameoContent = {
  self: {
    title: "类型解读",
    copy:
      "你会先把混乱信息拆成可验证的结构，再用逻辑和人文边界校准判断。锋利但不攻击，适合在复杂现场厘清标准。",
  },
  luo: {
    title: "罗永浩型样本",
    copy:
      "这里把罗永浩作为公共场景 cameo 样本：重点不是本人背书，而是那种边复盘、边校准、边把旧账新账摊开讲清的审题姿态。",
  },
  socrates: {
    title: "苏格拉底型样本",
    copy:
      "这里把苏格拉底作为符号化 cameo 样本：它帮助理解赛博判官如何先追问定义，再让判断成立，不代表本人参与或评价。",
  },
};

const dimensionContent = {
  D: "解构：把一团乱麻拆成问题、证据、标准和行动项。",
  L: "逻辑：检查论证是否站得住，前后是否打架，结论能否落地。",
  A: "敏捷：在新现场快速抓重点、换角度，并给出清楚判断。",
  H: "人文：锐评时仍看见人的处境，不只判对错，也看代价。",
};

function setActiveTicket(nextId) {
  const content = cameoContent[nextId] || cameoContent.self;
  tickets.forEach((ticket) => {
    const active = ticket.dataset.cameo === nextId;
    ticket.classList.toggle("active", active);
    ticket.setAttribute("aria-pressed", String(active));
  });
  cameoTitle.textContent = content.title;
  cameoCopy.textContent = content.copy;
}

function setActiveDimension(nextId) {
  dimensionRows.forEach((row) => {
    row.classList.toggle("active", row.dataset.dimension === nextId);
  });
  dimensionExplain.textContent = dimensionContent[nextId] || dimensionContent.D;
}

async function copyShareText() {
  const text =
    "我的 NBti 结果是 DLAH / 赛博判官：先审题，再锐评。逻辑不能糊，标准不能软，但人文边界也要留住。";
  const original = shareButton.innerHTML;
  try {
    await navigator.clipboard.writeText(text);
    shareButton.textContent = "已复制";
  } catch {
    window.prompt("复制这段分享文案：", text);
    shareButton.textContent = "可手动复制";
  }
  window.setTimeout(() => {
    shareButton.innerHTML = original;
  }, 1400);
}

tickets.forEach((ticket) => {
  ticket.addEventListener("click", () => setActiveTicket(ticket.dataset.cameo));
});

dimensionRows.forEach((row) => {
  row.addEventListener("click", () => setActiveDimension(row.dataset.dimension));
});

shareButton.addEventListener("click", copyShareText);
