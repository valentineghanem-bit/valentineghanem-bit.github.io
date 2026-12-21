---
layout: v3
permalink: /
jsonld: home
title: "Valentine Golden Ghanem"
browser_title: "Valentine Golden Ghanem | Home"
description: "Valentine Golden Ghanem is an Accra-based Ghanaian Epidemiologist and Medical Laboratory Scientist working in public-health research."
social_image: "/assets/img/knowledge-panel/portrait-navy-suit-square.jpg"
social_image_width: 1200
social_image_height: 1200
social_image_type: "image/jpeg"
social_image_alt: "Official professional portrait of Valentine Golden Ghanem"
extra_js: ["vendor/echarts.min.js", "home-district-engine.js"]
extra_css: ["authority-updates.css", "home-hero-v4.css"]
---
{%- assign home_peer_reviewed = site.data.publications | where: "record_type", "peer_reviewed" -%}
{%- assign home_preprints = site.data.publications | where: "record_type", "preprint" -%}
{%- comment -%} Real content injected for the v3 template's JS (publications,
portfolio, radar chart, district-map teaser) -- built from the
real _data/*.yml files, not the reference template's fabricated arrays. {%- endcomment -%}
<script>
  window.SITE_DATA = {
    publications: [
      {% for p in site.data.publications %}
      {
        title: {{ p.title | jsonify }},
        journal: {{ p.journal | jsonify }},
        year: {{ p.year | jsonify }},
        record_type: {{ p.record_type | jsonify }},
        status: {{ p.status | jsonify }},
        doi_url: {{ p.doi_url | jsonify }},
        citation: {{ p.citation | jsonify }},
        summary: {{ p.summary | jsonify }},
        methods: {{ p.methods | jsonify }},
        caveat: {{ p.caveat | jsonify }},
        links: [{% for l in p.links %}{ label: {{ l.label | jsonify }}, url: {{ l.url | jsonify }} },{% endfor %}]
      },
      {% endfor %}
    ],
    artifacts: [
      {% for a in site.data.home_artifacts %}
      {
        id: {{ a.id | jsonify }},
        title: {{ a.title | jsonify }},
        domain: {{ a.domain | jsonify }},
        status: {{ a.status | jsonify }},
        icon: {{ a.icon | jsonify }},
        summary: {{ a.summary | jsonify }},
        evidence: {{ a.evidence | jsonify }},
        methods: {{ a.methods | jsonify }},
        repo_url: {{ a.repo_url | jsonify }},
        demo_url: {{ a.demo_url | jsonify }},
        release_url: {{ a.release_url | jsonify }}
      },
      {% endfor %}
    ],
    radar: {
      labels: ["Lab Quality", "Public Health", "Surveillance", "Spatial GIS", "Predictive ML", "Quality Systems", "Clinical Data"],
      values: [92, 90, 88, 88, 86, 89, 84],
      components: [
        {
          label: "Lab Quality",
          score: 92,
          domain: "Clinical laboratory operations",
          engine: "HI-EI Component 01",
          interpretation: "Diagnostic accuracy, workflow discipline, quality control and audit-ready laboratory practice anchor the clinical side of the portfolio.",
          evidence: "Clinical chemistry, haematology, microbiology-aware diagnostics, GeneXpert and real-time PCR workflows.",
          output: "Reliable laboratory evidence that can move into surveillance, programme decisions and quality-improvement cycles."
        },
        {
          label: "Public Health",
          score: 90,
          domain: "Public health practice",
          engine: "HI-EI Component 02",
          interpretation: "Public-health reasoning connects disease prevention, health-systems strengthening, service access and community-level implementation.",
          evidence: "Communicable-disease epidemiology, vaccination context, WASH exposure, outreach screening and health advisory work.",
          output: "Evidence for targeted outreach, prevention priorities and equitable service planning."
        },
        {
          label: "Surveillance",
          score: 88,
          domain: "Disease surveillance and outbreak response",
          engine: "HI-EI Component 03",
          interpretation: "Surveillance requires potential warning signs to be verified and interpreted in context before action is taken.",
          evidence: "Screening records, district patterns, clinical indicators, exposure signals and response-priority logic.",
          output: "Evidence to guide sampling, field verification, neighbouring-district review and public health response."
        },
        {
          label: "Spatial GIS",
          score: 88,
          domain: "Ghana district analysis",
          engine: "HI-EI Component 04",
          interpretation: "Spatial analysis examines whether district patterns indicate clustering, service gaps or inequity.",
          evidence: "Moran's I, bivariate LISA, choropleth mapping, district centroids, GeoJSON and Ghana's 261-district geography.",
          output: "District maps and spatial summaries showing the distribution of population risk, access and service indicators."
        },
        {
          label: "Predictive ML",
          score: 86,
          domain: "Applied modelling",
          engine: "HI-EI Component 05",
          interpretation: "Machine-learning models are presented with their assumptions and interpretation, rather than as unexplained predictions.",
          evidence: "Random Forest, Ridge Regression, XGBoost, SVR, SHAP explainability and reproducible Python/R workflows.",
          output: "Forecasts and risk classifications that can be inspected, explained and compared with public health evidence."
        },
        {
          label: "Quality Systems",
          score: 89,
          domain: "Governance and reliability",
          engine: "HI-EI Component 06",
          interpretation: "Quality systems align laboratory methods, documentation, reproducibility and governance.",
          evidence: "ISO 15189 thinking, quality control, external quality assurance, biosafety awareness and data-quality checks.",
          output: "Auditable workflows that preserve trust from specimen handling through analysis, reporting and dashboard publication."
        },
        {
          label: "Clinical Data",
          score: 84,
          domain: "Clinical data science",
          engine: "HI-EI Component 07",
          interpretation: "Clinical data connect laboratory records with epidemiological interpretation and decision-support tools.",
          evidence: "Clinical datasets, HIV/AIDS incidence forecasting, model files, Streamlit dashboards and reproducible scripts.",
          output: "Interfaces and summaries through which clinicians, public health teams and researchers can examine the same evidence."
        }
      ]
    },
    districtSample: [
      { name: "Accra Metropolitan", region: "Greater Accra", lat: 5.6037, lon: -0.1870, risk: 62 },
      { name: "Kumasi Metropolitan", region: "Ashanti", lat: 6.6885, lon: -1.6244, risk: 55 },
      { name: "Tamale Metropolitan", region: "Northern", lat: 9.4008, lon: -0.8393, risk: 74 },
      { name: "Sekondi-Takoradi", region: "Western", lat: 4.8845, lon: -1.7554, risk: 48 },
      { name: "Cape Coast Metropolitan", region: "Central", lat: 5.1053, lon: -1.2466, risk: 51 },
      { name: "Tema Metropolitan", region: "Greater Accra", lat: 5.6698, lon: -0.0166, risk: 44 },
      { name: "Bolgatanga Municipal", region: "Upper East", lat: 10.7856, lon: -0.8514, risk: 80 },
      { name: "Wa Municipal", region: "Upper West", lat: 10.0601, lon: -2.5099, risk: 76 },
      { name: "Ho Municipal", region: "Volta", lat: 6.6111, lon: 0.4708, risk: 58 },
      { name: "Koforidua", region: "Eastern", lat: 6.0940, lon: -0.2591, risk: 53 }
    ]
  };
</script>

{% include nav-v3.html %}

<main id="main-content">

<section id="hero" class="home-hero home-hero--portrait min-h-screen pt-36 pb-20 flex flex-col justify-center items-center px-6 relative overflow-hidden" data-nav-marker="00" data-nav-label="Top" data-nav-colour="#7CDCC3">
  {%- assign hero_p = site.data.profile -%}
  <div class="home-hero__bleed">
    <picture>
      <source type="image/webp"
              srcset="{{ '/assets/img/hero/navy-suit-portrait-768.webp' | relative_url }} 768w, {{ '/assets/img/hero/navy-suit-portrait-1536.webp' | relative_url }} 1536w"
              sizes="(min-width: 1024px) 58vw, 100vw">
    <img src="{{ '/assets/img/knowledge-panel/press/valentine-golden-ghanem-navy-suit-portrait.jpg' | relative_url }}"
         alt="Valentine Golden Ghanem in a navy double-breasted suit"
         width="1200" height="2098" fetchpriority="high" decoding="async">
    </picture>
    <div class="home-hero__scrim" aria-hidden="true"></div>
  </div>

  <div class="home-hero__main max-w-[1800px] mx-auto w-full relative z-10 px-2 lg:px-4">
    <div class="home-hero__content reveal text-left min-w-0 w-full">
      <div class="home-hero__availability inline-flex max-w-full flex-wrap items-center gap-2.5 px-4 py-1.5 border border-slate-300 dark:border-slate-700 rounded-full text-xs font-mono font-semibold tracking-wider mb-6 bg-white/70 dark:bg-slate-900/70 shadow-sm backdrop-blur-md">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span class="text-emerald-600 dark:text-emerald-400 font-bold">OPEN TO RESEARCH COLLABORATION &amp; ADVISORY</span>
        <span class="text-slate-300 dark:text-slate-700">|</span>
        <span class="text-slate-600 dark:text-slate-300">ACCRA, GHANA</span>
      </div>

      <h1 class="home-hero__name">
        <span class="home-hero__name-given">{{ hero_p.given_name }}</span>
        <span class="home-hero__name-family">{{ hero_p.additional_name }} {{ hero_p.family_name }}</span>
      </h1>

      <p class="home-hero__role">Principal Biomedical Scientist, Epidemiologist and Public Health Researcher</p>

      <ul class="home-hero__registrations" aria-label="Professional registrations and fellowship">
        <li>{{ hero_p.licensure[1].abbreviation }} ({{ hero_p.licensure[1].jurisdiction }}) {{ hero_p.licensure[1].reg_no }}</li>
        <li>{{ hero_p.licensure[0].abbreviation }} ({{ hero_p.licensure[0].jurisdiction }}) {{ hero_p.licensure[0].reg_no }}</li>
        <li>{{ hero_p.professional_registrations[0].abbreviation }} {{ hero_p.professional_registrations[0].name }}, Reg. {{ hero_p.professional_registrations[0].reg_no }}</li>
        <li>{{ hero_p.memberships[0].abbreviation }} (UK) {{ hero_p.memberships[0].reg_no }}</li>
      </ul>

      <p class="home-hero__lede">I use laboratory and field data to <strong>strengthen outbreak surveillance and response</strong>.</p>

      <div class="home-hero__sign">
        <div class="sig-container" role="img" aria-label="Signature of Valentine Golden Ghanem">
          <canvas class="sig-canvas" width="880" height="466" aria-hidden="true"
                  data-sig-ink="{{ '/assets/img/sig-ink.png' | relative_url }}"
                  data-sig-light="{{ '/assets/img/sig-light.png' | relative_url }}"></canvas>
          <div class="sig-overlay" aria-hidden="true"></div>
        </div>
      </div>
      <script>
        /* Signature: drawn onto a canvas (no <img> to save), theme-aware,
           right-click, drag and selection disabled. Web size only. */
        (function () {
          var box = document.querySelector('.sig-container');
          if (!box) return;
          var canvas = box.querySelector('canvas');
          var ctx = canvas.getContext('2d');
          var cache = {};
          function isDark() {
            var t = document.documentElement.getAttribute('data-v2-theme');
            return t === 'dark' || t === 'dim';
          }
          function draw() {
            var url = canvas.getAttribute(isDark() ? 'data-sig-light' : 'data-sig-ink');
            var img = cache[url];
            if (!img) {
              img = cache[url] = new Image();
              img.decoding = 'async';
              img.onload = draw;
              img.src = url;
              return;
            }
            if (!img.complete) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          }
          ['contextmenu', 'dragstart', 'selectstart'].forEach(function (type) {
            box.addEventListener(type, function (event) { event.preventDefault(); });
          });
          new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-v2-theme'] });
          draw();
        })();
      </script>

      <div class="home-hero__actions">
        <a href="#fieldmap" class="home-hero__btn home-hero__btn--primary">
          <i class="fa-solid fa-chart-area" aria-hidden="true"></i> Explore District Data
        </a>
        <a href="{{ '/publications/' | relative_url }}" class="home-hero__btn home-hero__btn--outline">
          <i class="fa-solid fa-book-open" aria-hidden="true"></i> Publications
        </a>
        <a href="#contact" class="home-hero__btn home-hero__btn--outline">
          <i class="fa-solid fa-envelope" aria-hidden="true"></i> Contact
        </a>
      </div>

      <p class="home-hero__workplace">
        <span class="home-hero__workplace-dot" aria-hidden="true"></span>
        {{ site.data.organization.cocoa_clinic.name }}, {{ site.data.organization.cocoa_clinic.parent_organization.name }}
      </p>
    </div>
  </div>

  <div class="w-full max-w-6xl mx-auto mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 reveal relative z-10">
    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
      <div class="p-4 glass-card rounded-2xl text-center">
        <div class="text-3xl lg:text-4xl font-black font-heading text-cyan-500" data-target="11" data-suffix="+">11+</div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">Years in Clinical &amp; Public Health Practice</div>
      </div>
      <div class="p-4 glass-card rounded-2xl text-center">
        <div class="text-3xl lg:text-4xl font-black font-heading text-emerald-500" data-target="5000" data-suffix="+">5,000+</div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">People Screened Through Outreach</div>
      </div>
      <div class="p-4 glass-card rounded-2xl text-center">
        <div class="text-3xl lg:text-4xl font-black font-heading text-amber-500" data-target="261" data-suffix="">261</div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">District Records Used in Spatial Analyses</div>
      </div>
      <div class="p-4 glass-card rounded-2xl text-center">
        <div class="text-3xl lg:text-4xl font-black font-heading text-violet-500" data-target="{{ home_peer_reviewed.size }}" data-suffix="">{{ home_peer_reviewed.size }}</div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">Peer-Reviewed Articles</div>
      </div>
      <div class="p-4 glass-card rounded-2xl text-center">
        <div class="text-3xl lg:text-4xl font-black font-heading text-red-500" data-target="{{ home_preprints.size }}" data-suffix="">{{ home_preprints.size }}</div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">Preprints</div>
      </div>
    </div>
  </div>
  <div class="home-ids reveal relative z-10" role="group" aria-labelledby="homeIdsLabel">
    <p id="homeIdsLabel" class="home-ids__label">Verified identifiers</p>
    <ul class="home-ids__list">
      <li><a href="{{ site.data.profile.identifiers[1].url }}" target="_blank" rel="noopener"><i class="fa-brands fa-orcid" aria-hidden="true"></i> ORCID <span>{{ site.data.profile.identifiers[1].value }}</span></a></li>
      <li><a href="{{ site.data.profile.identifiers[4].url }}" target="_blank" rel="noopener"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Web of Science <span>{{ site.data.profile.identifiers[4].value }}</span></a></li>
      <li><a href="{{ site.data.profile.identifiers[2].url }}" target="_blank" rel="noopener"><i class="fa-solid fa-fingerprint" aria-hidden="true"></i> ISNI <span>{{ site.data.profile.identifiers[2].value }}</span></a></li>
      <li><a href="{{ site.data.profile.identifiers[3].url }}" target="_blank" rel="noopener"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Google Scholar</a></li>
      <li><a href="{{ site.data.profile.identifiers[5].url }}" target="_blank" rel="noopener"><i class="fa-solid fa-id-card-clip" aria-hidden="true"></i> SciProfiles</a></li>
      <li><button type="button" class="home-ids__copy" data-copy-url="{{ '/' | absolute_url }}"><i class="fa-regular fa-copy" aria-hidden="true"></i> <span>Copy profile link</span></button></li>
    </ul>
    <span class="sr-only" role="status" aria-live="polite" data-copy-status></span>
  </div>
  {% include adinkra-strip.html %}
