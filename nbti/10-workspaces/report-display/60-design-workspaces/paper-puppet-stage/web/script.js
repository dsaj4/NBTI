const cameoCopy = {
  self: {
    kicker: "本尊",
    title: "DLAH / 赛博判官",
    body:
      "你不是为了审判别人而存在，而是擅长把混乱信息拆成问题、证据、标准和下一步。",
  },
  luo: {
    kicker: "老罗幕",
    title: "同类 cameo：现实压力下继续校准",
    body:
      "这个纸偶样本强调赛博判官的现场感：话可以说重，系统也得修，脸面和标准都放在台上重新核对。",
  },
  socrates: {
    kicker: "苏格拉底幕",
    title: "同类 cameo：先问定义，再给判断",
    body:
      "这个纸偶样本强调赛博判官的审题动作：不急着站队，先把概念、前提和证据问清楚。",
  },
};

const dimensionCopy = {
  D: "解构力 88：把一团混乱拆成问题、证据、标准和行动项。",
  L: "逻辑 84：检查论证是否站得住、前后是否打架、结论是否能落地。",
  A: "敏捷 91：在新场景里快速抓重点、换角度，并给出可执行判断。",
  H: "人文 79：锐评时仍能看见人的处境，不只判对错，也看代价。",
};

const fallbackGsap = {
  set(targets, vars) {
    gsapSet(targets, vars);
  },
  to(targets, vars) {
    const { onComplete, ...rest } = vars;
    gsapSet(targets, rest);
    onComplete?.();
  },
  fromTo(targets, _fromVars, toVars) {
    this.to(targets, toVars);
  },
  timeline() {
    const api = {
      set(targets, vars) {
        fallbackGsap.set(targets, vars);
        return api;
      },
      to(targets, vars) {
        fallbackGsap.to(targets, vars);
        return api;
      },
      fromTo(targets, fromVars, toVars) {
        fallbackGsap.fromTo(targets, fromVars, toVars);
        return api;
      },
      call(callback) {
        callback?.();
        return api;
      },
      kill() {},
    };
    return api;
  },
  killTweensOf() {},
};

function gsapSet(targets, vars) {
  const elements = normalizeTargets(targets);
  elements.forEach((element) => {
    if (!element?.style) return;
    if (vars.clearProps) {
      vars.clearProps.split(",").forEach((prop) => {
        element.style.removeProperty(prop.trim());
      });
    }
    if (vars.opacity !== undefined) element.style.opacity = vars.opacity;
    if (vars.scale !== undefined) element.style.scale = vars.scale;
    if (vars.x !== undefined || vars.y !== undefined || vars.rotation !== undefined) {
      const x = vars.x ?? 0;
      const y = vars.y ?? 0;
      const rotation = vars.rotation ?? 0;
      element.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
    }
    if (vars.scaleX !== undefined) element.style.transform = `scaleX(${vars.scaleX})`;
  });
}

function normalizeTargets(targets) {
  if (!targets) return [];
  if (typeof targets === "string") return Array.from(document.querySelectorAll(targets));
  if (targets instanceof Element) return [targets];
  return Array.from(targets);
}

const motion = window.gsap || fallbackGsap;
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let reduceMotion = reducedMotionQuery.matches;

const cameoButtons = document.querySelectorAll(".cameo-ticket");
const metricButtons = document.querySelectorAll(".metric-row");
const infoTicket = document.querySelector(".info-ticket");
const infoKicker = document.querySelector("#infoKicker");
const infoTitle = document.querySelector("#infoTitle");
const infoBody = document.querySelector("#infoBody");
const stageFrame = document.querySelector(".stage-frame");
const shareButton = document.querySelector("#shareButton");
const topShare = document.querySelector("#topShare");
const shareText = document.querySelector("#shareText");
const shareStamp = document.querySelector(".share-stamp");
const shareTargets = [shareButton, topShare].filter(Boolean);
const infoCopy = [infoKicker, infoTitle, infoBody];
let activeCameo = "self";
let activeDimension = "D";
let infoTimeline;
let cameoTimeline;
let dimensionTimeline;
let shareTimeline;
let shareResetTimer;

infoCopy.forEach((element) => element.classList.add("info-copy"));

