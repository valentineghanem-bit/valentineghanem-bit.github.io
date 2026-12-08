---
layout: v3
permalink: /videos/uel-graduation-2026/
title: "University of East London Graduation Video, 2026"
browser_title: "UEL Graduation Video 2026 | Valentine Golden Ghanem"
description: "Valentine Golden Ghanem outside the University of East London Students' Union on graduation day, MSc Data Science with Distinction, 2026."
jsonld: video
video_sitemap: standalone
extra_css: ["video-watch.css"]
video_title: "University of East London Graduation, 2026"
video_description: "Valentine Golden Ghanem in graduation gown outside the University of East London Students' Union after graduating MSc Data Science with Distinction."
video_content: "/assets/video/uel-graduation-2026.mp4"
video_thumbnail: "/assets/img/videos/uel-graduation-2026-poster.jpg"
video_thumbnail_caption: "Valentine Golden Ghanem in graduation gown outside the University of East London Students' Union, 2026."
video_date: "2026-09-13"
video_width: 576
video_height: 576
video_duration: "PT17S"
video_youtube_id: "YJwyqqXqKvg"
video_duration_seconds: 17
---
{% include nav-v3.html %}
<main class="video-watch" id="main-content">
  <article class="video-watch__shell">
    <p class="video-watch__breadcrumb"><a href="{{ '/videos/' | relative_url }}">Videos</a> / {{ page.video_title }}</p>
    <header class="video-watch__header">
      <p class="video-watch__eyebrow">University of East London, London / 2026</p>
      <h1>{{ page.video_title }}</h1>
      <p>{{ page.video_description }}</p>
    </header>
    <div class="video-watch__player">
      <video controls playsinline preload="metadata" width="{{ page.video_width }}" height="{{ page.video_height }}" style="--vw: {{ page.video_width }}; --vh: {{ page.video_height }};" poster="{{ page.video_thumbnail | relative_url }}" aria-describedby="uel-video-transcript">
        <source src="{{ page.video_content | relative_url }}" type="video/mp4">
        Your browser does not support embedded video.
      </video>
    </div>
    <section class="video-watch__record" aria-labelledby="uel-record-title">
      <div>
        <h2 id="uel-record-title">Record summary</h2>
        <p id="uel-video-transcript">A short clip, without narration, of Valentine Golden Ghanem in academic dress outside the University of East London Students' Union on the day he graduated with an MSc in Data Science with Distinction.</p>
        <p><a href="{{ '/about/#academic-formation' | relative_url }}">Read his education record</a></p>
        {%- if page.video_youtube_id %}
        <p><a href="https://www.youtube.com/watch?v={{ page.video_youtube_id }}" rel="noopener" target="_blank">Watch on YouTube</a> &middot; <a href="https://www.youtube.com/@ValentineGhanem" rel="noopener" target="_blank">YouTube channel</a></p>
        {%- endif %}
      </div>
      <dl class="video-watch__facts">
        <div><dt>Occasion</dt><dd>MSc Data Science graduation</dd></div>
        <div><dt>Location</dt><dd>University of East London, London, United Kingdom</dd></div>
        <div><dt>Award</dt><dd>MSc Data Science with Distinction</dd></div>
        <div><dt>Duration</dt><dd>17 seconds</dd></div>
      </dl>
    </section>
  </article>
</main>
{% include footer-v3.html %}
