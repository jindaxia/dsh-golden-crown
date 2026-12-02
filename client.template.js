window.__ModuleLoader__.load({
  id: '@local/dsh-golden-crown',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    /* Square mark: 24x24 view. The crown and the whale share one transform so the
       crown stays seated on the head, and every shape stays inside the viewBox. */
    const MARK_VIEWBOX = '__MARK_VIEWBOX__';
    const WHALE = '__WHALE__';
    const WHALE_TRANSFORM = '__WHALE_TRANSFORM__';
    const CROWN = '__MARK_CROWN__';
    const CROWN_BAND = '__MARK_BAND__';
    const CROWN_BAND_COLOR = '__MARK_BAND_COLOR__';
    const JEWELS = __MARK_JEWELS__;

    /* Wordmark: 182x24 artwork; this occupant omits the mark, so it starts at x=26. */
    const DEEPSEEK = [__DEEPSEEK__];
    const HARNESS = [__HARNESS__];

    /* Gradient ids are per-instance: both slots can be mounted at the same time.
       Stops read CSS variables so the light theme can swap in a deeper gold:
       bright gold on a near-white sidebar is only ~1.3:1 and reads as white. */
    function GoldDefs(props) {
      const p = props.prefix;
      const v = (name) => 'var(--dgc-' + name + ')';
      return h('defs', null,
        h('linearGradient', { id: p + '-gold', x1: '0', y1: '0', x2: '0.25', y2: '1' },
          h('stop', { offset: '0', stopColor: v('gold-1') }),
          h('stop', { offset: '0.45', stopColor: v('gold-2') }),
          h('stop', { offset: '1', stopColor: v('gold-3') })),
        h('linearGradient', { id: p + '-crown', x1: '0', y1: '0', x2: '0', y2: '1' },
          h('stop', { offset: '0', stopColor: v('crown-1') }),
          h('stop', { offset: '0.5', stopColor: v('crown-2') }),
          h('stop', { offset: '1', stopColor: v('crown-3') })),
        h('linearGradient', { id: p + '-text', x1: '0', y1: '0', x2: '0', y2: '1' },
          h('stop', { offset: '0', stopColor: v('gold-1') }),
          h('stop', { offset: '0.5', stopColor: v('gold-2') }),
          h('stop', { offset: '1', stopColor: v('gold-3') })),
        h('linearGradient', { id: p + '-badge', x1: '0', y1: '0', x2: '0', y2: '1' },
          h('stop', { offset: '0', stopColor: v('badge-1') }),
          h('stop', { offset: '1', stopColor: v('badge-2') })));
    }

    /** The whale mark, gold, wearing a crown. */
    function GoldenCrownMark(props) {
      const size = (props && props.size) || 24;
      return h('svg', {
        width: size, height: size, viewBox: MARK_VIEWBOX, fill: 'none',
        overflow: 'visible', 'aria-hidden': true, 'data-dgc-mark': '',
        style: { display: 'block', overflow: 'visible' },
      },
        h(GoldDefs, { prefix: 'dgc-mark' }),
        h('g', { transform: WHALE_TRANSFORM },
          h('path', {
            d: WHALE, fill: 'url(#dgc-mark-gold)',
            stroke: 'var(--dgc-edge)', strokeWidth: 0.30, strokeLinejoin: 'round',
          }),
          h('path', {
            d: CROWN, fill: 'url(#dgc-mark-crown)',
            stroke: 'var(--dgc-edge)', strokeWidth: 0.30, strokeLinejoin: 'round',
          }),
          JEWELS.map(function (j, i) {
            return h('circle', {
              key: 'j' + i, cx: j[0], cy: j[1], r: j[2],
              fill: '#FFF7D6', stroke: 'var(--dgc-edge)', strokeWidth: 0.22,
            });
          }),
          h('path', {
            d: CROWN_BAND, fill: CROWN_BAND_COLOR,
            stroke: 'var(--dgc-edge)', strokeWidth: 0.26, strokeLinejoin: 'round',
          })));
    }

    /** Gold "deepseek" wordmark with a gold HARNESS badge. */
    function GoldenCrownName(props) {
      const size = (props && props.size) || 24;
      return h('svg', {
        width: size * 156 / 24, height: size, viewBox: '26 0 156 24', fill: 'none',
        'aria-hidden': true, style: { display: 'block' },
      },
        h(GoldDefs, { prefix: 'dgc-name' }),
        DEEPSEEK.map(function (p, i) {
          return h('path', { key: 'd' + i, d: p, fill: 'url(#dgc-name-text)' });
        }),
        h('rect', {
          x: 129.348, y: 5.5, width: 52, height: 14, rx: 2,
          fill: 'url(#dgc-name-badge)',
        }),
        HARNESS.map(function (p, i) {
          return h('path', { key: 'h' + i, d: p, fill: '#3A2A05' });
        }));
    }

    /* The crown rises above the 24px brand box, so the brand chain must not clip.
       Each :has() level walks up exactly one ancestor: mark, brandMark,
       brandIdentity, brand, logoRow. Scoped by our own marker attribute, so it
       never matches a brand row that another occupant renders. */
    /* Dark theme: bright gold reads well on the dark sidebar.
       Light theme: the same gold is ~1.3:1 on near-white and looks white, so
       every stop shifts to a deeper, saturated gold. */
    const CSS = [
      ':root,[data-ds-dark-theme]{'
        + '--dgc-gold-1:#FFD75E;--dgc-gold-2:#F0B429;--dgc-gold-3:#B87300;'
        + '--dgc-crown-1:#FFE38A;--dgc-crown-2:#FFC42E;--dgc-crown-3:#C98700;'
        + '--dgc-badge-1:#FFDD6E;--dgc-badge-2:#DFA000;--dgc-edge:#7A5000;'
        + '}',
      'html:not([data-ds-dark-theme]) body:not([data-ds-dark-theme]),'
        + 'body:not([data-ds-dark-theme]){'
        + '--dgc-gold-1:#C98A00;--dgc-gold-2:#B07400;--dgc-gold-3:#8A5A00;'
        + '--dgc-crown-1:#D09A0C;--dgc-crown-2:#B77F00;--dgc-crown-3:#8F6200;'
        + '--dgc-badge-1:#D9A21A;--dgc-badge-2:#B07A00;--dgc-edge:#5C3A00;'
        + '}',
      '[data-dgc-mark]{overflow:visible}',
      ':has(> [data-dgc-mark]){overflow:visible}',
      ':has(> * > [data-dgc-mark]){overflow:visible}',
      ':has(> * > * > [data-dgc-mark]){overflow:visible}',
      ':has(> * > * > * > [data-dgc-mark]){overflow:visible}',
    ].join('')

    const CSS_TAG = '@local/dsh-golden-crown/brand-overflow.css'

    /* Install the unclipping style tag.
       The attribute selector MUST quote its value: the id contains '@' and '/',
       which are not valid unquoted in CSS, so querySelector would throw a
       SyntaxError inside apply() and take the whole plugin down. */
    function installStyle() {
      if (typeof document === 'undefined' || document.head === null) return function () {}
      const selector = 'style[data-plugin-css=' + JSON.stringify(CSS_TAG) + ']'
      let existing = null
      try {
        existing = document.querySelector(selector)
      } catch (err) {
        existing = null
      }
      if (existing !== null) return function () {}
      const tag = document.createElement('style')
      tag.dataset.plugin = '@local/dsh-golden-crown'
      tag.dataset.pluginCss = CSS_TAG
      tag.textContent = CSS
      document.head.appendChild(tag)
      return function () { tag.remove() }
    }

    /* Style installation is best-effort. Nothing it does may prevent the slot
       registrations below: losing the unclipping CSS only clips the crown,
       while an escaping error costs the whole brand artwork. */
    function installStyleSafely(ctx) {
      try {
        ctx.effect(function () {
          try {
            return installStyle()
          } catch (err) {
            return function () {}
          }
        })
      } catch (err) {
        try {
          installStyle()
        } catch (err2) {
          /* ignore: fall back to the clipped rendering */
        }
      }
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        installStyleSafely(ctx)
        ctx.slots.inject('sidebar.brand.mark', () =>
          ctx.slots.register({ name: 'sidebar.brand.mark', priority: -1 }, GoldenCrownMark));
        ctx.slots.inject('sidebar.brand.name', () =>
          ctx.slots.register({ name: 'sidebar.brand.name', priority: -1 }, GoldenCrownName));
      },
    };
  },
});
