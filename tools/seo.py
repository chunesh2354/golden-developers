"""SEO generator for the Golden Developers site. Safe to re-run.

    python tools/seo.py https://your-domain.example/

Writes, for the given public address:
  - the SEO block in index.html (title, description, canonical, Open Graph, Twitter, JSON-LD)
  - blog/<slug>/index.html  one real, indexable page per journal article
  - sitemap.xml, robots.txt, 404.html

When the site moves to a new domain, run it again with the new address and commit.
"""
import html, json, os, re, shutil, sys
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = sys.argv[1].rstrip('/') + '/'
NAME = 'Golden Developers'
PHONE = '+918988949494'
HOME_TITLE = 'Golden Developers | Open Plots & Layouts in Vijayawada, Andhra Pradesh'
HOME_DESC = ('Golden Developers, Vijayawada: residential open plots and plotted layouts. Explore the ongoing '
             'Vijaya Ganapathi Nagar project at Velagaleru, earlier developments, brochures and buyer guides. '
             'Enquire on WhatsApp.')
OG_IMAGE = 'assets/project-film-poster.jpg'
START, END = '<!-- seo:start -->', '<!-- seo:end -->'

def read(rel):
    return open(os.path.join(ROOT, rel), encoding='utf-8').read()

def write(rel, text):
    path = os.path.join(ROOT, *rel.split('/'))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8', newline='\n').write(text)

def esc(s):
    return html.escape(str(s), quote=True)

def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False).replace('</', '<\\/') + '</script>'

ORG = {
    '@type': 'RealEstateAgent', '@id': SITE + '#organization', 'name': NAME, 'url': SITE,
    'logo': SITE + 'assets/golden-logo.png', 'image': SITE + OG_IMAGE, 'telephone': PHONE,
    'description': 'Layouts and plotted residential developments in and around Vijayawada, Andhra Pradesh.',
    'address': {'@type': 'PostalAddress', 'addressLocality': 'Vijayawada', 'addressRegion': 'Andhra Pradesh', 'addressCountry': 'IN'},
    'areaServed': ['Vijayawada', 'Velagaleru', 'Amaravati', 'NTR district', 'Andhra Pradesh'],
    'contactPoint': {'@type': 'ContactPoint', 'telephone': PHONE, 'contactType': 'sales',
                     'areaServed': 'IN', 'availableLanguage': ['en', 'te']},
}

def seo_block(title, desc, url, image, kind, schema, base=None):
    parts = [START]
    if base:
        parts.append('<base href="%s"/>' % base)
    parts += [
        '<title>%s</title>' % esc(title),
        '<meta content="%s" name="description"/>' % esc(desc),
        '<meta content="index,follow,max-image-preview:large" name="robots"/>',
        '<link href="%s" rel="canonical"/>' % esc(url),
        '<meta content="%s" property="og:site_name"/>' % NAME,
        '<meta content="%s" property="og:type"/>' % kind,
        '<meta content="%s" property="og:title"/>' % esc(title),
        '<meta content="%s" property="og:description"/>' % esc(desc),
        '<meta content="%s" property="og:url"/>' % esc(url),
        '<meta content="%s" property="og:image"/>' % esc(SITE + image),
        '<meta content="en_IN" property="og:locale"/>',
        '<meta content="summary_large_image" name="twitter:card"/>',
        '<meta content="%s" name="twitter:title"/>' % esc(title),
        '<meta content="%s" name="twitter:description"/>' % esc(desc),
        '<meta content="%s" name="twitter:image"/>' % esc(SITE + image),
        '<meta content="IN-AP" name="geo.region"/>',
        '<meta content="Vijayawada" name="geo.placename"/>',
        ld({'@context': 'https://schema.org', '@graph': schema}),
        END,
    ]
    return '\n'.join(parts)

OLD_TAGS = [
    r'<title>.*?</title>', r'<meta content="[^"]*" name="description"/>', r'<meta content="[^"]*" name="robots"/>',
    r'<meta content="[^"]*" property="og:[a-z_]+"/>',
]

def set_head(page, block):
    head_end = page.index('</head>')
    head = page[:head_end]
    if START in head:
        head = head[:head.index(START)] + head[head.index(END) + len(END):]
    for pattern in OLD_TAGS:
        head = re.sub(pattern, '', head, flags=re.S)
    anchor = '<meta content="width=device-width, initial-scale=1" name="viewport"/>'
    assert anchor in head
    head = head.replace(anchor, anchor + '\n' + block + '\n', 1)
    return head + page[head_end:]

# ---- journal posts -------------------------------------------------------------------------
js = read('js/journal.js')
marker = 'window.GOLDEN_JOURNAL_POSTS='
posts, _ = json.JSONDecoder().raw_decode(js, js.index(marker) + len(marker))

# ---- home page -----------------------------------------------------------------------------
page = read('index.html')
# Article links point at the real article pages so crawlers can follow them.
page = re.sub(r'href="#blog/([a-z0-9-]+)"', r'href="blog/\1/"', page)
home_schema = [
    ORG,
    {'@type': 'WebSite', '@id': SITE + '#website', 'url': SITE, 'name': NAME, 'inLanguage': 'en-IN',
     'publisher': {'@id': SITE + '#organization'}},
    {'@type': 'Blog', '@id': SITE + '#journal', 'name': 'The Golden Journal', 'url': SITE + '#blog',
     'publisher': {'@id': SITE + '#organization'},
     'blogPost': [{'@type': 'BlogPosting', 'headline': p['title'], 'url': SITE + 'blog/' + p['slug'] + '/'} for p in posts]},
]
page = set_head(page, seo_block(HOME_TITLE, HOME_DESC, SITE, OG_IMAGE, 'website', home_schema))
write('index.html', page)

