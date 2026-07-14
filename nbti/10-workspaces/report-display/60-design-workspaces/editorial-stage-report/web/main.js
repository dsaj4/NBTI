const { gsap } = window;

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const cameoCopy = {
  self: {
    kicker: "本尊席位",
    title: "解构表象",
    body: "看穿结构与本质。",
    spotX: 0,
  },
  luo: {
    kicker: "共演样本",
    title: "审视逻辑",
    body: "检验推理与标准。",
    spotX: 34,
  },
  socrates: {
    kicker: "共演样本",
    title: "追问前提",
    body: "把答案放回问题。",
    spotX: -26,
  },
};

const dimensionCopy = {
  D: "D 解构 88：先拆结构，再判断本质。你擅长把模糊现场切成可验证的几个问题。",
  L: "L 逻辑 84：重视推理顺序和标准一致性。判断可以锋利，但不会为了锋利而攻击。",
  A: "A 敏捷 91：能快速调度信息，抓住现场变化里的关键线索，及时重排判断路径。",
  H: "H 人文 79：保留边界感和人心尺度。你会校准语气，让判断仍然能被人接住。",
};

const state = {
  activeCameo: "self",
  activeDimension: "D",
  isSharing: false,
  cameoToken: 0,
  dimensionToken: 0,
};

let cameoTimeline;
let dimensionTimeline;
let dimensionSettleTimer;

const tickets = [...document.querySelectorAll("[data-cameo]")];
const dimensions = [...document.querySelectorAll("[data-dimension]")];
const cameoPanel = document.querySelector("[data-cameo-panel]");
const cameoKicker = document.querySelector("[data-cameo-kicker]");
const cameoTitle = document.querySelector("[data-cameo-title]");
const cameoBody = document.querySelector("[data-cameo-body]");
const spotlight = document.querySelector("[data-spotlight]");
const dimensionPanel = document.querySelector("[data-dimension-panel]");
const dimensionText = document.querySelector("[data-dimension-copy]");
const shareButton = document.querySelector("[data-share]");
const shareLabel = document.querySelector("[data-share-label]");
const stamp = document.querySelector("[data-stamp]");

function motionEnabled() {
  return !reduceMotionQuery.matches;
}

function setPressed(items, attr, activeValue) {
  items.forEach((item) => {
    const isActive = item.dataset[attr] === activeValue;
    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });
}

function setCameoText(next) {
  const copy = cameoCopy[next];
  cameoKicker.textContent = copy.kicker;
  cameoTitle.textContent = copy.title;
  cameoBody.textContent = copy.body;
}

function setDimensionText(next) {
  dimensionText.textContent = dimensionCopy[next];
}