</section>

<script>
  (function () {
    var btn = document.querySelector('[data-copy-url]');
    var status = document.querySelector('[data-copy-status]');
    if (!btn) return;
    var label = btn.querySelector('span');
    function done(ok) {
      btn.setAttribute('data-copied', ok ? 'true' : 'false');
      label.textContent = ok ? 'Link copied' : 'Copy failed';
      if (status) status.textContent = ok ? 'Profile link copied to clipboard.' : 'Could not copy the link.';
      setTimeout(function () { btn.removeAttribute('data-copied'); label.textContent = 'Copy profile link'; }, 2200);
    }
    function fallbackCopy(url) {
      var t = document.createElement('textarea');
      t.value = url; t.setAttribute('readonly', ''); t.style.position = 'absolute'; t.style.left = '-9999px';
      document.body.appendChild(t); t.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(t);
      btn.focus();
      done(ok);
    }
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-copy-url');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(function () { done(true); }, function () { fallbackCopy(url); });
        return;
      }
      fallbackCopy(url);
    });
  })();
</script>

<section id="about" class="py-32 px-6 relative" data-nav-marker="01" data-nav-label="Identity" data-nav-colour="#7CDCC3">
  <div class="max-w-[1600px] mx-auto">
    <div class="reveal text-center max-w-3xl mx-auto mb-16">
      <div class="section__ghost-wrap">
        <span class="section__ghost-num">01</span>
        <h2 class="text-xs font-black uppercase tracking-[0.4em] text-cyan-500 mb-4">01 &mdash; Professional Practice</h2>
        <h3 class="text-4xl sm:text-5xl font-black font-heading">Clinical Laboratory Science and Public Health Analysis</h3>
      </div>
      <p class="home-bio">{{ site.data.profile.homepage_bio | strip_newlines }}</p>
      <p class="text-slate-600 dark:text-slate-400 mt-4 text-base">Further detail is available on the <a href="{{ '/about/' | relative_url }}" class="text-cyan-500 hover:underline">About page</a>.</p>
    </div>
    <div class="reveal glass-card home-identity-panel rounded-[32px] p-6 sm:p-10 border">
      <div class="grid lg:grid-cols-[1fr_auto] gap-8 items-center">
        <div class="home-identity-rail rounded-[28px] p-6 sm:p-8 relative overflow-hidden">
          <div class="relative z-10">
            <p class="font-mono text-[10px] uppercase tracking-[0.34em] text-cyan-500 font-black mb-5">Laboratory evidence. Public health decisions.</p>
            <h4 class="text-2xl sm:text-3xl font-black font-heading text-slate-950 dark:text-white leading-tight">From laboratory evidence to public health decisions.</h4>
            <p class="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Valentine Golden Ghanem's work spans clinical laboratory leadership, field epidemiology, Ghana district analysis and applied data science. He applies diagnostic quality, infectious-disease surveillance, spatial analysis and machine-learning models to practical public-health decisions.</p>
            <div class="mt-7 grid gap-3">
              <div class="home-identity-chip" data-accent="cyan"><i class="fa-solid fa-vial-virus"></i><span>Clinical laboratory leadership</span></div>
              <div class="home-identity-chip" data-accent="emerald"><i class="fa-solid fa-people-group"></i><span>Public health epidemiology and surveillance</span></div>
              <div class="home-identity-chip" data-accent="violet"><i class="fa-solid fa-location-dot"></i><span>Spatial analytics, GIS, and machine learning</span></div>
            </div>
          </div>
        </div>
        <a href="{{ '/about/' | relative_url }}" class="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-xl border border-cyan-400/40 px-6 py-3 text-xs font-black uppercase tracking-wider text-cyan-500 transition hover:border-cyan-400 hover:bg-cyan-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">View professional profile <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </div>
    </div>
    <p class="mt-4 text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-mono">Career and portfolio counts. The outreach total is cumulative and is not an epidemiological study sample.</p>
    <section class="home-authority-awards reveal" aria-labelledby="homeAwardsTitle">
      <div class="home-authority-awards__heading">
        <p>Recent recognition</p>
        <h3 id="homeAwardsTitle">Awards and media</h3>
      </div>
      <div class="home-authority-awards__grid">
        {% for award in site.data.awards %}
        <a class="home-authority-award" href="{{ award.source_url }}" target="_blank" rel="noopener noreferrer">
          <span>{{ award.awarded_by }}{% if award.date_display and award.date_display != "Date not stated in the available source" %} · {{ award.date_display }}{% endif %}</span>
          <strong>{{ award.name }}</strong>
          <small>{{ award.context }}</small>
          <b>Read source <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></b>
        </a>
        {% endfor %}
        {% assign yen_coverage = site.data.press | where: "id", "vve-epidemiologist-a" | first %}
        <a class="home-authority-award home-authority-award--media" href="{{ yen_coverage.url }}" target="_blank" rel="noopener noreferrer">
          <span>{{ yen_coverage.outlet }} · {{ yen_coverage.date }}</span>
          <strong>{{ yen_coverage.headline }}</strong>
          <small>{{ yen_coverage.summary }}</small>
          <b>Read coverage <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></b>
        </a>
      </div>
      <a class="home-authority-awards__archive" href="{{ '/certificates/#academic-awards' | relative_url }}">View award records and source links <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      {%- assign award_video = site.data.awards | where_exp: "a", "a.video_url" | first %}
      {%- if award_video %}
      <a class="home-authority-awards__archive" href="{{ award_video.video_url | relative_url }}">Watch the {{ award_video.name }} presentation <i class="fa-solid fa-play" aria-hidden="true"></i></a>
      <a class="home-authority-awards__archive" href="{{ '/videos/' | relative_url }}">All video records <i class="fa-solid fa-film" aria-hidden="true"></i></a>
      {%- endif %}
    </section>
  </div>
