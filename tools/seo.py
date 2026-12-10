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
HOME_DESC = ('Open plots and residential layouts in Vijayawada from Golden Developers, a Vijayawada real estate '
             'company. See Vijaya Ganapathi Nagar at Velagaleru: plot sizes, layout, location, brochures and '
             'buyer guides. Enquire on WhatsApp.')
PROJECT = 'Vijaya Ganapathi Nagar'
PROJECT_PATH = 'vijaya-ganapathi-nagar/'
PROJECT_TITLE = 'Vijaya Ganapathi Nagar | Open Plots in Velagaleru, Vijayawada | Golden Developers'
PROJECT_DESC = ('Vijaya Ganapathi Nagar: residential open plots at Velagaleru, Vijayawada, by Golden Developers. '
                'Standard plots of 50 x 33 ft (183.33 sq yd) and 50 x 40 ft (222.22 sq yd), layout plan, location '
                'map, project film and brochures.')
JOURNAL_TITLE = 'The Golden Journal | Vijayawada & Amaravati Plot Buying Guides | Golden Developers'
JOURNAL_DESC = ('Buyer guides on open plots in Vijayawada and Amaravati: where to buy, plot prices, CRDA, RERA and '
                'title checks, area comparisons and the future of the region. From Golden Developers.')

# Questions buyers search for. Every answer restates information already published on this site.
FAQ = [
    ('Where can I buy open plots in Vijayawada?',
     'Golden Developers is a Vijayawada-based real estate company focused on layouts and plotted developments. '
     'Its ongoing project, Vijaya Ganapathi Nagar, is a residential open-plots layout at Velagaleru, Vijayawada.'),
    ('What plot sizes are available at Vijaya Ganapathi Nagar?',
     'The project brochure shows two standard plot types: 50 ft x 33 ft (1,650 sq ft, about 183.33 sq yd) and '
     '50 ft x 40 ft (2,000 sq ft, about 222.22 sq yd). It shows 72 numbered plots and 30-foot internal roads; '
     'other plots vary. The plan is tentative and subject to change.'),
    ('Where is Vijaya Ganapathi Nagar located?',
     'At Velagaleru, Vijayawada (survey reference R.S. No. 260(P)). The project material highlights the Inner Ring '
     'Road, the West Bypass, the Vijayawada-Nagpur corridor, Nimra Medical College and Hospital, Kondapalli '
     'Industrial Estate, the Amaravati Capital Region and Vijayawada International Airport as regional connections.'),
    ('What is the price of open plots at Vijaya Ganapathi Nagar?',
     'Prices and current availability are confirmed directly by the Golden Developers team. Call or WhatsApp '
     '89889 49494 for the current price, plot availability and documents.'),
    ('How do I book a site visit?',
     'Send an enquiry on WhatsApp or call 89889 49494 to arrange a visit. The Golden Developers office is at '
     '# 20-4-16, GF-1H, Anand Heights, Prabhas College Circle, Lotus Main Road, Vijayawada - 520 003.'),
    ('How do I choose a real estate company for open plots in Vijayawada?',
     'Compare any developer, Golden Developers included, on the same evidence: land title, layout approval, '
     'registration details, the written quotation and what you see on a site visit. The Golden Journal has a '
     'checklist for comparing open-plot companies in Vijayawada and guides to prices, documents and areas.'),
]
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
    'address': {'@type': 'PostalAddress', 'streetAddress': '# 20-4-16, GF-1H, Anand Heights, Prabhas College Circle, Lotus Main Road',
                'addressLocality': 'Vijayawada', 'addressRegion': 'Andhra Pradesh', 'postalCode': '520003', 'addressCountry': 'IN'},
    'knowsAbout': ['Open plots in Vijayawada', 'Residential plots', 'Plotted layouts', 'Real estate in Vijayawada and Amaravati'],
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
# The project and the journal also have real pages. The header navigation keeps its in-page links.
h0, h1 = page.index('<header class="header">'), page.index('</header>')
def real_links(part):
    part = part.replace('href="#project-vgn"', 'href="%s"' % PROJECT_PATH)
    return part.replace('href="#blog"', 'href="blog/"')