function runIntro() {
  const fills = document.querySelectorAll(".bar-fill");

  if (!motionEnabled()) {
    gsap.set("[data-intro]", { opacity: 1, clearProps: "transform" });
    gsap.set(fills, { scaleX: 1 });
    return;
  }

  gsap.set("[data-intro]", { opacity: 0, y: 16 });
  gsap.set("[data-intro='header']", { x: -18, y: -8 });
  gsap.set("[data-intro='stage']", { scale: 0.985 });
  gsap.set(".curtain-left", { x: -10 });
  gsap.set(".curtain-right", { x: 10 });
  gsap.set(".spotlight", { opacity: 0, scale: 0.96 });
  gsap.set(".ticket", { opacity: 0, y: 22 });
  gsap.set(fills, { scaleX: 0 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.to("[data-intro='header']", { opacity: 1, x: 0, y: 0, duration: 0.22 }, 0)
    .to("[data-intro='stage']", { opacity: 1, scale: 1, y: 0, duration: 0.34 }, 0.08)
    .to([".curtain-left", ".curtain-right"], { x: 0, duration: 0.3, ease: "power1.inOut" }, 0.14)
    .to(".spotlight", { opacity: 1, scale: 1, duration: 0.26 }, 0.2)
    .to("[data-intro='hero']", { opacity: 1, y: 0, duration: 0.28 }, 0.28)
    .to("[data-intro='note']", { opacity: 1, y: 0, duration: 0.24 }, 0.42)
    .to("[data-intro='analysis']", { opacity: 1, y: 0, duration: 0.26 }, 0.5)
    .to(fills, { scaleX: 1, duration: 0.28, stagger: 0.03, ease: "power2.out" }, 0.58)
    .to(".ticket", { opacity: 1, y: 0, duration: 0.24, stagger: 0.04 }, 0.72);
}

function switchCameo(next, button) {
  if (next === state.activeCameo) {
    pressTicket(button);
    return;
  }

  state.activeCameo = next;
  state.cameoToken += 1;
  setPressed(tickets, "cameo", next);
  setCameoText(next);

  cameoTimeline?.kill();
  gsap.killTweensOf([tickets, cameoPanel, spotlight]);

  if (!motionEnabled()) {
    setCameoText(next);
    gsap.set(cameoPanel, { opacity: 1 });
    return;
  }

  const copy = cameoCopy[next];
  gsap.set(cameoPanel, { opacity: 0, y: 8 });
  cameoTimeline = gsap.timeline({ defaults: { overwrite: "auto" } })
    .to(button, { y: 4, scale: 0.985, duration: 0.1, ease: "power2.out" })
    .to(button, { y: 0, scale: 1, duration: 0.22, ease: "back.out(1.35)" })
    .to(spotlight, {
      x: copy.spotX,
      scale: 1.015,
      duration: 0.34,
      ease: "power1.inOut",
    }, 0)
    .to(cameoPanel, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out" }, 0.08)
    .to(spotlight, { scale: 1, duration: 0.2, ease: "power2.out" }, 0.33);
}

function pressTicket(button) {
  if (!motionEnabled()) return;
  gsap.killTweensOf(button);
  gsap.fromTo(button, { y: 0, scale: 1 }, { y: 3, scale: 0.985, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out" });
}

function switchDimension(next, row) {
  state.activeDimension = next;
  state.dimensionToken += 1;
  setPressed(dimensions, "dimension", next);
  setDimensionText(next);

  const value = row.querySelector(".dimension-value");
  const fill = row.querySelector(".bar-fill");
  dimensionTimeline?.kill();
  window.clearTimeout(dimensionSettleTimer);
  gsap.killTweensOf([dimensionPanel, value, fill]);
  gsap.set(document.querySelectorAll(".bar-fill"), { clearProps: "transform" });

  if (!motionEnabled()) {
    setDimensionText(next);
    gsap.set(fill, { clearProps: "transform" });
    return;
  }

  gsap.set(dimensionPanel, { opacity: 0, y: 6 });
  dimensionTimeline = gsap.timeline({ defaults: { overwrite: "auto" } })
    .fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, 0.03)
    .fromTo(value, { scale: 0.96 }, { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" }, 0.06)
    .to(dimensionPanel, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out" }, 0.04)
    .eventCallback("onComplete", () => {
      gsap.set(fill, { clearProps: "transform" });
    });
  dimensionSettleTimer = window.setTimeout(() => {
    if (state.activeDimension === next) {
      gsap.set(fill, { clearProps: "transform" });
    }
  }, 430);
}

async function copyReportText() {
  const text = "NBTI Result Report：DLAH / 赛博判官 / Cyber Judge。趣味思维风格表达，非心理诊断，非名人背书。";

  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const input = document.createElement("textarea");
  input.value = text;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.top = "-999px";
  document.body.appendChild(input);
  input.select();
  const ok = document.execCommand("copy");
  input.remove();
  return ok;
}

async function shareReport() {
  if (state.isSharing) return;
  state.isSharing = true;

  const original = shareLabel.textContent;
  gsap.killTweensOf([shareButton, shareButton.querySelector(".share-icon"), stamp]);

  if (motionEnabled()) {
    gsap.timeline()
      .to(shareButton, { y: 3, scale: 0.985, duration: 0.09, ease: "power2.out" })
      .to(shareButton, { y: 0, scale: 1, duration: 0.18, ease: "back.out(1.35)" })
      .fromTo(shareButton.querySelector(".share-icon"), { x: 0, y: 0, scale: 1 }, { x: 4, y: -5, scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, 0);
  }

  let success = false;
  try {
    success = await copyReportText();
  } catch {
    success = false;
  }

  shareLabel.textContent = success ? "已复制" : "已分享";

  if (motionEnabled()) {
    gsap.set(stamp, { opacity: 1, scale: 0.72, rotate: -8 });
    gsap.to(stamp, { scale: 1, duration: 0.16, ease: "back.out(1.8)" });
    gsap.to(stamp, { opacity: 0, duration: 0.18, delay: 0.72, ease: "power2.in" });
  } else {
    gsap.set(stamp, { opacity: 1 });
    gsap.to(stamp, { opacity: 0, duration: 0.08, delay: 0.45 });
  }

  window.setTimeout(() => {
    shareLabel.textContent = original;
    state.isSharing = false;
  }, 1300);
}

tickets.forEach((ticket) => {
  ticket.addEventListener("click", () => switchCameo(ticket.dataset.cameo, ticket));
});

dimensions.forEach((row) => {
  row.addEventListener("click", () => switchDimension(row.dataset.dimension, row));
});

shareButton.addEventListener("click", shareReport);

reduceMotionQuery.addEventListener("change", () => {
  gsap.killTweensOf("*");
  gsap.set("[data-intro], .ticket, .spotlight, .bar-fill, .curtain-left, .curtain-right", {
    clearProps: "all",
  });
});

runIntro();