function setPressed(buttons, activeKey, dataName) {
  buttons.forEach((button) => {
    const isActive = button.dataset[dataName] === activeKey;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function setInfo({ kicker, title, body }) {
  infoKicker.textContent = kicker;
  infoTitle.textContent = title;
  infoBody.textContent = body;
}

function animateInfoSwap(nextCopy) {
  infoTimeline?.kill();
  motion.killTweensOf(infoCopy);

  if (reduceMotion) {
    infoTimeline = motion.timeline();
    infoTimeline
      .to(infoCopy, { opacity: 0, duration: 0.08, overwrite: true })
      .call(() => setInfo(nextCopy))
      .to(infoCopy, { opacity: 1, duration: 0.08, overwrite: true });
    return;
  }

  infoTimeline = motion.timeline();
  infoTimeline
    .to(infoCopy, {
      opacity: 0,
      y: 6,
      duration: 0.16,
      ease: "power2.in",
      stagger: 0.025,
      overwrite: true,
    })
    .call(() => setInfo(nextCopy))
    .fromTo(
      infoCopy,
      { opacity: 0, y: -4 },
      {
        opacity: 1,
        y: 0,
        duration: 0.24,
        ease: "power3.out",
        stagger: 0.035,
        overwrite: true,
      }
    );
}

function activateCameo(key) {
  if (!cameoCopy[key]) return;
  const previous = activeCameo;
  const nextButton = document.querySelector(`.cameo-ticket[data-cameo="${key}"]`);
  const previousButton = document.querySelector(`.cameo-ticket[data-cameo="${previous}"]`);
  activeCameo = key;
  setPressed(cameoButtons, key, "cameo");
  animateInfoSwap(cameoCopy[key]);

  cameoTimeline?.kill();
  motion.killTweensOf([nextButton, previousButton, stageFrame].filter(Boolean));

  if (reduceMotion) return;

  cameoTimeline = motion.timeline();
  if (previousButton && previousButton !== nextButton) {
    cameoTimeline.to(previousButton, {
      y: 0,
      rotation: 0,
      scale: 0.99,
      duration: 0.12,
      ease: "power2.out",
      overwrite: true,
    });
  }
  cameoTimeline
    .fromTo(
      nextButton,
      { y: 3, rotation: 0, scale: 0.985 },
      {
        y: -8,
        rotation: -1,
        scale: 1,
        duration: 0.22,
        ease: "back.out(1.35)",
        overwrite: true,
      },
      0
    )
    .to(
      stageFrame,
      {
        x: previous === key ? 1 : -2,
        y: 1,
        rotation: previous === key ? 0.2 : -0.35,
        duration: 0.08,
        ease: "power1.inOut",
        overwrite: true,
      },
      0.03
    )
    .to(stageFrame, {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 0.1,
      ease: "power1.inOut",
      overwrite: true,
    });
}

function activateDimension(key) {
  if (!dimensionCopy[key]) return;
  activeDimension = key;
  const [title, body] = dimensionCopy[key].split("：");
  const row = document.querySelector(`.metric-row[data-dimension="${key}"]`);
  const code = row?.querySelector(".code");
  const bar = row?.querySelector("em");
  const number = row?.querySelector("strong");
  const targetWidth = bar?.style.width || "100%";

  setPressed(metricButtons, key, "dimension");
  animateInfoSwap({
    kicker: `${key} 维度`,
    title,
    body,
  });

  dimensionTimeline?.kill();
  motion.killTweensOf([row, code, bar, number].filter(Boolean));

  if (!bar) return;
  if (reduceMotion) {
    motion.set(bar, { scaleX: 1, opacity: 1 });
    return;
  }

  dimensionTimeline = motion.timeline();
  dimensionTimeline
    .to(row, {
      y: 2,
      scale: 0.992,
      duration: 0.08,
      ease: "power2.out",
      overwrite: true,
    })
    .to(row, { y: 0, scale: 1, duration: 0.16, ease: "power2.out", overwrite: true })
    .fromTo(
      code,
      { x: 0, scale: 1 },
      { x: -2, scale: 0.95, duration: 0.09, yoyo: true, repeat: 1, ease: "power2.out" },
      0
    )
    .fromTo(
      bar,
      { width: targetWidth, scaleX: 0, opacity: 0.75 },
      { scaleX: 1, opacity: 1, duration: 0.34, ease: "power2.out", overwrite: true },
      0.06
    )
    .fromTo(
      number,
      { scale: 0.96 },
      { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" },
      0.11
    );
}

function animateButtonPress(button) {
  if (!button) return;
  motion.killTweensOf(button);
  if (reduceMotion) {
    motion.to(button, { opacity: 0.82, duration: 0.06, overwrite: true });
    motion.to(button, { opacity: 1, duration: 0.06, delay: 0.06, overwrite: true });
    return;
  }
  motion
    .timeline()
    .to(button, { y: 3, scale: 0.985, duration: 0.08, ease: "power2.out", overwrite: true })
    .to(button, { y: 0, scale: 1, duration: 0.18, ease: "back.out(1.35)", overwrite: true });
}

function animateShareSuccess(button) {
  const target = button === shareButton ? shareText : button;
  const original = target.textContent;
  window.clearTimeout(shareResetTimer);
  target.textContent = "已复制";

  shareTimeline?.kill();
  motion.killTweensOf([shareStamp, shareButton, button].filter(Boolean));

  if (!reduceMotion && button === shareButton && shareStamp) {
    shareTimeline = motion.timeline();
    shareTimeline
      .fromTo(
        shareStamp,
        { opacity: 0, y: -8, rotation: -12, scale: 1.25 },
        { opacity: 1, y: 0, rotation: -8, scale: 1, duration: 0.14, ease: "power2.out" }
      )
      .to(shareStamp, { opacity: 0, y: -3, duration: 0.26, ease: "power2.in" }, 0.58);
  }

  shareResetTimer = window.setTimeout(() => {
    target.textContent = original;
  }, 1300);
}

async function writeClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  return false;
}

async function shareReport(button) {
  const text = "我的 NBti 结果：DLAH / 赛博判官 / Cyber Judge。S- / 3.7%，擅长审题、拆解和校准标准。";
  animateButtonPress(button);
  try {
    if (navigator.share) {
      await navigator.share({ title: "NBTI Result Report - 赛博判官", text });
    } else if (!(await writeClipboard(text))) {
      throw new Error("Clipboard unavailable");
    }
    animateShareSuccess(button);
  } catch (error) {
    const fallback = window.prompt("复制这段分享文案：", text);
    if (fallback !== null) animateShareSuccess(button);
  }
}

function playIntro() {
  if (reduceMotion) {
    motion.set([".report-board", ".title-paper", ".stage-frame", ".rarity-card", ".metrics-card", ".info-ticket", ".share-button", ".cameo-ticket"], {
      opacity: 1,
    });
    return;
  }

  motion
    .timeline({ defaults: { ease: "power3.out", overwrite: true } })
    .from(".report-board", { opacity: 0, y: 16, duration: 0.42 })
    .from(".title-paper", { opacity: 0, x: -18, rotation: -1.5, duration: 0.34 }, "-=0.22")
    .from(".stage-frame", { opacity: 0, y: 16, duration: 0.38 }, "-=0.18")
    .from([".rarity-card", ".metrics-card", ".info-ticket", ".share-button"], { opacity: 0, x: 18, duration: 0.3, stagger: 0.06 }, "-=0.18")
    .from(".metric-row em", { scaleX: 0, duration: 0.34, stagger: 0.05, transformOrigin: "left center" }, "-=0.18")
    .from(".cameo-ticket", { opacity: 0, y: 16, rotation: 1.5, duration: 0.28, stagger: 0.055 }, "-=0.2");
}

reducedMotionQuery.addEventListener?.("change", (event) => {
  reduceMotion = event.matches;
});

setPressed(cameoButtons, activeCameo, "cameo");
setPressed(metricButtons, activeDimension, "dimension");
playIntro();

motion.set(".cameo-ticket.active", { y: -8, rotation: -1 });

cameoButtons.forEach((button) => {
  button.addEventListener("click", () => activateCameo(button.dataset.cameo));
});

metricButtons.forEach((button) => {
  button.addEventListener("click", () => activateDimension(button.dataset.dimension));
});

shareTargets.forEach((button) => {
  button.addEventListener("click", () => shareReport(button));
});