page = real_links(page[:h0]) + page[h0:h1] + real_links(page[h1:])

# Visible FAQ on the home page (replaced on every run).
FS, FE = '<!-- faq:start -->', '<!-- faq:end -->'
if FS in page:
    page = page[:page.index(FS)] + page[page.index(FE) + len(FE):]
faq_html = FS + '<section class="gd-faq" id="faq"><div class="wrap"><div class="section-head"><div><div class="eyebrow">OPEN PLOTS IN VIJAYAWADA</div><h2>Questions buyers ask first.</h2></div><a class="text-link" href="blog/">Read the buyer guides <span aria-hidden="true">↗</span></a></div><div class="gd-faq-list">' + ''.join(
    '<details%s><summary>%s</summary><p>%s</p></details>' % (' open=""' if i == 0 else '', esc(q), esc(a)) for i, (q, a) in enumerate(FAQ)
) + '</div></div></section>' + FE
spot = '<section class="visit-band">'
assert page.count(spot) == 1
page = page.replace(spot, faq_html + spot)
home_schema = [
    ORG,
    {'@type': 'WebSite', '@id': SITE + '#website', 'url': SITE, 'name': NAME, 'inLanguage': 'en-IN',
     'publisher': {'@id': SITE + '#organization'}},
    {'@type': 'Blog', '@id': SITE + '#journal', 'name': 'The Golden Journal', 'url': SITE + 'blog/',
     'publisher': {'@id': SITE + '#organization'},
     'blogPost': [{'@type': 'BlogPosting', 'headline': p['title'], 'url': SITE + 'blog/' + p['slug'] + '/'} for p in posts]},
    {'@type': 'FAQPage', '@id': SITE + '#faq', 'mainEntity': [
        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ]},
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
            {'@type': 'ListItem', 'position': 2, 'name': 'The Golden Journal', 'item': SITE + 'blog/'},
            {'@type': 'ListItem', 'position': 3, 'name': p['title'], 'item': url}]},
    ]
    doc = set_head(doc, seo_block(p['seo_title'] + ' | ' + NAME, p['description'], url, p['image'], 'article', schema, base='../../'))
    boot = '<script>if(!location.hash)history.replaceState(null,"",location.pathname+location.search+"#blog/%s");</script>\n' % slug
    first = '<script src="js/portfolio-data.js"></script>'
    assert first in doc
    doc = doc.replace(first, boot + first, 1)
    write('blog/%s/index.html' % slug, doc)

# ---- project and journal landing pages ---------------------------------------------------------
def landing(path, depth, title, desc, image, schema, swaps, hash_):
    out, pos = [], 0
    for a, b in spans:                       # these pages carry no article bodies
        out.append(page[pos:a]); pos = b
    doc = ''.join(out) + page[pos:]
    for old, new in swaps:
        assert old in doc, old
        doc = doc.replace(old, new, 1)
    doc = set_head(doc, seo_block(title, desc, SITE + path, image, 'website', schema, base='../' * depth))
    boot = '<script>if(!location.hash)history.replaceState(null,"",location.pathname+location.search+"%s");</script>\n' % hash_
    first = '<script src="js/portfolio-data.js"></script>'
    write(path + 'index.html', doc.replace(first, boot + first, 1))

def crumbs(name, path):
    return {'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': NAME, 'item': SITE},
        {'@type': 'ListItem', 'position': 2, 'name': name, 'item': SITE + path}]}

