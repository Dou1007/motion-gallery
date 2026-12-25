window.LMK = (function () {
  const STR = {
    en: {
      ctaInstall: 'Copy Skill install prompt', installCopied: 'Copied · Paste into your AI',
      brand: 'Motion Kit', brandSub: 'Leona',
      navIndex: 'Index', navAbout: 'About',
      kicker: 'Leona · Motion index · 1266 keyframes',
      heroA: 'UI motion library', heroB: '',
      lede: 'Explore {n} effects. Paste the installation prompt into your AI once, then copy a prompt from any card.',
      searchPh: 'Describe what you need — try “dialog”, “shimmer” or “3D tilt”',
      allCat: 'All types', clearSearch: 'Clear', searchGo: 'Search', ctaBrowse: 'Browse all {n} effects',
      noResults: 'No effects match', noResultsHint: 'Try a different word, or clear the search and start again.',
      clearFilters: 'Clear search & filters',
      sEffects: 'Effects', sComponents: 'Components', sFlows: 'Flows',
      fAll: 'All', fOverlay: 'Overlays', fButton: 'Buttons', fFeedback: 'Feedback', fList: 'Lists',
      fCard: 'Cards', fSwitch: 'Switch', fData: 'Data', fProp: 'Props', fCelebration: 'Celebration', fLoading: 'Loading', fAudio: 'Audio', fText: 'Text', fPage: 'Page transitions', fGuide: 'Guidance', fFlow: 'Flows',
      emptyFlow: 'No complete flows yet', flowHint: 'This category is for complete interactions such as signing in or getting started.',
      component: 'Component', flow: 'Flow',
      back: 'All effects',
      what: 'What it does', params: 'Parameters', prompt: 'Implement it with the skill',
      promptHint: 'Paste this into an agent that has the leona-motion-kit skill installed. It reads the timings from the skill instead of guessing.',
      copyPrompt: 'Copy skill prompt',
      code: 'Code', source: 'Source', duration: 'Duration', block: 'Annotation',
      copyParams: 'Copy parameters', copyCode: 'Copy code',
      copied: 'Copied', prev: 'Previous', next: 'Next',
      footL: 'Leona · DingTalk · Transitions.dev', footR: '{n} effects',
      modeVideo: 'Video', modeMotion: 'Motion', replay: 'Replay',
    loadMore: 'Load more', allShown: 'That’s all — {n} effects',
      frameOnly: 'Video pending — frame from the annotation',
      sameFamily: 'Same family · ', noVideo: 'No video in this annotation — Motion preview only', reuseHigh: 'High reuse', reuseMid: 'Medium reuse', reuseLow: 'Low reuse',
      notFound: 'Effect not found'
    },
    zh: {
      ctaInstall: '复制安装 Skill', installCopied: '已复制，粘贴给 AI',
      brand: '动效工具包', brandSub: 'Leona',
      navIndex: '索引', navAbout: '关于',
      kicker: 'Leona · 动效索引 · 1266 条关键帧',
      heroA: 'UI 动效库', heroB: '',
      lede: '浏览 {n} 组动效。首次使用，把安装指令粘贴给 AI，之后复制卡片上的调用词即可。',
      searchPh: '描述你想要的动效，例如「弹窗」「扫光」「3D 倾斜」',
      allCat: '全部分类', clearSearch: '清除', searchGo: '搜索', ctaBrowse: '浏览全部 {n} 个效果',
      noResults: '没有找到匹配的效果', noResultsHint: '换个词试试，或者清除搜索和筛选重新开始。',
      clearFilters: '清除搜索与筛选',
      sEffects: '个效果', sComponents: '个部件', sFlows: '条流程',
      fAll: '全部', fOverlay: '弹层', fButton: '按钮', fFeedback: '反馈', fList: '列表',
      fCard: '卡片', fSwitch: '切换', fData: '数据', fProp: '道具', fCelebration: '庆祝', fLoading: '加载', fAudio: '音频', fText: '文字', fPage: '页面转场', fGuide: '引导', fFlow: '流程',
      emptyFlow: '暂未收录完整流程', flowHint: '这里将展示登录、新手引导等从开始到完成的整套交互。',
      component: '部件', flow: '流程',
      back: '全部效果',
      what: '做什么', params: '参数', prompt: '用 skill 实现',
      promptHint: '把这段粘给装了 leona-motion-kit 的 AI；它会去 skill 里查参数，而不是自己猜。',
      copyPrompt: '复制 skill 指令',
      code: '代码', source: '出处', duration: '时长', block: '标注',
      copyParams: '复制参数', copyCode: '复制代码',
      copied: '已复制', prev: '上一个', next: '下一个',
      footL: 'Leona · 钉钉 · Transitions.dev', footR: '{n} 个效果',
      modeVideo: '视频', modeMotion: '动效', replay: '重播',
    loadMore: '加载更多', allShown: '已经到底了 · 共 {n} 条',
      frameOnly: '视频待补 · 标注里的静帧',
      sameFamily: '同族效果 · ', noVideo: '该标注没有视频，只看黑白演示', reuseHigh: '可复用·高', reuseMid: '可复用·中', reuseLow: '可复用·低',
      notFound: '没找到这个效果'
    }
  };

  const PARAM_ZH = {
    Amplitude: '幅度', Avatars: '头像', Backdrop: '背景', Beat: '跳动', 'Blow out': '吹灭', Blur: '模糊',
    Border: '边框', Breathe: '呼吸', Burst: '爆开', CTA: '按钮', Cabinet: '柜子', 'Cake in': '蛋糕进场',
    Check: '对勾', Chest: '宝箱', Close: '收起', Color: '颜色', Confetti: '彩带', Container: '容器',
    Copy: '文案', Count: '次数', Curve: '曲线', Cycle: '周期', Done: '完成', Down: '按下', Drift: '重力偏移',
    Exit: '退场', Fade: '淡入', Fill: '填充', Flash: '闪光', Fly: '飞行', From: '起始', Gap: '间隔',
    Hearts: '爱心', Hide: '收起', Highlights: '高亮', Hub: '中轴', In: '进', Items: '奖品', Jar: '罐子',
    Kick: '起势', Layers: '层次', Lines: '文案行', Move: '位移', New: '新', 'New in': '新页进',
    Offset: '错开', Old: '旧', 'Old out': '旧页出', Opacity: '透明度', Open: '打开', Out: '退',
    Panel: '面板', Pieces: '片数', Pointer: '指针', Pop: '弹出', Result: '结果卡', Return: '返回',
    Rise: '上浮', Rotate: '旋转', Row: '行', Rule: '规则', Scale: '缩放', Scrim: '遮罩', Settle: '落定',
    Show: '展开', Spin: '旋转', Stagger: '交错', Steps: '段数', Sweep: '扫光', Switch: '切换',
    'Tap ring': '手势圈', Text: '文字', Then: '接着', Tremble: '颤动', Up: '回弹'
  };
  const paramLabel = (k) => (isZh() ? (PARAM_ZH[k] || k) : k);

  let lang = localStorage.getItem('lmk-lang') || 'en';
  const t = (k) => {
    const cur = STR[lang] ? STR[lang][k] : undefined;
    let v = cur !== undefined ? cur : (STR.en[k] !== undefined ? STR.en[k] : k);
    if (typeof v === 'string' && v.indexOf('{n}') >= 0) v = v.replace(/\{n\}/g, String((window.Catalog?.entries || window.EFFECTS || []).length));
    return v;
  };
  const isZh = () => lang === 'zh';
  const onChange = [];

  function setLang(next) {
    if (lang === next) return;
    lang = next === 'zh' ? 'zh' : 'en';
    localStorage.setItem('lmk-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-lang-btn]').forEach(btn =>
      btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang)));
    onChange.forEach((fn) => fn());
  }

  function mountToggle() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
      btn.addEventListener('click', () => setLang(btn.dataset.langBtn));
    });
  }

  const CAT_NAME = {
    overlay: ['Overlays', '弹层'], button: ['Buttons', '按钮'], feedback: ['Feedback', '反馈'],
    list: ['Lists', '列表'], card: ['Cards', '卡片'], switch: ['Switch', '切换'],
    prop: ['Props','道具'], page: ['Page transitions','页面转场'], guide: ['Guidance','引导'], loading: ['Loading','加载'],
    audio: ['Audio','音频'], text: ['Text','文字'],
    data: ['Data', '数据'], celebration: ['Celebration', '庆祝'], flow: ['Flows', '流程']
  };
  const catName = (c) => (isZh() ? (CAT_NAME[c] || [c, c])[1] : (CAT_NAME[c] || [c, c])[0]);

  function installPrompt() {
    const repo = 'https://github.com/Dou1007/motion-gallery/tree/main/skills/leona-motion-kit';
    const zip = 'https://dou1007.github.io/motion-gallery/leona-motion-kit.zip';
    return isZh()
      ? '请为当前 AI 环境安装 leona-motion-kit。优先使用内置 Skill 安装器安装此 GitHub 子目录：' + repo +
        '\n也可下载并解压 ' + zip + ' ，将 leona-motion-kit 文件夹放入当前工具支持的用户 Skill 目录。只安装该 Skill，先检查内容，不运行其中的示例代码。已有同名版本时先确认再覆盖。' +
        '\n检查 SKILL.md、references/index.md 和索引对应的 JSON 文件能否读取，告诉我安装位置及是否需要重启或新开会话。如果无法联网、写入或不支持 Skill，请说明限制和手动安装步骤。'
      : 'Install leona-motion-kit in this AI environment using the built-in Skill installer for this GitHub directory: ' + repo +
        '\nAlternatively extract ' + zip + ' and place its leona-motion-kit folder in your supported user skills directory. Inspect the files first. Install only this skill, do not run examples, and ask before overwriting an existing version.' +
        '\nVerify SKILL.md, references/index.md and the indexed JSON files. Report the location and whether a restart or new session is needed. If networking, file access or skills are unavailable, explain the limitation and manual steps.';
  }

  function promptFor(e) {
    return isZh()
      ? '请调用 $leona-motion-kit，在我的项目中实现「' + e.zh + '」（ID: ' + e.id + '）。读取 references/' + e.id + '.json，按其中的参数和时序适配当前组件。目标不明确时再问我。'
      : 'Use $leona-motion-kit to implement “' + e.en + '” (ID: ' + e.id + ') in my project. Read references/' + e.id + '.json and apply its parameters and timing to the current component. Ask only if the target is unclear.';
  }

  function copy(text, btn, doneLabel) {
    if (btn?.classList.contains("done")) return;
    const done = () => {
      if (!btn) return;
      const old = btn.textContent;
      btn.textContent = doneLabel || t('copied');
      btn.classList.add('done');
      setTimeout(() => { btn.textContent = btn.dataset.i18n ? t(btn.dataset.i18n) : old; btn.classList.remove('done'); }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallback(text, done));
    } else fallback(text, done);
  }

  function fallback(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) done();
    else window.prompt(isZh() ? '请手动复制以下指令' : 'Copy this prompt manually', text);
    document.body.removeChild(ta);
  }

  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  return { t, isZh, setLang, mountToggle, onChange: (fn) => onChange.push(fn), installPrompt, promptFor, copy, paramLabel, catName, get lang() { return lang; } };
})();
