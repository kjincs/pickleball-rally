#!/usr/bin/env python3
"""Package public website assets, an archive bundle, and an edition RSS feed."""
import json
import re
import shutil
from datetime import datetime, timezone
from email.utils import format_datetime
from html import escape
from urllib.parse import quote, unquote, urlencode, urlsplit
from xml.etree import ElementTree as ET
from generate import ROOT, load, validate_site

SITE = 'https://kjincs.github.io/pickleball-rally/'
CATEGORY_ZH = {'Style': '穿搭与装备', 'Community': '人物与社群', 'News': '重要新闻', 'Trends': '新兴趋势', 'Paddle knowledge': '球拍知识'}
SOURCE_LABELS = {'official': ('Official source', '官方来源'), 'reporting': ('Reporting', '媒体报道'), 'brand': ('Brand perspective', '品牌观点'),
                 'forum': ('Community perspective · forum', '社区观点 · 论坛'), 'social': ('Community perspective · social', '社区观点 · 社交媒体')}


def story_art():
    """Read the picture registry shared with the browser; its entries are plain JSON."""
    source = (ROOT / 'assets/pictures.js').read_text(encoding='utf-8')
    read = lambda name: json.loads(re.search('const ' + name + r' = (\{.*?\n\});', source, re.S).group(1))
    photos = read('rallyPictures')
    # Same two assigned photos as pictureForStory in the browser.
    return {**read('rallyStoryArt'), '8b9672dc8c69': photos['courts'], '9817eea9f8d2': photos['balls']}


def picture(story, art):
    """Return (page image, sharing image, details, is_photo). Paths are relative to the site root."""
    image = story.get('image') or art.get(story['id'])
    if not image:
        return None, 'assets/photos/pickleballs-on-court.jpg', None, False
    if image.get('type') == 'illustration':
        card = 'assets/social/' + image['src'].rsplit('/', 1)[1].replace('.svg', '.jpg')
        return image['src'], card if (ROOT / card).is_file() else 'assets/photos/pickleballs-on-court.jpg', image, False
    src = image['src']
    if urlsplit(src).hostname == 'upload.wikimedia.org':
        # Originals can be many megabytes; ask Commons for a resized copy.
        name = unquote(urlsplit(src).path.rsplit('/', 1)[1])
        src = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + quote(name) + '?width=1200'
    return src, src, image, True


def page_shell(zh, title, description, path, other, image, body):
    prefix = '../../' if zh else '../'
    t = lambda en, cn: cn if zh else en
    url, alternate = SITE + path, SITE + other
    share = image if image.startswith('https://') else SITE + image
    en_url, zh_url = (alternate, url) if zh else (url, alternate)
    e = lambda value: escape(value, quote=True)
    switch = '../' + other.rsplit('/', 1)[1] if zh else 'zh/' + other.rsplit('/', 1)[1]
    return f'''<!doctype html>
<html lang="{t('en', 'zh-CN')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)} · Rally</title><meta name="description" content="{e(description)}"><link rel="canonical" href="{e(url)}">
<link rel="alternate" hreflang="en" href="{e(en_url)}"><link rel="alternate" hreflang="zh-CN" href="{e(zh_url)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Rally"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(description)}"><meta property="og:url" content="{e(url)}"><meta property="og:image" content="{e(share)}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="{prefix}assets/style.css"></head>
<body><div class="wrap"><header><a class="logo" href="{prefix}index.html#page=edition&amp;lang={t('en', 'zh')}" aria-label="{t('Rally home', 'Rally 首页')}">rally<span>∙</span></a><nav><a href="{t('index.html', 'index.html')}">{t('All stories', '全部故事')}</a><a href="{switch}" lang="{t('zh-CN', 'en')}">{t('中文', 'English')}</a></nav></header>
<main class="story-page">{body}</main><footer><span>rally∙ &nbsp; {t('A fresh perspective on pickleball.', '匹克球的新视角。')}</span></footer></div></body></html>
'''