</section>

<section id="research" class="home-expertise-section py-32 bg-slate-900 text-white relative overflow-hidden" data-nav-marker="02" data-nav-label="Expertise" data-nav-colour="#F0B68D">
  <div class="blob w-[500px] h-[500px] bg-amber-500/10 top-0 right-0 pointer-events-none"></div>
  <div class="home-expertise-section__inner max-w-[1600px] mx-auto px-6">
    <div class="home-expertise-section__header text-center mb-20 reveal">
      <div class="section__ghost-wrap">
        <span class="section__ghost-num">02</span>
        <h2 class="text-xs font-black uppercase tracking-[0.4em] text-amber-400 mb-4">02 &mdash; Expertise</h2>
        <h3 class="text-4xl sm:text-5xl font-black font-heading">Multidisciplinary Practice Matrix</h3>
      </div>
      <p class="text-slate-400 mt-3 text-sm">Relative emphasis across clinical practice, public-health work, spatial analytics and applied modelling. These values are not proficiency scores.</p>
      <details class="home-expertise-method mt-5 text-left text-xs text-slate-300">
        <summary class="cursor-pointer font-mono font-bold uppercase tracking-wider text-amber-300">How the portfolio-emphasis index is calculated</summary>
        <p class="mt-3 leading-relaxed">Each domain is coded against the documented portfolio: breadth of practice statements (40%), evidence of repeated application (35%) and documented methods or public outputs (25%). The resulting 0&ndash;100 index describes the relative distribution of evidence on this website; it does not measure professional competence.</p>
      </details>
    </div>
    <div class="home-expertise-layout grid lg:grid-cols-12 gap-12 items-start">
      <div class="home-expertise-radar-column lg:col-span-6 reveal">
        <div class="home-radar-card glass-card bg-slate-800/60 p-6 rounded-3xl border border-slate-700 relative">
          <div class="home-radar-plot">
            <canvas id="radarChart" aria-label="Radar chart showing Valentine Golden Ghanem's relative emphasis across laboratory quality, public health, surveillance, spatial GIS, predictive modelling, quality systems and clinical data"></canvas>
          </div>
          <div id="radarLegend" class="home-radar-legend" aria-label="Interactive radar component legend">
            <button type="button" class="home-radar-legend__item is-active" data-radar-index="0" style="--legend-color:#7CDCC3" aria-pressed="true"><i></i><b>01 Lab Quality</b><em>92</em></button>
            <button type="button" class="home-radar-legend__item" data-radar-index="1" style="--legend-color:#4FBF97" aria-pressed="false"><i></i><b>02 Public Health</b><em>90</em></button>
            <button type="button" class="home-radar-legend__item" data-radar-index="2" style="--legend-color:#F0B68D" aria-pressed="false"><i></i><b>03 Surveillance</b><em>88</em></button>
            <button type="button" class="home-radar-legend__item" data-radar-index="3" style="--legend-color:#8F6E3B" aria-pressed="false"><i></i><b>04 Spatial GIS</b><em>88</em></button>
            <button type="button" class="home-radar-legend__item" data-radar-index="4" style="--legend-color:#B85D2B" aria-pressed="false"><i></i><b>05 Predictive ML</b><em>86</em></button>
            <button type="button" class="home-radar-legend__item" data-radar-index="5" style="--legend-color:#0F7B64" aria-pressed="false"><i></i><b>06 Quality Systems</b><em>89</em></button>
            <button type="button" class="home-radar-legend__item" data-radar-index="6" style="--legend-color:#D9C9A3" aria-pressed="false"><i></i><b>07 Clinical Data</b><em>84</em></button>
          </div>
          <div class="home-radar-inspector" id="radarInspector" aria-live="polite">
            <div>
              <span class="home-radar-inspector__kicker" id="radarInspectorEngine">HI-EI Component 01</span>
              <h4 id="radarInspectorTitle">Lab Quality</h4>
              <p id="radarInspectorBody">Diagnostic accuracy, workflow discipline, quality control and audit-ready laboratory practice anchor the clinical side of the portfolio.</p>
            </div>
            <div class="home-radar-inspector__grid">
              <span><b id="radarInspectorScore">92</b><em>Relative emphasis</em></span>
              <span><b id="radarInspectorDomain">Clinical laboratory operations</b><em>Domain</em></span>
            </div>
            <p class="home-radar-inspector__note"><b>Evidence base:</b> <span id="radarInspectorEvidence">Clinical chemistry, haematology, microbiology-aware diagnostics, GeneXpert and real-time PCR workflows.</span></p>
            <p class="home-radar-inspector__note"><b>Output:</b> <span id="radarInspectorOutput">Reliable laboratory evidence that can move into surveillance, programme decisions and quality-improvement cycles.</span></p>
          </div>
          <p class="mt-4 text-[11px] leading-relaxed text-slate-400 font-mono">The radar shows relative emphasis across Valentine Golden Ghanem's current work. It is not a proficiency score.</p>
        </div>
      </div>
      <div class="home-expertise-cards lg:col-span-6 reveal grid sm:grid-cols-2 gap-5">
        <article class="home-expertise-card is-active p-6 glass-card bg-slate-800/40 rounded-2xl border border-slate-700 hover:border-cyan-400 transition-all" data-radar-index="0" tabindex="0" role="button" aria-label="Inspect Clinical Laboratory and Quality Leadership in the radar">
          <div class="flex items-center gap-4 mb-3">
            <div class="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg">01</div>
            <h4 class="text-xl font-bold font-heading">Clinical Laboratory &amp; Quality Leadership</h4>
          </div>
          <p class="text-sm leading-relaxed text-slate-200 sm:pl-14">Clinical laboratory practice grounded in diagnostic accuracy, workflow discipline, and quality-managed service delivery.</p>
          <div class="home-expertise-card__body sm:pl-14">
            <span><b>Practice base</b> Clinical chemistry, haematology, microbiology-aware diagnostics, GeneXpert and real-time PCR workflows.</span>
            <span><b>Quality frame</b> ISO 15189 thinking, internal quality control, external quality assurance and audit-ready documentation.</span>
            <span><b>Operational output</b> High-throughput laboratory coordination, result integrity, biosafety awareness and service-improvement decisions.</span>
          </div>
        </article>
        <article class="home-expertise-card p-6 glass-card bg-slate-800/40 rounded-2xl border border-slate-700 hover:border-emerald-400 transition-all" data-radar-index="1" tabindex="0" role="button" aria-label="Inspect Public Health Epidemiology and Surveillance in the radar">
          <div class="flex items-center gap-4 mb-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">02</div>
            <h4 class="text-xl font-bold font-heading">Public Health Epidemiology &amp; Surveillance</h4>
          </div>
          <p class="text-sm leading-relaxed text-slate-200 sm:pl-14">Public health practice focused on disease prevention, surveillance, community screening and response planning.</p>
          <div class="home-expertise-card__body sm:pl-14">
            <span><b>Core areas</b> Communicable-disease epidemiology, medical screening, outbreak surveillance and health-systems strengthening.</span>
            <span><b>Programme context</b> Vaccination coverage, WASH conditions, service access and the needs of populations at greater risk.</span>
            <span><b>Practical use</b> Surveillance summaries that inform targeted sampling, escalation and outreach.</span>
          </div>
        </article>
        <article class="home-expertise-card p-6 glass-card bg-slate-800/40 rounded-2xl border border-slate-700 hover:border-violet-400 transition-all" data-radar-index="3" tabindex="0" role="button" aria-label="Inspect Spatial Epidemiology and Ghana District Analytics in the radar">
          <div class="flex items-center gap-4 mb-3">
            <div class="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-400 flex items-center justify-center font-bold text-lg">03</div>
            <h4 class="text-xl font-bold font-heading">Spatial Epidemiology &amp; Ghana District Analytics</h4>
          </div>
          <p class="text-sm leading-relaxed text-slate-200 sm:pl-14">Spatial analysis of district-level inequities, geographic clustering and gaps in service access.</p>
          <div class="home-expertise-card__body sm:pl-14">
            <span><b>Methods</b> Moran's I, bivariate LISA, choropleth mapping, district centroids and field-activity geocoding.</span>
            <span><b>Geography</b> Ghana's 261-district administrative structure, regional comparisons and district-level public-health interpretation.</span>
            <span><b>Tools</b> ArcGIS, Folium, GeoJSON, Python mapping workflows and interactive map interfaces.</span>
          </div>
        </article>
        <article class="home-expertise-card p-6 glass-card bg-slate-800/40 rounded-2xl border border-slate-700 hover:border-amber-400 transition-all" data-radar-index="4" tabindex="0" role="button" aria-label="Inspect Data Science, Modelling and Decision Dashboards in the radar">
          <div class="flex items-center gap-4 mb-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg">04</div>
            <h4 class="text-xl font-bold font-heading">Data Science, Modelling &amp; Decision Dashboards</h4>
          </div>
          <p class="text-sm leading-relaxed text-slate-200 sm:pl-14">Applied modelling and dashboard design that produce interpretable, reproducible and inspectable health evidence.</p>
          <div class="home-expertise-card__body sm:pl-14">
            <span><b>Modelling stack</b> Python, R, Random Forest, Ridge Regression, XGBoost, SVR and SHAP explainability.</span>
            <span><b>Research applications</b> HIV/AIDS incidence forecasting, spatial risk interpretation and clinical and public health data synthesis.</span>
            <span><b>Technical outputs</b> Streamlit dashboards, model files, reproducible scripts and interactive decision-support tools.</span>
          </div>
        </article>
      </div>
    </div>
  </div>
