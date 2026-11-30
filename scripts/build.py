#!/usr/bin/env python3
"""Package public website assets, an archive bundle, and an edition RSS feed."""
import json
import shutil
from datetime import datetime, timezone
from email.utils import format_datetime
from xml.etree import ElementTree as ET
from generate import ROOT, load, validate_site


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
    site = 'https://kjincs.github.io/pickleball-rally/'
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