def story_html(story, edition, art, config, zh):
    t = lambda en, cn: cn if zh else en
    v = lambda item, key: escape(item[key + '_zh'] if zh else item[key], quote=True)
    root = '../../' if zh else '../'
    src, share, image, photo = picture(story, art)
    figure = ''
    if src:
        shown = src if src.startswith('https://') else root + src
        if photo:
            context = t('Context photo · not the reported event', '主题配图 · 非报道现场') if image.get('contextual') is not False else t('Source photo', '来源照片')
            credit = (t('Photo: ', '摄影：') + f'<a href="{escape(image["source_url"], quote=True)}">{escape(image["creator"])}</a> · '
                      f'<a href="{escape(image["license_url"], quote=True)}">{escape(image["license"])}</a><span>{context} · {t("Resized / cropped to fit", "已缩放／按版面裁切")}</span>')
        else:
            credit = t('Original Rally illustration', 'Rally 原创插画')
        figure = f'<figure class="story-picture"><div class="picture-frame"><img src="{escape(shown, quote=True)}" alt="{v(image, "alt")}" width="1200" height="750"></div><figcaption>{credit}</figcaption></figure>'
    profile = ''.join(f'<dt>{v(d, "label")}</dt><dd>{v(d, "text")}</dd>' for d in story.get('details', []))
    published = story.get('published_at') or t('Publication date not stated', '发布日期未注明')
    kind = t('Evergreen', '背景阅读') if story['kind'] == 'evergreen' else t('News', '新闻')
    original = t('Chinese original', '中文原文') if story['source_language'] == 'zh' else t('English original', '英文原文')
    review = 'https://github.com/' + config['repository'] + '/issues/new?' + urlencode({'template': 'review.yml', 'title': f'[Review] {edition["id"]} / {story["id"]}', 'edition': edition['id'], 'story': story['id']})
    form = config.get('feedback_form', {})
    if form.get('url', '').startswith('https://'):
        extra = {form[k]: value for k, value in (('edition_field', edition['id']), ('story_field', story['id'])) if form.get(k)}
        review = form['url'] + (('&' if '?' in form['url'] else '?') + urlencode(extra) if extra else '')
    others = ''.join(f'<li><a href="{escape(o["id"])}.html">{v(o, "title")}</a></li>' for o in edition['stories'] if o['id'] != story['id'])
    more = f'<section class="more"><h2>{t("More from this edition", "本期更多故事")}</h2><ul>{others}</ul></section>' if others else ''
    category = CATEGORY_ZH[story['category']] if zh else story['category']
    body = f'''{figure}<span class="tag">{escape(category)}</span><h1>{v(story, 'title')}</h1><p class="summary">{v(story, 'summary')}</p>{'<dl class="profile">' + profile + '</dl>' if profile else ''}
<p class="why">{t('Why it matters: ', '推荐理由：')}{v(story, 'why')}</p>
<div class="meta">{escape(story['source'])} · {escape(published)} · {kind}</div><div class="source-kind">{SOURCE_LABELS[story['source_type']][zh]} · {original} · {t('AI-assisted summary', 'AI 辅助摘要')}</div>
<a class="pill solid" href="{escape(story['url'], quote=True)}">{t('Read the original ↗', '阅读原文 ↗')}</a>
<div class="actions"><a href="{root}index.html#page=edition&amp;lang={t('en', 'zh')}&amp;edition={edition['id']}">{t('Open the full edition', '查看整期')} · {edition['date']}</a><a class="review-link" href="{escape(review, quote=True)}">{t('Leave feedback ↗', '留言反馈 ↗')}</a></div>{more}'''
    name = story['id'] + '.html'
    paths = ('story/' + name, 'story/zh/' + name)
    description = story['summary_zh'] if zh else story['summary']
    return page_shell(zh, story['title_zh'] if zh else story['title'], description if len(description) <= 200 else description[:197].rstrip() + '…', paths[zh], paths[not zh], share, body)