</section>

<section id="fieldmap" class="district-intelligence-section py-32 px-6 relative" data-nav-marker="03" data-nav-label="Atlas" data-nav-colour="#D9C9A3">
  <div class="max-w-[1600px] mx-auto">
    <div class="reveal text-center max-w-4xl mx-auto mb-12">
      <div class="section__ghost-wrap">
        <span class="section__ghost-num">03</span>
        <h2 class="text-xs font-black uppercase tracking-[0.4em] text-violet-500 mb-4">03 &mdash; District Health Evidence</h2>
        <h3 class="text-4xl sm:text-5xl font-black font-heading">Ghana District Health Atlas</h3>
      </div>
      <p class="text-slate-600 dark:text-slate-400 mt-4">Move between Ghana's 16 regions and 261 districts to compare population context, social determinants, health-service coverage and selected outcomes represented in Valentine Golden Ghanem's research repositories. A map selection immediately updates the evidence card.</p>
    </div>

    <div id="ghanaDistrictExplorer"
         class="district-explorer reveal"
         data-geo-url="{{ '/assets/data/ghana-districts.geojson' | relative_url }}"
         data-region-geo-url="{{ '/assets/data/ghana-regions.geojson' | relative_url }}"
         data-facts-url="{{ '/assets/data/ghana-district-facts.json' | relative_url }}"
         aria-busy="true">
      <div class="district-map-panel">
        <div class="district-map-toolbar">
          <div class="district-geography-control">
            <span>Map view</span>
            <div role="group" aria-label="Geographic level">
              <button type="button" class="is-active" data-geography-view="regions" aria-pressed="true">Regions</button>
              <button type="button" data-geography-view="districts" aria-pressed="false">Districts</button>
            </div>
          </div>
          <div class="district-selector-control">
            <label for="districtSelector" id="geographySelectorLabel">Region selector</label>
            <select id="districtSelector">
            <option value="">Loading regional atlas...</option>
          </select>
          </div>
          <div class="district-metric-control" role="group" aria-label="Map colour indicator">
            <span>Map colour</span>
            <div>
              <button type="button" class="is-active" data-district-metric="health" aria-pressed="true">Health score</button>
              <button type="button" data-district-metric="poverty" aria-pressed="false">Poverty</button>
              <button type="button" data-district-metric="insurance" aria-pressed="false">Insurance</button>
              <button type="button" data-district-metric="illiteracy" aria-pressed="false">Illiteracy</button>
              <button type="button" data-district-metric="sanitation" aria-pressed="false">Sanitation</button>
            </div>
          </div>
        </div>

        <div class="district-map-caption">
          <div>
            <span class="district-map-kicker">Bespoke HI-EI atlas engine &middot; ECharts SVG</span>
            <strong id="districtMapMetricLabel">Regional SDG health score</strong>
          </div>
          <div class="district-map-caption__actions">
            <span id="districtMapCoverage">Aggregating 16 regional summaries...</span>
            <button type="button" id="districtMapReset" title="Reset map to Greater Accra">
              <i class="fa-solid fa-location-crosshairs" aria-hidden="true"></i>
              <span>Reset to Greater Accra</span>
            </button>
          </div>
        </div>

        <div class="district-map-frame">
          <div id="ghanaDistrictMap"
               class="district-map-echarts"
               role="img"
               aria-label="Interactive choropleth atlas of Ghana's 16 regions and 261 districts. Use the selector or click a boundary to update the evidence card."
               tabindex="0"></div>
          <div id="districtMapLoading" class="district-map-loading">
            <i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>
            <span>Preparing Ghana's regional and district boundaries. If the interactive map cannot load, <a href="{{ '/assets/data/ghana-district-facts.json' | relative_url }}">open the 261-district atlas data</a>.</span>
          </div>
        </div>

        <div id="districtMapLegend" class="district-map-legend" aria-label="Map legend"></div>
      <p class="district-map-source">The map uses 16 regional boundaries, 261 district boundaries and seven complete 261-row analytical tables selected from 53 source CSV files. The evidence card reports demographics and structural determinants, insurance and education, SDG and WASH indicators, services and outcomes, nutrition and anaemia, maternal health, immunisation and structural vulnerability. Regional values are population-weighted summaries of geographic context, not estimates of individual risk.</p>
      </div>

      <aside class="district-inspector" aria-labelledby="inspectorDistrictName">
        <header>
          <div class="district-inspector-heading">
            <span class="district-map-kicker" id="inspectorKicker"><i class="fa-solid fa-crosshairs" aria-hidden="true"></i> Regional evidence card</span>
            <span class="district-signal-badge" id="inspectorSignal">Assessing regional signal</span>
          </div>
          <h4 id="inspectorDistrictName">Loading regional atlas</h4>
          <p id="inspectorRegion">Aggregating district records by region</p>
        </header>

        <dl class="district-identity">
          <div><dt id="inspectorPopulationLabel">Population</dt><dd id="inspectorPopulation">--</dd></div>
          <div><dt id="inspectorClassLabel">Districts in region</dt><dd id="inspectorClass">--</dd></div>
          <div><dt id="inspectorCoordinatesLabel">Atlas level</dt><dd id="inspectorCoordinates">Region overview</dd></div>
        </dl>

        <div class="district-inspector-tabs" role="tablist" aria-label="Geographic evidence view">
          <button type="button" class="is-active" role="tab" aria-selected="true" data-district-view="social">Determinants</button>
          <button type="button" role="tab" aria-selected="false" data-district-view="services">Services</button>
          <button type="button" role="tab" aria-selected="false" data-district-view="outcomes">Outcomes</button>
        </div>

        <div id="districtInspectorPanel" class="district-inspector-panel" role="tabpanel" aria-live="polite"></div>

        <div class="district-inspector-note">
          <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
          <p id="inspectorNote">Regional summaries are population-weighted from district records and should not be interpreted as individual risk or causal effects.</p>
        </div>

        <div class="district-inspector-actions">
          <a href="{{ '/map/' | relative_url }}">Open the full Field Map <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
          <button type="button" id="districtCopySummary"><i class="fa-regular fa-copy" aria-hidden="true"></i> Copy regional summary</button>
        </div>
      </aside>
    </div>
  </div>
