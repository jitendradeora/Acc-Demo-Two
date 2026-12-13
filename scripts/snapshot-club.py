"""Package a capture of the club's public HTML. Run with Python + lxml + Pillow.

The input directory contains sitemap.xml and one HTML file per URL, with
slashes in the names replaced by underscores (and home.html for /).
"""
import copy
import hashlib
import io
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote, unquote, urljoin, urlparse
from urllib.request import urlopen

from lxml import etree, html
from PIL import Image, ImageOps

origin = 'https://shjarabclub.ae'
capture = Path(sys.argv[1])
assets = Path('public/club')
data = Path('src/club/data')
assets.mkdir(parents=True, exist_ok=True)
data.mkdir(parents=True, exist_ok=True)


def text(node):
    return node.text_content().strip() if node is not None else ''


def first(node, path):
    return next(iter(node.xpath(path)), None) if node is not None else None


def load(path):
    file = capture / ((path.strip('/').replace('/', '_') or 'home') + '.html')
    if not file.exists():
        file = capture / (quote(path.strip('/'), safe='/').replace('/', '_') + '.html')
    return html.parse(str(file)).getroot()


def dump(name, value):
    (data / (name + '.json')).write_text(json.dumps(value, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


media = {}


def image_url(src, local=False):
    if not src or src.startswith('data:'):
        return ''
    src = urljoin(origin, src)
    if not local or urlparse(src).scheme != 'https':
        return src
    name = urlparse(src).path.split('/')[-1]
    named = {'acc-logo.webp': 'logo', 'aa-acc-banner-latest.webp': 'club-exterior',
             'dd60f99c-b33c-40cd-8e1e-a10495f05c19.jpeg': 'club-gallery'}
    key = named.get(name, hashlib.sha1(src.encode()).hexdigest()[:14])
    media[src] = key
    return '/club/' + key + '.webp'


def ld(root):
    result = {}
    for raw in root.xpath('//script[@type="application/ld+json"]/text()'):
        try:
            obj = json.loads(raw)
            if isinstance(obj, dict) and isinstance(obj.get('@type'), str):
                result[obj['@type']] = obj
        except ValueError:
            pass
    return result


allowed = set('a article aside b blockquote br caption dd details div dl dt em figcaption figure h2 h3 h4 h5 h6 hr i iframe img li ol p section small span strong sub summary sup table tbody td th thead time tr u ul'.split())
attributes = {'href', 'src', 'alt', 'title', 'colspan', 'rowspan', 'datetime', 'lang', 'dir', 'id'}


def clean(node, omit=(), local=False):
    if node is None:
        return ''
    node = copy.deepcopy(node)
    for selector in omit:
        for part in node.xpath(selector):
            if part.getparent() is not None:
                part.drop_tree()
    for part in list(node.iterdescendants()):
        if not isinstance(part.tag, str):
            if part.getparent() is not None:
                part.getparent().remove(part)
            continue
        if any(a.tag in ('script', 'style', 'svg', 'form', 'button', 'noscript', 'template') for a in part.iterancestors()):
            continue
        if part.tag in ('script', 'style', 'svg', 'form', 'button', 'noscript', 'template', 'h1'):
            part.drop_tree()
            continue
        if part.tag not in allowed:
            part.drop_tag()
            continue
        classes = part.get('class', '').split()
        presentation = []
        if part.tag == 'div':
            if any('grid-cols-' in c for c in classes):
                presentation.append('source-grid')
            if 'bg-white' in classes and any(c.startswith(('rounded', 'border')) for c in classes):
                presentation.append('source-panel')
        for key, value in list(part.attrib.items()):
            if key not in attributes or (key in ('src', 'href') and not re.match(r'^(https?://|/|#|mailto:|tel:)', value)):
                del part.attrib[key]
        if presentation:
            part.set('class', ' '.join(presentation))
        if part.tag == 'img':
            part.set('src', image_url(part.get('src'), local))
        if part.tag == 'iframe':
            if not part.get('src', '').startswith('https://www.google.com/maps/embed'):
                part.drop_tree()
            else:
                part.set('loading', 'lazy')
    return html.tostring(node, encoding='unicode', method='html').split('>', 1)[1].rsplit('<', 1)[0]


def images(root):
    return root.xpath('.//img/@src')


def card_list(container, local=False):
    results = []
    for h in container.xpath('.//h3'):
        a = h.getparent()
        path = a.get('href', '')
        if not re.match(r'^/(news|events|opinion|sociable|children|culture|the-club-in-the-media)/[0-9]+$', path):
            continue
        card = a.getparent().getparent()
        src = next(iter(images(card)), '')
        date = first(card, './/*[contains(@class,"lucide-clock") or contains(@class,"lucide-calendar")]/following-sibling::span')
        badge = first(card, './/a[img]/div|.//div[a/img]/div')
        desc = text(first(card, './/p'))
        results.append(dict(path=path, title=text(h), src=image_url(src, local), date=text(date),
                            category=text(badge), description=desc))
    return results


home_root = load('/')
sections = home_root.xpath('//main//section')
hero, mission = sections[:2]
newsletter = re.search(r'\\"newsletter\\":\{(.*?)\}', (capture/'home.html').read_text()).group(1).replace('\\"', '"')
newsletter = json.loads('{' + newsletter + '}')
home = dict(intro=text(first(hero, './/p')), hero=image_url(images(hero)[0], True),
            mission=text(first(mission, './/p')), missionImage=image_url(images(mission)[0], True),
            objectives=[text(e) for e in mission.xpath('.//li')],
            video=text(first(hero, './/button')), spotlight=text(first(hero, './/a')),
            spotlightUrl=first(hero, './/a').get('href'), logo=image_url(images(home_root)[0], True),
            newsletterTitle=newsletter['title'], newsletterDescription=newsletter['description'],
            news=card_list(sections[3], True), events=card_list(sections[2], True))

urls = [unquote(urlparse(v).path) or '/' for v in etree.parse(str(capture/'sitemap.xml')).xpath('//*[local-name()="loc"]/text()')]
exact = {}
for listing in ['/news', '/events', '/opinions']:
    for card in card_list(first(load(listing), '//main')):
        exact[card['path']] = card
categories = {}
for file in sorted(capture.glob('category_*.html')):
    try:
        root = html.parse(str(file)).getroot()
        category = text(first(root, '//main//h1'))
        for card in card_list(first(root, '//main')):
            if category:
                categories.setdefault(card['path'], []).append(category)
    except (AttributeError, etree.XMLSyntaxError):
        pass
joins = ['/' + path.stem.replace('_', '/') for path in sorted(capture.glob('events_*_join.html'))]
urls = list(dict.fromkeys(urls + list(exact) + [item['path'] for item in home['news'] + home['events']] + joins))
pages, cards = {}, {}
listings = ['/', '/news', '/events', '/opinions', '/gallery', '/programs', '/search']
for path in urls:
    if path in listings:
        continue
    try:
        root = load(path)
    except (OSError, etree.XMLSyntaxError):
        continue
    main = first(root, '//main')
    if main is None:
        continue
    h = first(main, './/h1')
    structured = ld(main)
    meta = next(iter(root.xpath('//meta[@name="description"]/@content')), '')
    title = text(h) or next(iter(root.xpath('//title/text()')), '')
    if title == 'وسم:':
        title += ' ' + next(iter(root.xpath('//title/text()')), '')
    if not title or '404' in title:
        continue
    headline = structured.get('NewsArticle') or structured.get('Article') or structured.get('BlogPosting') or structured.get('Event')
    prose = first(main, './/div[contains(concat(" ",normalize-space(@class)," ")," prose ")]')
    p = first(main, './/p')
    lead = text(first(prose, './/p')) if prose is not None else text(p)
    source_img = next(iter(images(main)), '')
    category = text(first(main, './/a[contains(@href,"/category/")]'))
    date = text(first(main, './/*[contains(@class,"lucide-clock")]/following-sibling::span'))
    date = date or text(first(main, './/*[contains(@class,"lucide-clock")]/..'))
    if path.startswith('/events/'):
        category = category or text(first(h.getparent(), './span'))
        date = exact.get(path, {}).get('date') or next(iter(re.findall(r'\d{1,2} [\u0600-\u06ff]+ \d{4}', main.text_content())), '')
    form = bool(main.xpath('.//form')) and not bool(headline)
    omit = ['.//h3[normalize-space(.)="ابقَ على اطلاع دائم"]/../..']
    if not headline and h is not None:
        omit.append('.//h1/../..')
        if path in ('/share', '/service-fees', '/lecture-hall-booking', '/condolence-hall-booking', '/swimming-subscription', '/privacy-policy', '/terms-of-use'):
            omit.pop()
    body = clean(main, omit, path in ('/about',))
    entry = dict(path=path, title=title, description=meta or lead, body=body, form=form,
                 src=image_url(source_img), category=category, date=date)
    pages[path] = entry
    if (path.startswith(('/news/', '/opinion/', '/events/', '/children/', '/culture/', '/sociable/', '/the-club-in-the-media/')) and path.count('/') == 2):
        item = exact.get(path, {})
        record_start = (headline or {}).get('startDate', '')
        record_date = (headline or {}).get('datePublished', '') or record_start
        cards[path] = dict(path=path, title=title, src=image_url(source_img) or item.get('src', ''),
                           category=item.get('category') or category, categories=categories.get(path, []), date=item.get('date') or date,
                           iso=record_date, description=(lead if record_start else '') or item.get('description') or meta or lead)

for item in home['events']:
    data_item = cards.get(item['path'], {})
    item.update(iso=data_item.get('iso', ''), description=data_item.get('description', ''))

program_root = first(load('/programs'), '//main')
programs = [dict(path='/programs/'+slug, title=text(el),
                 description=text(next((p for ancestor in el.iterancestors() if (p := first(ancestor, './/p')) is not None), None)))
            for slug, el in zip(['children', 'social', 'culture', 'art', 'sports'], program_root.xpath('.//h3'))]
gallery_root = first(load('/gallery'), '//main')
gallery = [dict(title=text(first(e.getparent(), './/p')) or e.get('alt'), alt=e.get('alt'), src=image_url(e.get('src'), True),
                category=text(first(e.getparent(), './/span'))) for e in gallery_root.xpath('.//img')]
contact = first(load('/contact'), '//main')
home['map'] = first(contact, './/iframe').get('src')
home['mapLink'] = next(a for a in contact.xpath('.//a/@href') if 'google.ae/maps' in a)
home['programIntro'] = text(first(program_root, './/p'))
home['galleryIntro'] = text(first(gallery_root, './/p'))

publication_html = (capture/'publications.html').read_text()
publication = json.loads(re.search(r'var albumBookData = (.+?);\s*\n', publication_html).group(1))
books = []
for folder in publication['book']:
    for book in folder['selectedBooks']:
        books.append(dict(path='/publications/'+book['bLink'], title=book['title'].strip(), description=book['desc'],
                          category=folder['folderName'], src=book['shot'].replace('http:', 'https:', 1),
                          reader=book['url'].replace('http:', 'https:', 1)))

dump('home', home)
dump('pages', pages)
dump('collections', dict(cards=list(cards.values()), gallery=gallery, programs=programs, books=books, publicationIntro=publication['user']['about']))
dump('unavailable', [path for path in urls if path not in pages and path not in listings and not path.endswith('/join')])


def download(item):
    src, key = item
    path = assets / (key + '.webp')
    if not path.exists():
        try:
            with urlopen(src, timeout=20) as response:
                img = ImageOps.exif_transpose(Image.open(io.BytesIO(response.read())))
                img.thumbnail((1120, 1120))
                img.save(path, 'WEBP', quality=86, method=5)
        except Exception as error:
            print(src, error)


with ThreadPoolExecutor(max_workers=8) as pool:
    list(pool.map(download, media.items()))
print(f'{len(pages)} pages, {len(cards)} editorial entries, {len(books)} publications, {len(media)} optimized images.')