# ---- one static page per article -------------------------------------------------------------
def section_end(text, start):
    """Index just past the </section> that closes the <section> opening at `start`."""
    depth = 0
    for m in re.finditer(r'<section\b|</section>', text[start:]):
        depth += 1 if m.group(0) != '</section>' else -1
        if depth == 0:
            return start + m.end()
    raise ValueError('unbalanced section')

panels = {}
for m in re.finditer(r'<section class="j-reader-panel" data-reader="([^"]+)" hidden="">', page):
    panels[m.group(1)] = (m.start(), section_end(page, m.start()))
assert set(panels) == {p['slug'] for p in posts}, 'journal data and article panels disagree'

shutil.rmtree(os.path.join(ROOT, 'blog'), ignore_errors=True)
spans = sorted(panels.values())
for p in posts:
    slug = p['slug']
    url = SITE + 'blog/' + slug + '/'
    keep = panels[slug]
    out, pos = [], 0
    for a, b in spans:                       # drop the other 31 articles from this page
        out.append(page[pos:a])
        if (a, b) == keep:
            panel = page[a:b].replace(' hidden=""', '', 1)
            panel = re.sub(r'(data-reader-cover="([^"]+)"[^>]*?)src="data:image/gif;base64,[^"]+"', r'\1src="\2"', panel)
            out.append(panel)
        pos = b
    out.append(page[pos:])
    doc = ''.join(out)
    # Show the article and hide the other views in the markup itself, for readers without scripts.
    for old, new in [
        ('<div id="company-view">', '<div hidden="" id="company-view">'),
        ('<section class="j-reader" hidden="" id="journal-reader">', '<section class="j-reader" id="journal-reader">'),
        ('<section class="contact wrap" id="contact">', '<section class="contact wrap" hidden="" id="contact">'),
    ]:
        assert old in doc, old
        doc = doc.replace(old, new, 1)
    schema = [
        ORG,
        {'@type': 'BlogPosting', '@id': url + '#article', 'headline': p['title'], 'description': p['description'],
         'image': SITE + p['image'], 'articleSection': p['category'], 'inLanguage': 'en-IN',
         'mainEntityOfPage': url, 'url': url,
         'author': {'@id': SITE + '#organization'}, 'publisher': {'@id': SITE + '#organization'}},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': NAME, 'item': SITE},
            {'@type': 'ListItem', 'position': 2, 'name': 'The Golden Journal', 'item': SITE + '#blog'},
            {'@type': 'ListItem', 'position': 3, 'name': p['title'], 'item': url}]},
    ]
    doc = set_head(doc, seo_block(p['seo_title'] + ' | ' + NAME, p['description'], url, p['image'], 'article', schema, base='../../'))
    boot = '<script>if(!location.hash)history.replaceState(null,"",location.pathname+location.search+"#blog/%s");</script>\n' % slug
    first = '<script src="js/portfolio-data.js"></script>'
    assert first in doc
    doc = doc.replace(first, boot + first, 1)
    write('blog/%s/index.html' % slug, doc)

# ---- sitemap, robots, 404 ----------------------------------------------------------------------
today = date.today().isoformat()
urls = [SITE] + [SITE + 'blog/' + p['slug'] + '/' for p in posts]
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
      + ''.join('  <url><loc>%s</loc><lastmod>%s</lastmod></url>\n' % (esc(u), today) for u in urls) + '</urlset>\n')
write('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: %ssitemap.xml\n' % SITE)
write('404.html', '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta content="width=device-width, initial-scale=1" name="viewport"/>
<title>Page not found | Golden Developers</title><meta content="noindex" name="robots"/>
<link href="%(s)sassets/favicon.png" rel="icon" type="image/png"/>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#173c31;color:#fcfbf7;font:16px "Helvetica Neue",Helvetica,Arial,sans-serif;text-align:center;padding:24px}
small{letter-spacing:2px;color:#e4cf9a;font-size:11px}h1{font-weight:500;font-size:clamp(32px,6vw,56px);letter-spacing:-.03em;margin:18px 0 12px}
p{color:#c9d5c6;margin:0 0 30px}a{display:inline-block;background:#bc9a58;color:#192d23;font-weight:600;font-size:13px;padding:15px 24px;text-decoration:none;margin:5px}
a.o{background:none;color:#fcfbf7;border:1px solid #ffffff55}</style></head>
<body><main><small>GOLDEN DEVELOPERS · VIJAYAWADA</small><h1>This page isn’t here.</h1>
<p>The address may have changed. Start again from the home page or the journal.</p>
<a href="%(s)s">Back to Golden Developers ↗</a><a class="o" href="%(s)s#blog">The Golden Journal</a></main></body></html>
''' % {'s': SITE})
print('SEO written for', SITE, '-', len(posts), 'article pages')
