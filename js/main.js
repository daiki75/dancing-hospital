/**
 * main.js — 『ダンシング・ホスピタル！』メインゲームエンジン
 *
 * - タイトル画面〜7日間ループ（朝/昼/夜）〜5種類エンディング分岐まで完全制御
 * - 主人公・加藤隆矢の「子ども→少年→青年→大人」4段階成長システム＆進化カットイン
 * - 画像アセット自動読み込み＆SVGプレースホルダーフォールバック
 * - タイプライター表示、バックログ、好感度＆成長カルテモーダル、ときメモ風演出
 */
(function (global) {
  'use strict';

  const DATA = global.SCENARIO_DATA;
  const audio = new global.AudioManager();

  // =========================================================
  // 1. ゲーム状態管理
  // =========================================================
  const state = {
    day: 1,
    timeSlot: 'morning', // 'morning' | 'noon' | 'night'
    vital: 100,
    supplement: 4,
    affection: { rin: 0, reika: 0, fuwa: 0 },
    isMuted: false,
    currentHeroine: null,
    lastSelectedHeroine: 'rin',
    growthStage: 1,
    queue: [],
    queueIndex: 0,
    onQueueComplete: null,
    isTyping: false,
    typingTimer: null,
    fullLineText: '',
    currentLine: null,
    isChoiceOpen: false,
    isCutinActive: false,
    backlog: [],
    daySummaryNote: '',
    gameOverTriggered: false
  };

  // 各ヒロインの実装済み全54種スプライト一覧（プリロード用）
  const HEROINE_SPRITE_KEYS = {
    rin: [
      'default', 'smile', 'shy', 'surprise', 'tear', 'wink', 'pout', 'relief', 'serious', 'fever',
      'pose_work', 'pose_guide', 'pose_guts', 'pose_highfive', 'pose_panic',
      'pose_dance_step', 'pose_dance_jump', 'pose_farewell'
    ],
    reika: [
      'default', 'smile', 'shy', 'surprise', 'tear', 'wink', 'strict', 'sigh', 'gentle', 'fever',
      'pose_work', 'pose_cool', 'pose_guide', 'pose_flustered', 'pose_applause',
      'pose_dance_sharp', 'pose_dance_turn', 'pose_farewell'
    ],
    fuwa: [
      'default', 'smile', 'shy', 'surprise', 'tear', 'dreamy', 'sleepy', 'worry', 'determined', 'fever',
      'pose_work', 'pose_guide', 'pose_clumsy', 'pose_cheer', 'pose_celebrate',
      'pose_dance_hop', 'pose_dance_sway', 'pose_farewell'
    ]
  };

  // 画像存在キャッシュ（存在しない画像への無駄な再リクエストを防止）
  const imageAvailability = new Map();
  const preloadedHeroines = new Set();

  function preloadHeroineSprites(heroineId) {
    if (!heroineId || preloadedHeroines.has(heroineId)) return;
    preloadedHeroines.add(heroineId);
    const keys = HEROINE_SPRITE_KEYS[heroineId] || [];
    keys.forEach((key) => {
      const src = `assets/images/${heroineId}_${key}.webp`;
      const img = new Image();
      img.onload = () => imageAvailability.set(src, true);
      img.onerror = () => imageAvailability.set(src, false);
      img.src = src;
    });
  }

  // =========================================================
  // 2. DOM 参照
  // =========================================================
  const el = {
    screenTitle: document.getElementById('screen-title'),
    screenGame: document.getElementById('screen-game'),
    screenEnding: document.getElementById('screen-ending'),

    titleHeroAvatar: document.getElementById('title-hero-avatar'),
    titleSilRin: document.getElementById('title-sil-rin'),
    titleSilReika: document.getElementById('title-sil-reika'),
    titleSilFuwa: document.getElementById('title-sil-fuwa'),

    btnStartSound: document.getElementById('btn-start-sound'),
    btnStartMuted: document.getElementById('btn-start-muted'),
    btnOpenHowto: document.getElementById('btn-open-howto'),
    btnReturnTitle: document.getElementById('btn-return-title'),

    hudDay: document.getElementById('hud-day'),
    hudTime: document.getElementById('hud-time'),
    hudVitalNum: document.getElementById('hud-vital-num'),
    hudVitalFill: document.getElementById('hud-vital-fill'),
    hudSupplement: document.getElementById('hud-supplement'),
    hudSuppCount: document.getElementById('hud-supp-count'),
    hudMuteIcon: document.getElementById('hud-mute-icon'),
    btnAffection: document.getElementById('btn-affection'),
    btnMute: document.getElementById('btn-mute'),

    visualStage: document.getElementById('visual-stage'),
    bgLayer: document.getElementById('bg-layer'),
    fxLayer: document.getElementById('fx-layer'),
    statToastLayer: document.getElementById('stat-toast-layer'),
    heroineSprite: document.getElementById('heroine-sprite'),
    beatWidget: document.getElementById('protagonist-beat-widget'),
    hudHeroAvatar: document.getElementById('hud-hero-avatar'),
    hudGrowthTag: document.getElementById('hud-growth-tag'),

    cutinOverlay: document.getElementById('cutin-overlay'),
    cutinHeroAvatar: document.getElementById('cutin-hero-avatar'),

    growthOverlay: document.getElementById('growth-overlay'),
    growthHeroArt: document.getElementById('growth-hero-art'),
    growthTitle: document.getElementById('growth-title'),
    growthDesc: document.getElementById('growth-desc'),

    choiceOverlay: document.getElementById('choice-overlay'),
    choicePrompt: document.getElementById('choice-prompt'),
    choiceList: document.getElementById('choice-list'),

    speakerBadge: document.getElementById('speaker-badge'),
    btnReplayVoice: document.getElementById('btn-replay-voice'),
    btnBacklog: document.getElementById('btn-backlog'),
    messageWindow: document.getElementById('message-window'),
    dialogueBody: document.getElementById('dialogue-body'),
    dialogueText: document.getElementById('dialogue-text'),
    nextCaret: document.getElementById('next-caret'),
    sceneLocation: document.getElementById('scene-location'),
    tapHint: document.getElementById('tap-hint'),

    endingBadge: document.getElementById('ending-badge'),
    endingTitle: document.getElementById('ending-title'),
    endingStillArt: document.getElementById('ending-still-art'),
    endingQuote: document.getElementById('ending-quote'),
    endingSummary: document.getElementById('ending-summary'),
    endingScoreList: document.getElementById('ending-score-list'),
    endingStatsRow: document.getElementById('ending-stats-row'),

    modalAffection: document.getElementById('modal-affection'),
    affectionModalBody: document.getElementById('affection-modal-body'),
    modalBacklog: document.getElementById('modal-backlog'),
    backlogList: document.getElementById('backlog-list'),
    modalHowto: document.getElementById('modal-howto')
  };

  // =========================================================
  // 3. 画像ローダー & SVG プレースホルダー生成
  // =========================================================
  function checkImage(src) {
    if (imageAvailability.has(src)) {
      return Promise.resolve(imageAvailability.get(src));
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        imageAvailability.set(src, true);
        resolve(true);
      };
      img.onerror = () => {
        imageAvailability.set(src, false);
        resolve(false);
      };
      img.src = src;
    });
  }

  function createHospitalBgSVG(timeSlot) {
    const palettes = {
      morning: {
        skyTop: '#7cc7ff',
        skyBottom: '#e5f5ff',
        wallTop: '#fff9fc',
        wallBottom: '#eef5ff',
        sun: '#fff2a6',
        curtain: '#ffd6e6',
        tint: 'rgba(255, 240, 210, 0.14)'
      },
      noon: {
        skyTop: '#5cb5ff',
        skyBottom: '#d9f0ff',
        wallTop: '#fffbfd',
        wallBottom: '#e9f2ff',
        sun: '#ffe885',
        curtain: '#c7e5ff',
        tint: 'rgba(255, 255, 255, 0.08)'
      },
      night: {
        skyTop: '#16244f',
        skyBottom: '#3e4c8c',
        wallTop: '#d7ddf2',
        wallBottom: '#b8c3e0',
        sun: '#fff6cc',
        curtain: '#b6a8dc',
        tint: 'rgba(28, 36, 86, 0.28)'
      }
    };
    const p = palettes[timeSlot] || palettes.morning;
    const isNight = timeSlot === 'night';

    return `
      <svg viewBox="0 0 440 460" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wallGrad-${timeSlot}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.wallTop}" />
            <stop offset="100%" stop-color="${p.wallBottom}" />
          </linearGradient>
          <linearGradient id="skyGrad-${timeSlot}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.skyTop}" />
            <stop offset="100%" stop-color="${p.skyBottom}" />
          </linearGradient>
        </defs>

        <!-- 病室の壁 -->
        <rect width="440" height="460" fill="url(#wallGrad-${timeSlot})" />
        <rect y="330" width="440" height="130" fill="#dbe6f7" />
        <rect y="326" width="440" height="8" fill="#ffb8d0" opacity="0.65" />

        <!-- 大きな病室の窓 -->
        <rect x="64" y="34" width="312" height="218" rx="12" fill="url(#skyGrad-${timeSlot})" stroke="#ffffff" stroke-width="8" />
        ${
          isNight
            ? `<circle cx="318" cy="84" r="22" fill="${p.sun}" opacity="0.92" />
               <circle cx="110" cy="72" r="2.2" fill="#fff" />
               <circle cx="155" cy="96" r="1.8" fill="#fff" />
               <circle cx="242" cy="66" r="2.4" fill="#fff" />
               <circle cx="204" cy="112" r="1.6" fill="#fff" />`
            : `<circle cx="322" cy="78" r="26" fill="${p.sun}" opacity="0.9" />
               <ellipse cx="145" cy="90" rx="38" ry="14" fill="#ffffff" opacity="0.82" />
               <ellipse cx="172" cy="84" rx="28" ry="12" fill="#ffffff" opacity="0.88" />
               <ellipse cx="268" cy="116" rx="34" ry="11" fill="#ffffff" opacity="0.72" />`
        }
        <!-- 窓の外の桜並木シルエット -->
        <path d="M68 248 Q120 190 184 224 Q248 184 316 218 Q350 202 372 248 Z" fill="${isNight ? '#4f5d96' : '#ffc2d9'}" opacity="0.92" />
        <line x1="220" y1="34" x2="220" y2="252" stroke="#ffffff" stroke-width="6" />
        <line x1="64" y1="148" x2="376" y2="148" stroke="#ffffff" stroke-width="5" />

        <!-- サイドカーテン -->
        <path d="M52 28 L108 28 Q94 148 106 270 L52 270 Z" fill="${p.curtain}" opacity="0.88" />
        <path d="M388 28 L332 28 Q346 148 334 270 L388 270 Z" fill="${p.curtain}" opacity="0.88" />

        <!-- 心電図モニター（特別病棟らしさ） -->
        <rect x="20" y="254" width="90" height="62" rx="10" fill="#182a54" stroke="#ffffff" stroke-width="3" />
        <polyline points="28,286 44,286 50,270 57,302 64,278 72,286 102,286" fill="none" stroke="#38f5a8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />

        <!-- 花瓶とお花 -->
        <rect x="336" y="294" width="76" height="58" rx="8" fill="#f3f7ff" stroke="#bfd3f2" stroke-width="2" />
        <path d="M366 294 L370 264 L382 264 L386 294 Z" fill="#9bd5ff" />
        <circle cx="376" cy="255" r="10" fill="#ff7db0" />
        <circle cx="366" cy="260" r="8" fill="#ffd166" />
        <circle cx="386" cy="260" r="8" fill="#ffa8cc" />

        <!-- 時間帯オーバーレイ -->
        <rect width="440" height="460" fill="${p.tint}" />
      </svg>
    `;
  }

  function createHeroinePlaceholderSVG(heroineId, expr = 'normal') {
    const cfg = {
      rin: { hair: '#ff8a2b', accent: '#ffd166', eye: '#b45309', name: '天宮 凛' },
      reika: { hair: '#4a1d4e', accent: '#c84b8f', eye: '#701a75', name: '黒崎 麗華' },
      fuwa: { hair: '#f4a2b8', accent: '#7dd3fc', eye: '#be185d', name: '白石 ふわ' }
    }[heroineId] || { hair: '#ff8a2b', accent: '#ffd166', eye: '#334155', name: 'ナース' };

    const mouth =
      expr === 'surprise'
        ? '<circle cx="120" cy="126" r="6" fill="#ff6b8b" />'
        : expr === 'shy'
          ? '<path d="M112 126 Q120 130 128 126" fill="none" stroke="#d9467a" stroke-width="3" stroke-linecap="round" />'
          : '<path d="M110 123 Q120 135 130 123" fill="none" stroke="#d9467a" stroke-width="3" stroke-linecap="round" />';

    const blushOpacity = expr === 'shy' ? '0.85' : '0.4';

    return `
      <svg viewBox="0 0 240 340" xmlns="http://www.w3.org/2000/svg">
        <!-- ナースキャップ -->
        <path d="M84 42 Q120 22 156 42 L150 66 L90 66 Z" fill="#ffffff" stroke="${cfg.accent}" stroke-width="3" />
        <path d="M116 38 H124 V46 H132 V54 H124 V62 H116 V54 H108 V46 H116 Z" fill="${cfg.accent}" />
        <!-- 髪 -->
        <ellipse cx="120" cy="112" rx="58" ry="62" fill="${cfg.hair}" />
        <!-- 顔 -->
        <circle cx="120" cy="108" r="40" fill="#ffe6d9" />
        <!-- 目 -->
        <circle cx="104" cy="106" r="6" fill="${cfg.eye}" />
        <circle cx="136" cy="106" r="6" fill="${cfg.eye}" />
        <circle cx="102" cy="104" r="2.2" fill="#ffffff" />
        <circle cx="134" cy="104" r="2.2" fill="#ffffff" />
        <!-- 頬 -->
        <ellipse cx="94" cy="118" rx="8" ry="4" fill="#ff7aa2" opacity="${blushOpacity}" />
        <ellipse cx="146" cy="118" rx="8" ry="4" fill="#ff7aa2" opacity="${blushOpacity}" />
        ${mouth}
        <!-- ナース服 -->
        <path d="M62 340 L78 168 Q120 154 162 168 L178 340 Z" fill="#ffffff" stroke="#d5e2f2" stroke-width="3" />
        <path d="M98 168 L120 198 L142 168" fill="none" stroke="${cfg.accent}" stroke-width="6" stroke-linejoin="round" />
        <rect x="64" y="294" width="112" height="24" rx="12" fill="${cfg.hair}" opacity="0.9" />
        <text x="120" y="311" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${cfg.name} (${expr})</text>
      </svg>
    `;
  }

  function createProtagonistPlaceholderSVG(stage) {
    const label = stage >= 4 ? '大人' : stage >= 2 ? '少年' : '子ども';
    return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="56" fill="#e5f3ff" />
        <circle cx="60" cy="48" r="24" fill="#ffe6d9" />
        <path d="M36 44 Q42 18 60 22 Q78 18 84 44 Q74 32 60 36 Q46 32 36 44 Z" fill="#232838" />
        <circle cx="51" cy="50" r="3.2" fill="#232838" />
        <circle cx="69" cy="50" r="3.2" fill="#232838" />
        <path d="M52 60 Q60 67 68 60" fill="none" stroke="#c05621" stroke-width="2.5" stroke-linecap="round" />
        <path d="M36 112 L42 74 H78 L84 112 Z" fill="${stage >= 4 ? '#2d3748' : '#7ec8ff'}" />
        <text x="60" y="106" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">${label}</text>
      </svg>
    `;
  }

  async function renderBackground(timeSlot) {
    const path = `assets/images/bg_${timeSlot}.png`;
    const exists = await checkImage(path);
    if (exists) {
      el.bgLayer.innerHTML = '';
      el.bgLayer.style.backgroundImage = `url('${path}')`;
    } else {
      el.bgLayer.style.backgroundImage = 'none';
      el.bgLayer.innerHTML = createHospitalBgSVG(timeSlot);
    }
  }

  async function resolveHeroineSpritePath(heroineId, expr = 'default') {
    const normalized = !expr || expr === 'normal' ? 'default' : expr;
    const candidates = [
      `assets/images/${heroineId}_${normalized}.webp`,
      `assets/images/${heroineId}_${normalized}.png`,
      `assets/images/${heroineId}_default.webp`,
      `assets/images/${heroineId}_normal.png`
    ];
    for (const src of candidates) {
      if (await checkImage(src)) return src;
    }
    return null;
  }

  async function renderHeroineSprite(heroineId, expr = 'default') {
    if (!heroineId || !DATA.HEROINES[heroineId]) {
      el.heroineSprite.classList.add('is-hidden');
      el.heroineSprite.dataset.heroine = '';
      el.heroineSprite.dataset.expression = '';
      el.heroineSprite.innerHTML = '';
      return;
    }

    const normalized = !expr || expr === 'normal' ? 'default' : expr;
    el.heroineSprite.classList.remove('is-hidden');
    el.heroineSprite.dataset.heroine = heroineId;

    const chosenPath = await resolveHeroineSpritePath(heroineId, normalized);

    // 表情切り替えアニメーションを再発火
    el.heroineSprite.dataset.expression = '';
    void el.heroineSprite.offsetWidth;
    el.heroineSprite.dataset.expression = normalized;

    if (chosenPath) {
      // 既存<img>のsrcだけ差し替えて位置合わせ＆無チラつき切替を実現
      let imgEl = el.heroineSprite.querySelector('img');
      if (!imgEl) {
        el.heroineSprite.innerHTML = '';
        imgEl = document.createElement('img');
        el.heroineSprite.appendChild(imgEl);
      }
      imgEl.alt = DATA.HEROINES[heroineId].name;
      if (imgEl.getAttribute('src') !== chosenPath) {
        imgEl.setAttribute('src', chosenPath);
      }
    } else {
      el.heroineSprite.innerHTML = createHeroinePlaceholderSVG(heroineId, normalized);
    }
  }

  async function renderProtagonistInto(container, stageNum) {
    const stageInfo = DATA.GROWTH_STAGES.find((s) => s.stage === stageNum) || DATA.GROWTH_STAGES[0];
    const path = `assets/images/${stageInfo.image}`;
    const altPath = 'assets/images/protagonist.png';
    if (await checkImage(path)) {
      container.innerHTML = `<img src="${path}" alt="加藤隆矢（${stageInfo.name}）" />`;
    } else if (await checkImage(altPath)) {
      container.innerHTML = `<img src="${altPath}" alt="加藤隆矢" />`;
    } else {
      container.innerHTML = createProtagonistPlaceholderSVG(stageNum);
    }
  }

  async function initTitleVisuals() {
    renderProtagonistInto(el.titleHeroAvatar, 1);
    const slots = [
      { id: 'rin', expr: 'pose_guts', node: el.titleSilRin },
      { id: 'reika', expr: 'wink', node: el.titleSilReika },
      { id: 'fuwa', expr: 'pose_cheer', node: el.titleSilFuwa }
    ];
    for (const s of slots) {
      const p = await resolveHeroineSpritePath(s.id, s.expr);
      if (p) {
        s.node.innerHTML = `<img src="${p}" alt="" style="width:100%;height:auto;display:block;" />`;
      } else {
        s.node.innerHTML = createHeroinePlaceholderSVG(s.id, 'smile');
      }
    }
  }

  // =========================================================
  // 4. 成長ステージ計算・HUD更新・エフェクト
  // =========================================================
  function computeGrowthScore() {
    const vals = Object.values(state.affection);
    const maxAff = Math.max(...vals);
    const totalAff = vals.reduce((a, b) => a + b, 0);
    return Math.min(100, Math.max(maxAff, Math.floor(totalAff * 0.45)));
  }

  function computeGrowthStage() {
    const score = computeGrowthScore();
    let stage = 1;
    for (const s of DATA.GROWTH_STAGES) {
      if (score >= s.minScore) stage = s.stage;
    }
    return stage;
  }

  function updateHUD() {
    const timeLabels = { morning: '朝', noon: '昼', night: '夜' };
    el.hudDay.textContent = `Day ${state.day}/7`;
    el.hudTime.textContent = timeLabels[state.timeSlot] || '朝';
    el.hudTime.className = `time-badge is-${state.timeSlot}`;

    const vital = Math.max(0, Math.min(100, state.vital));
    el.hudVitalNum.textContent = `${vital}`;
    el.hudVitalFill.style.width = `${vital}%`;
    el.hudVitalFill.classList.remove('is-mid', 'is-low');
    if (vital <= 30) {
      el.hudVitalFill.classList.add('is-low');
      document.documentElement.style.setProperty('--beat-duration', '0.52s');
    } else if (vital <= 60) {
      el.hudVitalFill.classList.add('is-mid');
      document.documentElement.style.setProperty('--beat-duration', '0.72s');
    } else {
      document.documentElement.style.setProperty('--beat-duration', '0.92s');
    }

    el.hudSuppCount.textContent = `×${state.supplement}`;
    el.hudSupplement.classList.toggle('is-empty', state.supplement <= 0);
    el.hudMuteIcon.textContent = state.isMuted ? '🔇' : '🔊';

    const stageInfo = DATA.GROWTH_STAGES[state.growthStage - 1] || DATA.GROWTH_STAGES[0];
    el.hudGrowthTag.textContent = stageInfo.shortTag;
    renderProtagonistInto(el.hudHeroAvatar, state.growthStage);
    renderProtagonistInto(el.cutinHeroAvatar, state.growthStage);
  }

  function showStatToast(text, kind = 'is-plus') {
    const node = document.createElement('div');
    node.className = `stat-toast ${kind}`;
    node.textContent = text;
    el.statToastLayer.appendChild(node);
    setTimeout(() => node.remove(), 2000);
  }

  function triggerFX(fxType) {
    if (!fxType) return;
    if (fxType === 'shake') {
      el.visualStage.classList.remove('fx-shake');
      void el.visualStage.offsetWidth;
      el.visualStage.classList.add('fx-shake');
    } else if (fxType === 'stumble') {
      el.visualStage.classList.remove('fx-stumble');
      void el.visualStage.offsetWidth;
      el.visualStage.classList.add('fx-stumble');
      audio.playSE('stumble');
    } else if (fxType === 'flash') {
      const f = document.createElement('div');
      f.className = 'fx-flash';
      el.fxLayer.appendChild(f);
      setTimeout(() => f.remove(), 480);
    } else if (fxType === 'hearts') {
      audio.playSE('love');
      const emojis = ['💕', '💖', '✨', '💗', '♪'];
      for (let i = 0; i < 6; i += 1) {
        const p = document.createElement('span');
        p.className = 'fx-particle';
        p.textContent = emojis[i % emojis.length];
        p.style.left = `${22 + Math.random() * 56}%`;
        p.style.bottom = `${24 + Math.random() * 28}%`;
        p.style.animationDelay = `${i * 0.08}s`;
        el.fxLayer.appendChild(p);
        setTimeout(() => p.remove(), 1600);
      }
    } else if (fxType === 'hop') {
      el.heroineSprite.classList.remove('is-bounce');
      void el.heroineSprite.offsetWidth;
      el.heroineSprite.classList.add('is-bounce');
    }
  }

  async function playSupplementCutin() {
    await renderProtagonistInto(el.cutinHeroAvatar, state.growthStage);
    return new Promise((resolve) => {
      state.isCutinActive = true;
      audio.playSE('supplement');
      el.cutinOverlay.hidden = false;
      setTimeout(() => {
        el.cutinOverlay.hidden = true;
        state.isCutinActive = false;
        resolve();
      }, 1550);
    });
  }

  function playGrowthCutin(newStage) {
    return new Promise((resolve) => {
      const info = DATA.GROWTH_STAGES[newStage - 1];
      if (!info) {
        resolve();
        return;
      }
      state.isCutinActive = true;
      audio.playSE('ending_happy');
      el.growthTitle.textContent = `Stage ${info.stage}/4：${info.name}`;
      el.growthDesc.textContent = info.desc;
      renderProtagonistInto(el.growthHeroArt, newStage);
      el.growthOverlay.hidden = false;
      setTimeout(() => {
        el.growthOverlay.hidden = true;
        state.isCutinActive = false;
        resolve();
      }, 2450);
    });
  }

  async function addAffection(heroineId, amount) {
    if (!heroineId || typeof state.affection[heroineId] !== 'number') return;
    state.affection[heroineId] = Math.max(0, Math.min(100, state.affection[heroineId] + amount));
    const hName = DATA.HEROINES[heroineId].name;
    showStatToast(`💕 ${hName} 好感度 +${amount}`, 'is-plus');
    const nextStage = computeGrowthStage();
    if (nextStage > state.growthStage) {
      state.growthStage = nextStage;
      updateHUD();
      await playGrowthCutin(nextStage);
    } else {
      updateHUD();
    }
  }

  function changeVital(delta) {
    state.vital = Math.max(0, Math.min(100, state.vital + delta));
    if (delta > 0) {
      showStatToast(`♥ バイタル +${delta}`, 'is-vital-up');
    } else if (delta < 0) {
      showStatToast(`⚡ バイタル ${delta}`, 'is-minus');
    }
    updateHUD();
  }

  // =========================================================
  // 5. ダイアログ再生（タイプライター＋ボイス連動）
  // =========================================================
  function playQueue(lines, onComplete) {
    state.queue = Array.isArray(lines) ? lines : [];
    state.queueIndex = 0;
    state.onQueueComplete = onComplete || null;
    showCurrentLine();
  }

  function showCurrentLine() {
    if (state.queueIndex >= state.queue.length) {
      const cb = state.onQueueComplete;
      state.onQueueComplete = null;
      if (typeof cb === 'function') cb();
      return;
    }

    const line = state.queue[state.queueIndex];
    state.currentLine = line;

    if (line.location) {
      el.sceneLocation.textContent = line.location;
    }

    // 話者バッジ設定
    const speaker = line.speaker || 'narration';
    el.speakerBadge.dataset.speaker = speaker;
    if (speaker === 'narration') {
      el.speakerBadge.textContent = 'ナレーション';
    } else if (speaker === 'takaya') {
      el.speakerBadge.textContent = '加藤 隆矢';
    } else if (DATA.HEROINES[speaker]) {
      el.speakerBadge.textContent = DATA.HEROINES[speaker].name;
      renderHeroineSprite(speaker, line.expr || 'normal');
    }

    // 演出
    if (line.fx) {
      triggerFX(line.fx);
    }

    // バックログ追記
    state.backlog.push({
      speaker,
      speakerName: el.speakerBadge.textContent,
      text: line.text
    });
    if (state.backlog.length > 80) state.backlog.shift();

    // ボイス再生
    const hasVoiceTarget = speaker !== 'narration';
    el.btnReplayVoice.hidden = !hasVoiceTarget;
    if (hasVoiceTarget) {
      audio.playVoice({
        voiceFile: line.voice || null,
        speaker,
        text: line.text
      });
    } else {
      audio.stopVoice();
    }

    // タイプライター演出
    startTypewriter(line.text || '');
  }

  function startTypewriter(text) {
    clearInterval(state.typingTimer);
    state.fullLineText = text;
    state.isTyping = true;
    el.dialogueText.textContent = '';
    el.nextCaret.classList.add('is-hidden');
    el.tapHint.textContent = 'タップで全文表示';

    let i = 0;
    state.typingTimer = setInterval(() => {
      i += 1;
      el.dialogueText.textContent = text.slice(0, i);
      if (i >= text.length) {
        finishTypewriter();
      }
    }, 24);
  }

  function finishTypewriter() {
    clearInterval(state.typingTimer);
    state.isTyping = false;
    el.dialogueText.textContent = state.fullLineText;
    el.nextCaret.classList.remove('is-hidden');
    el.tapHint.textContent = 'タップで次へ';
  }

  function advanceDialogue() {
    if (state.isChoiceOpen || state.isCutinActive) return;
    if (state.isTyping) {
      finishTypewriter();
      return;
    }
    audio.playSE('click');
    state.queueIndex += 1;
    showCurrentLine();
  }

  // =========================================================
  // 6. 選択肢オーバーレイ
  // =========================================================
  function showChoices(prompt, buttons) {
    state.isChoiceOpen = true;
    el.choicePrompt.textContent = prompt;
    el.choiceList.innerHTML = '';

    buttons.forEach((btnDef) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `choice-btn ${btnDef.extraClass || ''}`;
      if (btnDef.disabled) {
        btn.disabled = true;
        btn.classList.add('is-disabled');
      }
      btn.innerHTML = btnDef.html;
      btn.addEventListener('click', () => {
        if (btnDef.disabled) return;
        audio.playSE('select');
        el.choiceOverlay.hidden = true;
        state.isChoiceOpen = false;
        btnDef.onSelect();
      });
      el.choiceList.appendChild(btn);
    });

    el.choiceOverlay.hidden = false;
  }

  // =========================================================
  // 7. 1日のゲームループ（朝 → 昼 → 夜 → エンディング）
  // =========================================================
  function startNewGame(muted) {
    try {
      audio.unlock(muted);
    } catch (_) {}
    state.day = 1;
    state.timeSlot = 'morning';
    state.vital = 100;
    state.supplement = 4;
    state.affection = { rin: 0, reika: 0, fuwa: 0 };
    state.isMuted = Boolean(muted);
    state.currentHeroine = null;
    state.lastSelectedHeroine = 'rin';
    state.growthStage = 1;
    state.backlog = [];
    state.gameOverTriggered = false;

    el.screenTitle.hidden = true;
    el.screenEnding.hidden = true;
    el.screenGame.hidden = false;
    el.visualStage.classList.add('is-beating');

    renderHeroineSprite(null);
    renderBackground('morning');
    updateHUD();

    playQueue(DATA.PROLOGUE, () => {
      startMorningPhase();
    });
  }

  function startMorningPhase() {
    state.timeSlot = 'morning';
    state.currentHeroine = null;
    renderHeroineSprite(null);
    renderBackground('morning');
    updateHUD();

    const introLines = DATA.MORNING_INTROS[state.day] || DATA.MORNING_INTROS[1];
    playQueue(introLines, () => {
      presentMorningNurseChoice();
    });
  }

  function presentMorningNurseChoice() {
    const heroineIds = ['rin', 'reika', 'fuwa'];
    const buttons = heroineIds.map((id) => {
      const h = DATA.HEROINES[id];
      const aff = state.affection[id];
      return {
        extraClass: 'nurse-card',
        html: `
          <div class="nurse-card-left">
            <span class="nurse-mini-badge" style="background: linear-gradient(135deg, ${h.color}, ${h.subColor});">${h.emoji}</span>
            <div class="choice-btn-main">
              <span>${h.name}</span>
              <span class="choice-btn-sub">${h.role}</span>
            </div>
          </div>
          <span class="nurse-affection-tag">💕 ${aff}</span>
        `,
        onSelect: async () => {
          state.currentHeroine = id;
          state.lastSelectedHeroine = id;
          preloadHeroineSprites(id);
          await addAffection(id, 5);
          const greet = DATA.MORNING_GREETINGS[id];
          playQueue(
            [
              {
                speaker: id,
                expr: greet.expr,
                voice: greet.voice,
                text: greet.text,
                fx: 'hop'
              }
            ],
            () => {
              startNoonPhase(id);
            }
          );
        }
      };
    });

    showChoices(`Day ${state.day}/7 朝の回診：今日の担当ナースを選ぼう！（好感度 +5）`, buttons);
  }

  function startNoonPhase(heroineId) {
    state.timeSlot = 'noon';
    renderBackground('noon');
    updateHUD();

    const eventData = DATA.NOON_EVENTS[heroineId][state.day];
    if (!eventData) {
      startNightPhase();
      return;
    }

    el.sceneLocation.textContent = eventData.location;
    playQueue(eventData.intro, () => {
      presentTalkChoice(heroineId, eventData);
    });
  }

  function presentTalkChoice(heroineId, eventData) {
    const tc = eventData.talkChoice;
    const buttons = tc.options.map((opt) => ({
      html: `
        <div class="choice-btn-main">
          <span>${opt.label}</span>
        </div>
        <span class="choice-badge">会話</span>
      `,
      onSelect: async () => {
        await addAffection(heroineId, opt.affection);
        playQueue(opt.reply, () => {
          playQueue(eventData.climax, () => {
            presentSupplementChoice(heroineId, eventData);
          });
        });
      }
    }));

    showChoices(tc.prompt, buttons);
  }

  function presentSupplementChoice(heroineId, eventData) {
    const hasSupp = state.supplement > 0;
    const hName = DATA.HEROINES[heroineId].name;

    const buttons = [
      {
        extraClass: 'is-supplement',
        disabled: !hasSupp,
        html: `
          <div class="choice-btn-main">
            <span>💊 活力サプリを使う！（残り ${state.supplement}個）</span>
            <span class="choice-btn-sub">${
              hasSupp
                ? `好感度 +25 ／ バイタル +20（成功ルート！）`
                : '活力サプリがもう残っていません…！'
            }</span>
          </div>
          <span class="choice-badge" style="background:#e8590c;">切り札</span>
        `,
        onSelect: async () => {
          state.supplement -= 1;
          updateHUD();
          await playSupplementCutin();
          changeVital(20);
          await addAffection(heroineId, 25);
          state.daySummaryNote = `活力サプリを投入して${hName}の前で大活躍！ リズムのキレが最高潮だった！`;
          playQueue(eventData.supplementSuccess, () => {
            startNightPhase();
          });
        }
      },
      {
        html: `
          <div class="choice-btn-main">
            <span>💦 サプリを温存して気合で耐える</span>
            <span class="choice-btn-sub">好感度 +5 ／ バイタル -15（スタミナ消費）</span>
          </div>
          <span class="choice-badge">温存</span>
        `,
        onSelect: async () => {
          changeVital(-15);
          if (state.vital <= 0) {
            state.gameOverTriggered = true;
            playQueue(
              [
                ...eventData.supplementFail,
                {
                  speaker: 'narration',
                  text: '——ピーーーーッ！！ バイタルが0になってしまった！ 加藤隆矢、まさかの強制ドクターストップ！！',
                  fx: 'shake'
                }
              ],
              () => {
                triggerEnding('bad');
              }
            );
            return;
          }
          await addAffection(heroineId, 5);
          state.daySummaryNote = `${hName}の前でちょっとズッコケたけれど、笑い合って距離が少し縮まった。`;
          playQueue(eventData.supplementFail, () => {
            startNightPhase();
          });
        }
      }
    ];

    showChoices('ここが勝負どころ！ 活力サプリを使う？', buttons);
  }

  function startNightPhase() {
    state.timeSlot = 'night';
    renderHeroineSprite(null);
    renderBackground('night');
    updateHUD();

    const stageInfo = DATA.GROWTH_STAGES[state.growthStage - 1];
    const nextText =
      state.day < 7
        ? `明日はいよいよ Day ${state.day + 1}/7。残りサプリは ${state.supplement}個、現在の姿は「${stageInfo.name}」だ！`
        : 'ついに全7日間の入院生活が終了した！ 運命の退院判定と、ナースたちとの結末が今、決まる——！';

    const nightLines = [
      {
        speaker: 'narration',
        location: `特別病棟 302号室（Day ${state.day} の夜）`,
        text: `【Day ${state.day} 振り返り】${state.daySummaryNote}`
      },
      {
        speaker: 'takaya',
        text: `「ふぅ……今日もなんとかリズムを刻み切ったぜ。${nextText}」`
      }
    ];

    playQueue(nightLines, () => {
      if (state.day < 7) {
        state.day += 1;
        startMorningPhase();
      } else {
        const endId = determineEnding();
        triggerEnding(endId);
      }
    });
  }

  // =========================================================
  // 8. エンディング判定（全5種類）＆リザルト表示
  // =========================================================
  function determineEnding() {
    if (state.vital <= 0 || state.gameOverTriggered) {
      return 'bad';
    }
    const { rin, reika, fuwa } = state.affection;

    // END 4：3人全員が60以上ならハーレム退院エンド
    if (rin >= 60 && reika >= 60 && fuwa >= 60) {
      return 'harem';
    }

    // END 1〜3：最高好感度が75以上ならそのヒロインのハッピーエンド
    const entries = [
      { id: 'rin', val: rin },
      { id: 'reika', val: reika },
      { id: 'fuwa', val: fuwa }
    ].sort((a, b) => {
      if (b.val !== a.val) return b.val - a.val;
      if (a.id === state.lastSelectedHeroine) return -1;
      if (b.id === state.lastSelectedHeroine) return 1;
      return 0;
    });

    if (entries[0].val >= 75) {
      return entries[0].id;
    }

    // END 5：条件未達
    return 'bad';
  }

  function triggerEnding(endId) {
    const ending = DATA.ENDINGS[endId] || DATA.ENDINGS.bad;
    renderBackground(ending.isHappy ? 'morning' : 'night');
    el.visualStage.classList.toggle('is-beating', !ending.isHappy);

    audio.playSE(ending.isHappy ? 'ending_happy' : 'ending_bad');

    playQueue(ending.epilogue, () => {
      showEndingResultScreen(ending);
    });
  }

  async function showEndingResultScreen(ending) {
    audio.stopVoice();
    el.screenGame.hidden = true;
    el.screenEnding.hidden = false;

    el.endingBadge.textContent = ending.code;
    el.endingTitle.textContent = ending.title;
    el.endingTitle.style.whiteSpace = 'pre-line';
    el.endingQuote.textContent = ending.quote;
    el.endingSummary.textContent = ending.summary;

    // スチル風アート（到達ヒロイン＋主人公の到達ステージ姿を並べて表示！）
    el.endingStillArt.innerHTML = '';
    const heroBox = document.createElement('div');
    heroBox.style.cssText = 'height: 92%; display:flex; align-items:flex-end;';
    await renderProtagonistInto(heroBox, ending.isHappy ? Math.max(state.growthStage, 4) : state.growthStage);
    el.endingStillArt.appendChild(heroBox);

    for (const hId of ending.heroines) {
      const box = document.createElement('div');
      box.style.cssText = 'height: 98%; display:flex; align-items:flex-end;';
      const endExpr = ending.isHappy
        ? hId === 'rin'
          ? 'pose_highfive'
          : hId === 'reika'
            ? 'gentle'
            : 'pose_celebrate'
        : 'pose_panic';
      const p = await resolveHeroineSpritePath(hId, endExpr);
      if (p) {
        box.innerHTML = `<img src="${p}" alt="${DATA.HEROINES[hId].name}" />`;
      } else {
        box.innerHTML = createHeroinePlaceholderSVG(hId, 'smile');
      }
      el.endingStillArt.appendChild(box);
    }

    // 好感度スコア一覧
    el.endingScoreList.innerHTML = ['rin', 'reika', 'fuwa']
      .map((id) => {
        const h = DATA.HEROINES[id];
        const val = state.affection[id];
        return `
          <div class="affection-row">
            <div class="affection-row-top">
              <span>${h.emoji} ${h.name}</span>
              <span>💕 ${val} / 100</span>
            </div>
            <div class="affection-bar-track">
              <div class="affection-bar-fill ${id}" style="width: ${val}%;"></div>
            </div>
          </div>
        `;
      })
      .join('');

    const stageInfo = DATA.GROWTH_STAGES[state.growthStage - 1];
    el.endingStatsRow.innerHTML = `
      <span>♥ バイタル：${state.vital}</span>
      <span>💊 残サプリ：${state.supplement}</span>
      <span>✨ 姿：${stageInfo.shortTag}</span>
    `;
  }

  // =========================================================
  // 9. モーダル（好感度＆成長カルテ / 会話履歴 / あそびかた）
  // =========================================================
  async function openAffectionModal() {
    const stageInfo = DATA.GROWTH_STAGES[state.growthStage - 1];
    const score = computeGrowthScore();

    const rowsHtml = ['rin', 'reika', 'fuwa']
      .map((id) => {
        const h = DATA.HEROINES[id];
        const val = state.affection[id];
        const statusHint =
          val >= 75 ? '💖 ハッピーエンド圏内！' : val >= 60 ? '✨ ハーレム条件クリア！' : 'あと少しで急接近！';
        return `
          <div class="affection-row">
            <div class="affection-row-top">
              <span>${h.emoji} ${h.name}</span>
              <span>💕 ${val} / 100</span>
            </div>
            <div class="affection-bar-track">
              <div class="affection-bar-fill ${id}" style="width: ${val}%;"></div>
            </div>
            <small style="color:#64748b;font-size:11px;">${statusHint}</small>
          </div>
        `;
      })
      .join('');

    el.affectionModalBody.innerHTML = `
      <div class="growth-status-card">
        <div class="growth-status-thumb" id="modal-growth-thumb"></div>
        <div class="growth-status-info">
          <div class="growth-status-title">加藤 隆矢：${stageInfo.name}</div>
          <div class="growth-status-sub">${stageInfo.desc}</div>
          <div class="affection-bar-track">
            <div class="affection-bar-fill rin" style="width:${score}%;"></div>
          </div>
        </div>
      </div>
      ${rowsHtml}
    `;

    const thumb = document.getElementById('modal-growth-thumb');
    if (thumb) await renderProtagonistInto(thumb, state.growthStage);
    el.modalAffection.hidden = false;
  }

  function openBacklogModal() {
    if (state.backlog.length === 0) {
      el.backlogList.innerHTML = '<p style="font-size:13px;color:#64748b;">まだ会話履歴がありません。</p>';
    } else {
      el.backlogList.innerHTML = state.backlog
        .map(
          (entry) => `
          <div class="backlog-entry speaker-${entry.speaker}">
            <div class="backlog-speaker">${entry.speakerName}</div>
            <p class="backlog-text">${entry.text}</p>
          </div>
        `
        )
        .join('');
    }
    el.modalBacklog.hidden = false;
    el.backlogList.scrollTop = el.backlogList.scrollHeight;
  }

  // =========================================================
  // 10. イベント登録 & 初期化
  // =========================================================
  audio.onVoiceStateChange = (isPlaying) => {
    el.btnReplayVoice.classList.toggle('is-playing', isPlaying);
  };

  el.btnStartSound.addEventListener('click', () => startNewGame(false));
  el.btnStartMuted.addEventListener('click', () => startNewGame(true));

  el.btnReturnTitle.addEventListener('click', () => {
    audio.stopVoice();
    audio.playSE('click');
    el.screenEnding.hidden = true;
    el.screenGame.hidden = true;
    el.screenTitle.hidden = false;
  });

  // メッセージ枠全体（右下の「タップで次へ」含む）＆ビジュアルエリアのどこをタップしても会話が進むようにする
  el.messageWindow.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    advanceDialogue();
  });

  el.visualStage.addEventListener('click', (e) => {
    if (e.target.closest('button') || e.target.closest('#choice-overlay')) return;
    advanceDialogue();
  });

  el.dialogueBody.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      advanceDialogue();
    }
  });

  el.btnReplayVoice.addEventListener('click', (e) => {
    e.stopPropagation();
    if (state.isMuted) {
      state.isMuted = audio.toggleMute();
      updateHUD();
    }
    audio.replayLastVoice();
  });

  el.btnMute.addEventListener('click', () => {
    state.isMuted = audio.toggleMute();
    updateHUD();
  });

  el.btnAffection.addEventListener('click', () => {
    audio.playSE('click');
    openAffectionModal();
  });

  el.beatWidget.addEventListener('click', () => {
    audio.playSE('click');
    openAffectionModal();
  });

  el.btnBacklog.addEventListener('click', (e) => {
    e.stopPropagation();
    audio.playSE('click');
    openBacklogModal();
  });

  el.btnOpenHowto.addEventListener('click', () => {
    el.modalHowto.hidden = false;
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-modal');
      const modal = document.getElementById(targetId);
      if (modal) modal.hidden = true;
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  // 初期描画
  initTitleVisuals();
})(window);