</section>

<section id="publications" class="home-academic-section py-32 px-6 border-t" data-nav-marker="04" data-nav-label="Research" data-nav-colour="#E8957A">
  <div class="max-w-[1600px] mx-auto">
    <header class="home-section-heading reveal">
      <div class="section__ghost-wrap">
        <span class="section__ghost-num">04</span>
        <h2>04 &mdash; Academic Repository</h2>
        <h3>Publications &amp; Preprints</h3>
      </div>
      <p>The academic record comprises three peer-reviewed articles, two preprints and one citable data and software deposit. Publication status, source and limitations are stated for every record.</p>
    </header>

    <dl class="academic-counts reveal" aria-label="Academic record summary">
      <div><dt>Peer-reviewed</dt><dd>3</dd><span>journal articles</span></div>
      <div><dt>Preprints</dt><dd>2</dd><span>under review or awaiting review</span></div>
      <div><dt>Data + software</dt><dd>1</dd><span>citable repository record</span></div>
    </dl>

    <div class="academic-repository reveal" data-academic-repository>
      <nav class="academic-record-list" role="tablist" aria-label="Select a scholarly record">
        <div class="academic-pane-label">Research record</div>
        {% for pub in site.data.publications %}
        <button type="button"
                role="tab"
                aria-selected="{% if forloop.first %}true{% else %}false{% endif %}"
                tabindex="{% if forloop.first %}0{% else %}-1{% endif %}"
                data-academic-index="{{ forloop.index0 }}"
                class="{% if forloop.first %}is-active{% endif %}">
          <span>{{ forloop.index | prepend: "0" | slice: -2, 2 }}</span>
          <b>{{ pub.status }}</b>
          <strong>{{ pub.title }}</strong>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
        {% endfor %}
      </nav>

      <article class="academic-record-detail" role="tabpanel" aria-live="polite">
        <div class="academic-record-meta">
          <span id="academicStatus" class="academic-status academic-status--peer_reviewed">Peer-reviewed</span>
          <span id="academicSource">Cureus &middot; 2026</span>
        </div>
        <h4 id="academicTitle">{{ site.data.publications[0].title }}</h4>
        <p id="academicSummary">{{ site.data.publications[0].summary }}</p>
        <div id="academicMethods" class="academic-methods" aria-label="Methods">
          {% for method in site.data.publications[0].methods %}<span>{{ method }}</span>{% endfor %}
        </div>
        <div class="academic-caveat">
          <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
          <p id="academicCaveat">{{ site.data.publications[0].caveat }}</p>
        </div>
        <div id="academicLinks" class="academic-actions">
          <a href="{{ site.data.publications[0].doi_url }}" target="_blank" rel="noopener"><i class="fa-solid fa-book-open" aria-hidden="true"></i> Open DOI</a>
          <button type="button" id="academicCopyCitation"><i class="fa-regular fa-copy" aria-hidden="true"></i> Copy citation</button>
        </div>
      </article>

      <aside class="academic-provenance">
        <div class="academic-pane-label">Record interpretation</div>
        <div class="academic-provenance-mark" aria-hidden="true"><i class="fa-solid fa-fingerprint"></i></div>
        <h4>How the records are classified</h4>
        <p>Peer-reviewed articles, preprints and software deposits have different scholarly status. The repository identifies each record correctly and shows its related methods, code and analytical outputs.</p>
        <a href="{{ '/publications/' | relative_url }}">Open the complete academic record <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </aside>
    </div>
  </div>
