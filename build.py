# -*- coding: utf-8 -*-
"""构建插件的 client.js 与 icon.svg：把矢量数据注入 client.template.js。

用法：python build.py
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def esc(s):
    return s.replace('\\', '\\\\').replace("'", "\\'")


def main():
    data = json.load(open(os.path.join(HERE, 'artwork.json'), encoding='utf-8'))
    tpl = open(os.path.join(HERE, 'client.template.js'), encoding='utf-8').read()
    mark = data['mark']

    out = tpl
    out = out.replace('__MARK_VIEWBOX__', mark['viewBox'])
    out = out.replace('__WHALE__', esc(data['whale']))
    out = out.replace('__WHALE_TRANSFORM__', mark['whaleTransform'])
    out = out.replace('__MARK_CROWN__', mark['crown'])
    out = out.replace('__MARK_BAND__', mark['band'])
    out = out.replace('__MARK_BAND_COLOR__', mark['bandColor'])
    out = out.replace('__MARK_JEWELS__', json.dumps([list(j) for j in mark['jewels']]))
    out = out.replace('__DEEPSEEK__', ','.join("'" + esc(p) + "'" for p in data['deepseek']))
    out = out.replace('__HARNESS__', ','.join("'" + esc(p) + "'" for p in data['harness']))

    for token in ('__WHALE__', '__DEEPSEEK__', '__HARNESS__', '__MARK_CROWN__',
                  '__MARK_BAND__', '__MARK_JEWELS__', '__MARK_VIEWBOX__'):
        assert token not in out, '占位符未替换: ' + token
    open(os.path.join(HERE, 'client.js'), 'w', encoding='utf-8').write(out)
    print('client.js', len(out), 'bytes')

    # icon.svg：插件图标是独立图片，必须自带紧致 viewBox（含上探的皇冠）。
    # mark 在侧栏里则保持 0 0 24 24（鲸鱼大小/位置不变），靠 overflow:visible 让皇冠探出。
    icon_vb = mark.get('iconViewBox', mark['viewBox'])
    icon = (
        '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" '
        'viewBox="' + icon_vb + '" fill="none" '
        'role="img" aria-label="Golden crowned whale">'
        '<defs>'
        '<linearGradient id="gc-gold" x1="0" y1="0" x2="0.25" y2="1">'
        '<stop offset="0" stop-color="#FFD75E"/><stop offset="0.45" stop-color="#F0B429"/>'
        '<stop offset="1" stop-color="#B87300"/></linearGradient>'
        '<linearGradient id="gc-crown" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0" stop-color="#FFE38A"/><stop offset="0.5" stop-color="#FFC42E"/>'
        '<stop offset="1" stop-color="#C98700"/></linearGradient></defs>'
        '<g transform="' + mark['whaleTransform'] + '">'
        '<path d="' + data['whale'] + '" fill="url(#gc-gold)" '
        'stroke="#7A5000" stroke-width="0.30" stroke-linejoin="round"/>'
        '<path d="' + mark['crown'] + '" fill="url(#gc-crown)" stroke="#7A5000" '
        'stroke-width="0.30" stroke-linejoin="round"/>'
        + ''.join('<circle cx="%s" cy="%s" r="%s" fill="#FFF7D6" stroke="#7A5000" '
                  'stroke-width="0.22"/>' % (x, y, r) for x, y, r in mark['jewels'])
        + ('<path d="' + mark['band'] + '" fill="' + mark['bandColor'] + '" stroke="#7A5000" '
           'stroke-width="0.26" stroke-linejoin="round"/>' if mark.get('band', '') else '')
        + '</g></svg>'
    )
    open(os.path.join(HERE, 'icon.svg'), 'w', encoding='utf-8').write(icon)
    print('icon.svg', len(icon), 'bytes')


if __name__ == '__main__':
    main()