def write_story_pages(out, editions, config):
    """One crawlable, shareable page per story and language, plus an index and sitemap."""
    art = story_art()
    (out / 'story/zh').mkdir(parents=True)
    locations, seen = [('', editions[0]['date'])], set()
    for edition in editions:
        for story in edition['stories']:
            if not re.fullmatch(r'[A-Za-z0-9_-]+', story['id']) or story['id'] in seen or story['id'] == 'index':
                raise ValueError('Story IDs must be unique, simple names')
            seen.add(story['id'])
            for zh, folder in ((False, 'story/'), (True, 'story/zh/')):
                path = folder + story['id'] + '.html'
                (out / path).write_text(story_html(story, edition, art, config, zh), encoding='utf-8')
                locations.append((path, edition['date']))
    for zh, folder, other in ((False, 'story/', 'story/zh/'), (True, 'story/zh/', 'story/')):
        sections = ''.join(f'<section class="more"><h2>{e["date"]}</h2><ul>' + ''.join(
            f'<li><a href="{s["id"]}.html">{escape(s["title_zh"] if zh else s["title"])}</a></li>' for s in e['stories']) + '</ul></section>' for e in editions)
        title = '全部故事' if zh else 'All stories'
        description = '按日期浏览 Rally 的全部匹克球故事。' if zh else 'Every Rally pickleball story, by edition date.'
        (out / folder / 'index.html').write_text(page_shell(zh, title, description, folder + 'index.html', other + 'index.html', 'assets/photos/pickleballs-on-court.jpg', f'<h1>{title}</h1><p class="lede">{description}</p>{sections}'), encoding='utf-8')
        locations.append((folder + 'index.html', editions[0]['date']))
    sitemap = ET.Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
    for path, modified in locations:
        entry = ET.SubElement(sitemap, 'url')
        ET.SubElement(entry, 'loc').text = SITE + path
        ET.SubElement(entry, 'lastmod').text = modified
    ET.ElementTree(sitemap).write(out / 'sitemap.xml', encoding='utf-8', xml_declaration=True)


def build_site():
    validate_site()
    out = ROOT / '_site'
    if out.exists():
        shutil.rmtree(out)
    out.mkdir()
    for item in ['index.html', 'config.json', 'assets', 'data']:
        source = ROOT / item
        if source.is_dir():
            shutil.copytree(source, out / item)
        else:
            shutil.copy2(source, out / item)
    editions = [load(f'data/editions/{eid}.json') for eid in load('data/index.json')['editions']]
    (out / 'data/library.json').write_text(json.dumps({'editions': editions}, ensure_ascii=False) + '\n')
    write_story_pages(out, editions, load('config.json'))
    site = SITE
    rss = ET.Element('rss', version='2.0')
    channel = ET.SubElement(rss, 'channel')
    for key, value in [('title', 'Rally · Pickleball culture'), ('link', site),
                       ('description', 'Pickleball stories in English and Simplified Chinese, with original sources.'), ('language', 'en')]:
        ET.SubElement(channel, key).text = value
    for edition in editions:
        item = ET.SubElement(channel, 'item')
        url = site + '#page=edition&lang=en&edition=' + edition['id']
        ET.SubElement(item, 'title').text = 'Rally · ' + edition['date']
        ET.SubElement(item, 'link').text = url
        ET.SubElement(item, 'guid', isPermaLink='true').text = url
        stamp = datetime.fromisoformat(edition['created_at'].replace('Z', '+00:00')) if edition.get('created_at') else datetime.fromisoformat(edition['date']).replace(tzinfo=timezone.utc)
        ET.SubElement(item, 'pubDate').text = format_datetime(stamp)
        ET.SubElement(item, 'description').text = '\n'.join(story['title'] + ' / ' + story['title_zh'] for story in edition['stories'])
    ET.ElementTree(rss).write(out / 'feed.xml', encoding='utf-8', xml_declaration=True)
    (out / '.nojekyll').touch()
    print('Public site packaged in _site/')


if __name__ == '__main__':
    build_site()