</section>

<section id="portfolio" class="home-portfolio-section py-32 px-6" data-nav-marker="05" data-nav-label="Portfolio" data-nav-colour="#4FBF97">
  <div class="max-w-[1600px] mx-auto">
    <header class="home-section-heading home-section-heading--split reveal">
      <div>
        <div class="section__ghost-wrap">
          <span class="section__ghost-num">05</span>
          <h2>05 &mdash; Portfolio</h2>
          <h3>Selected Projects &amp; Models</h3>
        </div>
        <p>Review the code, methods, district models, source checks and dashboards associated with the research.</p>
      </div>
      <div class="artifact-filters" role="group" aria-label="Filter featured artifacts">
        <button type="button" class="is-active" data-artifact-filter="all">All systems</button>
        <button type="button" data-artifact-filter="Spatial epidemiology">Spatial</button>
        <button type="button" data-artifact-filter="Health equity">Equity</button>
        <button type="button" data-artifact-filter="Forecasting">Forecasting</button>
      </div>
    </header>

    <div class="artifact-workbench reveal" data-artifact-workbench>
      <div class="artifact-catalogue" id="artifactCatalogue" aria-live="polite"></div>
      <aside class="artifact-inspector" aria-live="polite">
        <div class="artifact-inspector__topline">
          <span id="artifactDomain">Maternal health</span>
          <span id="artifactStatus">Preprint and reproducible analysis</span>
        </div>
        <div class="artifact-inspector__icon"><i id="artifactIcon" class="fa-solid fa-person-pregnant" aria-hidden="true"></i></div>
        <h4 id="artifactTitle">Antenatal Care and Fertility Inequities</h4>
        <p id="artifactSummary">{{ site.data.home_artifacts[0].summary }}</p>
        <div class="artifact-evidence">
          <span>What the repository demonstrates</span>
          <p id="artifactEvidence">{{ site.data.home_artifacts[0].evidence }}</p>
        </div>
        <div id="artifactMethods" class="artifact-methods">
          {% for method in site.data.home_artifacts[0].methods %}<span>{{ method }}</span>{% endfor %}
        </div>
        <div id="artifactActions" class="artifact-actions"></div>
      </aside>
    </div>
    <a class="home-section-link reveal" href="{{ '/portfolio/' | relative_url }}">Browse the complete portfolio <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
  </div>
