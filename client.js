window.__ModuleLoader__.load({
  id: '@local/agent-studio',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'agent-studio';
    const TAB_TYPE = 'agent-studio';
    const LS_KEY = 'dsh-agent-studio.url';
    const DEFAULT_URL = 'http://127.0.0.1:8780';

    const STRINGS = {
      zh: {
        tab: '无边面板',
        trigger: '无边面板',
        title: '无边面板 · agent工作室',
        guideDesc: '在右侧栏内嵌本机 agent-studio 画布：自由画布、勾选流程台与学习区，一屏直达。',
        reload: '重载',
        openNew: '新窗口',
        settings: '服务地址',
        save: '保存',
        urlLabel: 'agent-studio 服务地址',
        probing: '正在连接 agent-studio 服务…',
        up: '服务在线',
        down: '服务未启动',
        downTitle: '未检测到 agent-studio 服务',
        downBody: '在 agent-studio 目录启动本地服务后点「重试」：',
        downCmd: 'node server.mjs',
        retry: '重试',
        hint: '画布 · 流程台 · 学习区，一屏直达；数据都在本机 studio-data/ 目录。',
      },
      en: {
        tab: 'Agent Studio',
        trigger: 'Agent Studio',
        title: 'Agent Studio panel',
        guideDesc: 'Embeds the local agent-studio canvas in the right sidebar: free canvas, flow board and study desk in one view.',
        reload: 'Reload',
        openNew: 'New window',
        settings: 'Server URL',
        save: 'Save',
        urlLabel: 'agent-studio server URL',
        probing: 'Connecting to the agent-studio server…',
        up: 'Server online',
        down: 'Server not running',
        downTitle: 'agent-studio server not detected',
        downBody: 'Start the local server in the agent-studio directory, then press Retry:',
        downCmd: 'node server.mjs',
        retry: 'Retry',
        hint: 'Canvas, flow board and study desk in one view; all data stays in local studio-data/.',
      },
    };

    const CSS = [
      '.dsh-as-page{--as-line:var(--dsw-alias-border-l1,rgba(127,127,127,.22));',
      '--as-fg:var(--dsw-alias-label-primary,currentColor);',
      '--as-mute:var(--dsw-alias-label-secondary,color-mix(in srgb,currentColor 62%,transparent));',
      '--as-accent:var(--dsw-alias-brand-primary,#1d9e75);',
      '--as-ok:var(--dsw-alias-state-success-primary,#1f9d55);',
      '--as-bad:var(--dsw-alias-state-error-primary,#d14343);',
      'box-sizing:border-box;width:100%;height:100%;min-height:0;display:flex;flex-direction:column;',
      'color:var(--as-fg);font:inherit;font-size:var(--dsh-content-font-size,14px);line-height:1.55}',
      '.dsh-as-page *,.dsh-as-page *::before,.dsh-as-page *::after{box-sizing:border-box}',
      '.dsh-as-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--as-line);flex:0 0 auto;flex-wrap:wrap}',
      '.dsh-as-title{font-weight:600}',
      '.dsh-as-dot{width:8px;height:8px;border-radius:50%;background:var(--as-mute);flex:0 0 auto}',
      '.dsh-as-dot.up{background:var(--as-ok)}',
      '.dsh-as-dot.down{background:var(--as-bad)}',
      '.dsh-as-dot.probing{animation:as-pulse 1.2s ease-in-out infinite}',
      '@keyframes as-pulse{0%,100%{opacity:.35}50%{opacity:1}}',
      '.dsh-as-status{color:var(--as-mute);font-size:12px}',
      '.dsh-as-spacer{flex:1}',
      '.dsh-as-btn{appearance:none;border:1px solid var(--as-line);border-radius:8px;background:transparent;',
      'color:inherit;font:inherit;font-size:12px;padding:4px 10px;cursor:pointer}',
      '.dsh-as-btn:hover{border-color:var(--as-accent);color:var(--as-accent)}',
      '.dsh-as-urlrow{display:flex;gap:8px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--as-line);flex:0 0 auto;flex-wrap:wrap}',
      '.dsh-as-urlrow input{flex:1;min-width:120px;border:1px solid var(--as-line);border-radius:8px;',
      'background:transparent;color:inherit;font:inherit;font-size:12px;padding:5px 10px}',
      '.dsh-as-body{flex:1;min-height:0;position:relative}',
      '.dsh-as-frame{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#fff}',
      '.dsh-as-down{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px}',
      '.dsh-as-card{max-width:420px;border:1px solid var(--as-line);border-radius:12px;padding:18px 20px;line-height:1.7}',
      '.dsh-as-card h3{margin:0 0 8px;font-size:15px}',
      '.dsh-as-card code{display:inline-block;padding:1px 8px;border-radius:6px;border:1px solid var(--as-line);font-size:12px}',
      '.dsh-as-card .dsh-as-row{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}',
      '.dsh-as-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--as-mute)}',
      '.dsh-as-hint{color:var(--as-mute);font-size:12px}',
      '.dsh-as-edge{position:fixed;left:0;top:50%;transform:translateY(-50%);width:10px;height:96px;',
      'z-index:80;display:flex;align-items:center;justify-content:center;gap:5px;padding:0;',
      'background:transparent;border-radius:0 10px 10px 0;cursor:pointer;opacity:0;',
      'pointer-events:auto;transition:width .18s ease,opacity .18s ease,background .18s ease,box-shadow .18s ease;',
      'color:var(--as-fg)}',
      '.dsh-as-edge:hover{width:118px;opacity:1;background:var(--dsw-alias-fill-primary,rgba(127,127,127,.14));',
      'box-shadow:2px 2px 10px rgba(0,0,0,.16)}',
      '.dsh-as-edge-label{font:inherit;font-size:12px;white-space:nowrap;user-select:none}',
    ].join('');

    async function probe(url) {
      const base = String(url || '').replace(/\/+$/, '');
      if (!base) throw new Error('empty url');
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 4000);
      try {
        await fetch(base + '/api/metrics', { mode: 'no-cors', cache: 'no-store', signal: ctl.signal });
        return true;
      } finally {
        clearTimeout(timer);
      }
    }

    function readUrl() {
      try {
        return localStorage.getItem(LS_KEY) || DEFAULT_URL;
      } catch {
        return DEFAULT_URL;
      }
    }

    function saveUrl(url) {
      try {
        localStorage.setItem(LS_KEY, url);
      } catch {
        /* 隐私模式等场景忽略存储失败 */
      }
    }

    /** 画布图标：currentColor，随主题与选中态适配。 */
    function EntryIcon(props) {
      const size = (props && props.size) || 16;
      return h(
        'svg',
        {
          viewBox: '0 0 32 32', width: size, height: size, 'aria-hidden': true,
          style: { display: 'block', flex: 'none' },
        },
        h('rect', { x: 3.5, y: 6.5, width: 25, height: 19, rx: 3, fill: 'none', stroke: 'currentColor', strokeWidth: 2 }),
        h('circle', { cx: 11, cy: 13, r: 2.4, fill: 'currentColor' }),
        h('circle', { cx: 22, cy: 19, r: 2.4, fill: 'currentColor' }),
        h('path', { d: 'M13 14.5 L20 17.5', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }),
        h('path', { d: 'M8 21.5 H15', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', opacity: 0.45 }),
      );
    }

    /** 右侧栏 tab 主体：内嵌 agent-studio 画布。 */
    function StudioPage({ t }) {
      const [url, setUrl] = React.useState(readUrl);
      const [draft, setDraft] = React.useState(url);
      const [status, setStatus] = React.useState('probing');
      const [nonce, setNonce] = React.useState(0);
      const [editing, setEditing] = React.useState(false);

      const check = React.useCallback((u) => {
        setStatus('probing');
        probe(u).then(
          () => setStatus('up'),
          () => setStatus('down'),
        );
      }, []);

      React.useEffect(() => {
        check(url);
      }, [url, nonce, check]);

      const reload = () => setNonce((n) => n + 1);
      const openNew = () => {
        try { window.open(String(url).replace(/\/+$/, ''), '_blank', 'noopener'); } catch { /* 拦截时忽略 */ }
      };
      const submitUrl = (e) => {
        e.preventDefault();
        const next = draft.trim() || DEFAULT_URL;
        saveUrl(next);
        setUrl(next);
        setEditing(false);
      };

      const statusText = status === 'up' ? t('up') : status === 'down' ? t('down') : t('probing');

      let body;
      if (status === 'up') {
        body = h('iframe', {
          key: 'frame-' + nonce,
          className: 'dsh-as-frame',
          src: String(url).replace(/\/+$/, '') + '/',
          title: t('title'),
          referrerPolicy: 'no-referrer',
        });
      } else if (status === 'probing') {
        body = h('div', { className: 'dsh-as-loading' }, t('probing'));
      } else {
        body = h(
          'div',
          { className: 'dsh-as-down' },
          h(
            'div',
            { className: 'dsh-as-card' },
            h('h3', null, t('downTitle')),
            h('div', null, t('downBody')),
            h('div', { style: { margin: '10px 0 2px' } }, h('code', null, t('downCmd'))),
            h('div', { className: 'dsh-as-hint', style: { marginTop: 10 } }, t('hint')),
            h(
              'div',
              { className: 'dsh-as-row' },
              h('button', { className: 'dsh-as-btn', onClick: () => check(url) }, t('retry')),
              h('button', { className: 'dsh-as-btn', onClick: () => setEditing(true) }, t('settings')),
            ),
          ),
        );
      }

      return h(
        'div',
        { className: 'dsh-as-page' },
        h(
          'header',
          { className: 'dsh-as-head' },
          h(EntryIcon, { size: 16 }),
          h('span', { className: 'dsh-as-title' }, t('title')),
          h('span', { className: 'dsh-as-dot ' + status, role: 'status', 'aria-label': statusText }),
          h('span', { className: 'dsh-as-status' }, statusText),
          h('span', { className: 'dsh-as-spacer' }),
          h('button', { className: 'dsh-as-btn', onClick: () => setEditing(!editing), title: t('urlLabel') }, t('settings')),
          h('button', { className: 'dsh-as-btn', onClick: reload }, t('reload')),
          h('button', { className: 'dsh-as-btn', onClick: openNew, title: t('openNew') }, '⛶'),
        ),
        editing
          ? h(
            'form',
            { className: 'dsh-as-urlrow', onSubmit: submitUrl },
            h('label', { className: 'dsh-as-hint', htmlFor: 'dsh-as-url' }, t('urlLabel')),
            h('input', {
              id: 'dsh-as-url',
              value: draft,
              onChange: (e) => setDraft(e.target.value),
              placeholder: DEFAULT_URL,
              spellCheck: false,
            }),
            h('button', { className: 'dsh-as-btn', type: 'submit' }, t('save')),
            h('button', { className: 'dsh-as-btn', type: 'button', onClick: () => { setDraft(url); setEditing(false); } }, '✕'),
          )
          : null,
        h('div', { className: 'dsh-as-body' }, body),
      );
    }

    /** 左侧边缘悬停浮出入口：细透明热区贴左缘，hover 时展开为「无边面板」按钮。 */
    function EdgeLauncher({ t }) {
      const [hover, setHover] = React.useState(false);
      return h(
        'div',
        {
          className: 'dsh-as-edge' + (hover ? ' hover' : ''),
          onMouseEnter: () => setHover(true),
          onMouseLeave: () => setHover(false),
          role: 'button', tabIndex: 0, 'aria-label': t('trigger'),
          onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') openStudioTab(); },
        },
        h(EntryIcon, { size: 15 }),
        hover ? h('span', { className: 'dsh-as-edge-label' }, t('trigger')) : null,
      );
    }

    let openStudioTab = () => false;

    return {
      // sidebarRightTabs：官方右侧栏 tab 注册服务（@deepseek-ai/dsh-client-ui-sidebar-right）。
      inject: ['slots', 'locale', 'sidebarRightTabs'],
      apply(ctx) {
        const styleTag = document.createElement('style');
        styleTag.setAttribute('data-agent-studio-ui', '1');
        styleTag.textContent = CSS;
        document.head.append(styleTag);
        ctx.effect(() => () => styleTag.remove(), 'agent studio styles');

        let t = (key) => (STRINGS.zh[key] != null ? STRINGS.zh[key] : key);
        if (ctx.locale && typeof ctx.locale.register === 'function' && typeof ctx.locale.bind === 'function') {
          ctx.effect(() => ctx.locale.register(NS, STRINGS), 'agent studio locale');
          t = ctx.locale.bind(NS);
        }

        // 1) 右侧栏 tab 类型 + guide 胶囊（tab 条上的 chip、guide 页的介绍卡）。
        const tabs = ctx.get('sidebarRightTabs');
        if (tabs && typeof tabs.register === 'function') {
          ctx.effect(() => tabs.register({
            id: TAB_TYPE,
            kind: TAB_TYPE,
            title: () => t('tab'),
            guide: [{
              order: 40,
              title: () => t('tab'),
              description: () => t('guideDesc'),
              icon: EntryIcon,
            }],
          }), 'agent studio right tab type');
        }

        // 2) tab 主体：面板画布内容。
        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register(
          { name: 'sidebar.right.pane.tab', key: TAB_TYPE },
          () => h(StudioPage, { t }),
        ));

        // 3) 左侧边缘悬停浮出按钮：默认完全隐藏（不占侧栏、不常驻），
        //    鼠标移到 GUI 左缘中段才浮现「无边面板」入口，点击展开右栏 tab。
        ctx.slots.inject('shell.overlay', () => ctx.slots.register(
          { name: 'shell.overlay', id: 'agent-studio-edge', order: 52 },
          () => h(EdgeLauncher, { t }),
        ));

        // 打开面：每次点击重证 sidebarRight 服务。
        openStudioTab = () => {
          try {
            const face = ctx.get('sidebarRight');
            if (!face || typeof face.openTab !== 'function') return false;
            face.openTab(TAB_TYPE);
            return true;
          } catch {
            return false;
          }
        };
      },
    };
  },
});
