---
layout: v3
permalink: /videos/uel-graduation-ceremony-2026/
title: "University of East London Graduation Ceremony, 2026"
browser_title: "UEL Graduation Ceremony 2026 | Valentine Golden Ghanem"
description: "Valentine Golden Ghanem crosses the stage at the University of East London graduation ceremony, MSc Data Science with Distinction, September 2026."
jsonld: video
video_sitemap: standalone
extra_css: ["video-watch.css"]
video_title: "University of East London Graduation Ceremony, 2026"
video_description: "Valentine Golden Ghanem crosses the stage to be congratulated at the University of East London graduation ceremony for the MSc Data Science, September 2026."
video_content: "/assets/video/uel-graduation-ceremony-2026.mp4"
video_thumbnail: "/assets/img/videos/uel-graduation-ceremony-2026-poster.jpg"
video_thumbnail_caption: "Valentine Golden Ghanem on stage at the University of East London graduation ceremony, 2026."
video_date: "2026-09-25"
video_width: 1280
video_height: 720
video_duration: "PT34S"
video_youtube_id: "oI5vK-7WB6w"
video_duration_seconds: 34
---
{% include nav-v3.html %}
<main class="video-watch" id="main-content">
  <article class="video-watch__shell">
    <p class="video-watch__breadcrumb"><a href="{{ '/videos/' | relative_url }}">Videos</a> / {{ page.video_title }}</p>
    <header class="video-watch__header">
      <p class="video-watch__eyebrow">University of East London / September 2026</p>
      <h1>{{ page.video_title }}</h1>
      <p>{{ page.video_description }}</p>
    </header>
    <div class="video-watch__player">
      <video controls playsinline preload="metadata" width="{{ page.video_width }}" height="{{ page.video_height }}" style="--vw: {{ page.video_width }}; --vh: {{ page.video_height }};" poster="{{ page.video_thumbnail | relative_url }}" aria-describedby="uel-graduation-ceremony-2026-summary">
        <source src="{{ page.video_content | relative_url }}" type="video/mp4">
        Your browser does not support embedded video.
      </video>
    </div>
    <section class="video-watch__record" aria-labelledby="uel-graduation-ceremony-2026-title">
      <div>
        <h2 id="uel-graduation-ceremony-2026-title">Record summary</h2>
        <p id="uel-graduation-ceremony-2026-summary">Official ceremony footage shows Valentine Golden Ghanem, captioned MSc Data Science, crossing the stage in academic dress and shaking hands with the presiding officer at the University of East London graduation.</p>
        <p>Recording: ClipofMe for the University of East London. Published with permission.</p>
        <p><a href="{{ '/about/#academic-formation' | relative_url }}">Read his education record</a></p>
        {%- if page.video_youtube_id %}
        <p><a href="https://www.youtube.com/watch?v={{ page.video_youtube_id }}" rel="noopener" target="_blank">Watch on YouTube</a> &middot; <a href="https://www.youtube.com/@ValentineGhanem" rel="noopener" target="_blank">YouTube channel</a></p>
        {%- endif %}
      </div>
      <dl class="video-watch__facts">
        <div><dt>Occasion</dt><dd>MSc Data Science graduation ceremony</dd></div>
        <div><dt>Institution</dt><dd>University of East London</dd></div>
        <div><dt>Date</dt><dd>September 2026</dd></div>
        <div><dt>Duration</dt><dd>34 seconds</dd></div>
      </dl>
    </section>
  </article>
</main>
{% include footer-v3.html %}