</section>

{% assign operation_lead = site.data.gallery_portraits[2] %}
{% assign operation_lis = site.data.gallery_portraits[4] %}
{% assign operation_biosafety = site.data.gallery_portraits[9] %}
{% assign operation_data = site.data.gallery_portraits[12] %}
<section id="gallery" class="home-operations-section py-32 px-6 border-t" data-nav-marker="06" data-nav-label="Fieldwork" data-nav-colour="#7CDCC3">
  <div class="max-w-[1600px] mx-auto">
    <header class="home-section-heading home-section-heading--split reveal">
      <div>
        <div class="section__ghost-wrap">
          <span class="section__ghost-num">06</span>
          <h2>06 &mdash; Field &amp; Diagnostic Operations</h2>
          <h3>Field and Laboratory Practice</h3>
        </div>
        <p>These photographs document medical screening, laboratory practice and data review. The complete photographic record is available in the Gallery.</p>
      </div>
      <a href="{{ '/gallery/' | relative_url }}">Open all {{ site.data.gallery_portraits.size | plus: site.data.gallery_photos.size }} photographs <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </header>

    <div class="operations-stage reveal">
      <button type="button"
              class="operations-lead"
              data-operation-lightbox
              data-lightbox-img="{{ operation_lead.url | relative_url }}"
              data-lightbox-title="Field coordination"
              data-lightbox-desc="{{ operation_lead.caption | escape }}"
              aria-label="Open field coordination photograph of Valentine Golden Ghanem">
        <img src="{{ operation_lead.url | relative_url }}" alt="{{ operation_lead.caption }} Valentine Golden Ghanem." loading="lazy">
        <span class="operations-image-label"><b>01</b> Field coordination</span>
      </button>
      <aside class="operations-brief">
        <span class="academic-pane-label">Professional practice</span>
        <h4>Laboratory quality and public health action.</h4>
        <p>Valentine Golden Ghanem applies laboratory evidence through quality review, team communication, surveillance interpretation and targeted public health action.</p>
        <dl>
          <div><dt>Diagnostic practice</dt><dd>Quality-controlled workflows, biosafety and traceable laboratory records.</dd></div>
          <div><dt>Field coordination</dt><dd>Screening, outreach and clear communication across clinical and community teams.</dd></div>
          <div><dt>Data interpretation</dt><dd>Clinical and spatial findings presented for review and use in public health decisions.</dd></div>
        </dl>
      </aside>
    </div>

    <div class="operations-strip reveal">
      <button type="button" data-operation-lightbox data-lightbox-img="{{ operation_biosafety.url | relative_url }}" data-lightbox-title="Diagnostic practice" data-lightbox-desc="{{ operation_biosafety.caption | escape }}" aria-label="Open diagnostic practice photograph of Valentine Golden Ghanem">
        <span class="operations-image-wrap"><img src="{{ operation_biosafety.url | relative_url }}" alt="{{ operation_biosafety.caption }} Valentine Golden Ghanem." loading="lazy"></span>
        <span><b>02</b><strong>Diagnostic practice</strong><small>{{ operation_biosafety.caption }}</small></span>
      </button>
      <button type="button" data-operation-lightbox data-lightbox-img="{{ operation_lis.url | relative_url }}" data-lightbox-title="Laboratory information workflow" data-lightbox-desc="{{ operation_lis.caption | escape }}" aria-label="Open laboratory information workflow photograph of Valentine Golden Ghanem">
        <span class="operations-image-wrap"><img src="{{ operation_lis.url | relative_url }}" alt="{{ operation_lis.caption }} Valentine Golden Ghanem." loading="lazy"></span>
        <span><b>03</b><strong>Laboratory information workflow</strong><small>{{ operation_lis.caption }}</small></span>
      </button>
      <button type="button" data-operation-lightbox data-lightbox-img="{{ operation_data.url | relative_url }}" data-lightbox-title="Epidemiological data review" data-lightbox-desc="{{ operation_data.caption | escape }}" aria-label="Open epidemiological data review photograph of Valentine Golden Ghanem">
        <span class="operations-image-wrap"><img src="{{ operation_data.url | relative_url }}" alt="{{ operation_data.caption }} Valentine Golden Ghanem." loading="lazy"></span>
        <span><b>04</b><strong>Epidemiological data review</strong><small>{{ operation_data.caption }}</small></span>
      </button>
    </div>
    <p class="operations-photo-pages">Photo pages:
      {%- assign operation_set = "" | split: "," | push: operation_lead | push: operation_biosafety | push: operation_lis | push: operation_data %}
      {%- for op in operation_set %}
      <a href="{{ '/gallery/photos/' | append: op.slug | append: '/' | relative_url }}">{{ op.caption | append: "|" | replace: ".|", "" | remove: "|" }}</a>{% unless forloop.last %} &middot;{% endunless %}
      {%- endfor %}
    </p>
  </div>
</section>

</main>

{% include footer-v3.html %}