landing(PROJECT_PATH, 1, PROJECT_TITLE, PROJECT_DESC, 'assets/entry-visual.webp', [
    ORG,
    {'@type': 'WebPage', '@id': SITE + PROJECT_PATH, 'url': SITE + PROJECT_PATH, 'name': PROJECT_TITLE,
     'description': PROJECT_DESC, 'inLanguage': 'en-IN', 'about': {'@id': SITE + PROJECT_PATH + '#project'}},
    {'@type': 'Place', '@id': SITE + PROJECT_PATH + '#project', 'name': PROJECT + ', Velagaleru',
     'description': 'Residential open-plots layout at Velagaleru, Vijayawada, by Golden Developers.',
     'image': SITE + 'assets/entry-visual.webp',
     'address': {'@type': 'PostalAddress', 'addressLocality': 'Velagaleru, Vijayawada', 'addressRegion': 'Andhra Pradesh', 'addressCountry': 'IN'}},
    crumbs(PROJECT, PROJECT_PATH),
], [('<div id="company-view">', '<div hidden="" id="company-view">'),
    ('<div hidden="" id="project-view">', '<div id="project-view">')], '#project-vgn')

landing('blog/', 1, JOURNAL_TITLE, JOURNAL_DESC, OG_IMAGE, [
    ORG,
    {'@type': 'Blog', '@id': SITE + 'blog/', 'url': SITE + 'blog/', 'name': 'The Golden Journal', 'description': JOURNAL_DESC,
     'inLanguage': 'en-IN', 'publisher': {'@id': SITE + '#organization'},
     'blogPost': [{'@type': 'BlogPosting', 'headline': p['title'], 'url': SITE + 'blog/' + p['slug'] + '/'} for p in posts]},
    crumbs('The Golden Journal', 'blog/'),
], [('<div id="company-view">', '<div hidden="" id="company-view">'),
    ('<section class="journal-page" hidden="" id="journal-view">', '<section class="journal-page" id="journal-view">'),
    ('<section class="contact wrap" id="contact">', '<section class="contact wrap" hidden="" id="contact">')], '#blog')

# ---- llms.txt: a plain summary for AI assistants -----------------------------------------------
write('llms.txt', '# Golden Developers\n\n'
      '> Golden Developers is a Vijayawada-based real estate company focused on layouts and plotted developments '
      '(residential open plots) in and around Vijayawada, Andhra Pradesh, India.\n\n'
      '## Key facts\n\n'
      '- Ongoing project: Vijaya Ganapathi Nagar, a residential open-plots layout at Velagaleru, Vijayawada (R.S. No. 260(P)).\n'
      '- Standard plot sizes in the project brochure: 50 ft x 33 ft (1,650 sq ft, about 183.33 sq yd) and 50 ft x 40 ft (2,000 sq ft, about 222.22 sq yd).\n'
      '- The brochure shows 72 numbered plots and 30-foot internal roads. The plan is tentative, not to scale and subject to change.\n'
      '- Prices and availability are confirmed directly by the company. No approval status or investment return is asserted on the website.\n'
      '- Enquiries: phone and WhatsApp +91 89889 49494.\n'
      '- Office: # 20-4-16, GF-1H, Anand Heights, Prabhas College Circle, Lotus Main Road, Vijayawada - 520 003, Andhra Pradesh, India.\n\n'
      '## Pages\n\n'
      '- [Home](%s): company overview, projects, gallery and enquiry form\n'
      '- [Vijaya Ganapathi Nagar](%s): layout, plot sizes, location, film and brochures\n'
      '- [The Golden Journal](%s): buyer guides on plots in Vijayawada and Amaravati\n\n'
      '## Questions and answers\n\n%s\n'
      '## Buyer guides\n\n%s' % (
          SITE, SITE + PROJECT_PATH, SITE + 'blog/',
          ''.join('- %s %s\n' % (q, a) for q, a in FAQ),
          ''.join('- [%s](%sblog/%s/): %s\n' % (p['title'], SITE, p['slug'], p['description']) for p in posts)))

# ---- sitemap, robots, 404 ----------------------------------------------------------------------
today = date.today().isoformat()
urls = [SITE, SITE + PROJECT_PATH, SITE + 'blog/'] + [SITE + 'blog/' + p['slug'] + '/' for p in posts]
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
