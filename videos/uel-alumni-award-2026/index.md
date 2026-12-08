---
layout: v3
permalink: /videos/uel-alumni-award-2026/
title: "UEL Alumni Achievement Awards 2026: Industry of the Future Award"
browser_title: "UEL Industry of the Future Award 2026 | Valentine Golden Ghanem"
description: "Presentation of The Industry of the Future Award to Valentine Golden Ghanem at the University of East London Alumni Achievement Awards, 15 October 2026."
jsonld: video
video_sitemap: standalone
extra_css: ["video-watch.css"]
video_title: "UEL Alumni Achievement Awards 2026: Industry of the Future Award"
video_description: "The University of East London presents The Industry of the Future Award to Valentine Golden Ghanem at its 2026 Alumni Achievement Awards."
video_content: "/assets/video/uel-alumni-award-2026.mp4"
video_thumbnail: "/assets/img/videos/uel-alumni-award-2026-poster.jpg"
video_thumbnail_caption: "Valentine Golden Ghanem, The Industry of the Future Award, UEL Alumni Achievement Awards 2026."
video_date: "2026-10-15"
video_width: 1280
video_height: 720
video_duration: "PT1M55S"
video_youtube_id: "LNBsHQEfKG8"
video_duration_seconds: 115
---
{% include nav-v3.html %}
<main class="video-watch" id="main-content">
  <article class="video-watch__shell">
    <p class="video-watch__breadcrumb"><a href="{{ '/videos/' | relative_url }}">Videos</a> / {{ page.video_title }}</p>
    <header class="video-watch__header">
      <p class="video-watch__eyebrow">Royal Docks Centre for Sustainability, London / 15 October 2026</p>
      <h1>{{ page.video_title }}</h1>
      <p>{{ page.video_description }}</p>
    </header>
    <div class="video-watch__player">
      <video controls playsinline preload="metadata" width="{{ page.video_width }}" height="{{ page.video_height }}" style="--vw: {{ page.video_width }}; --vh: {{ page.video_height }};" poster="{{ page.video_thumbnail | relative_url }}" aria-describedby="uel-alumni-award-2026-summary">
        <source src="{{ page.video_content | relative_url }}" type="video/mp4">
        Your browser does not support embedded video.
      </video>
    </div>
    <section class="video-watch__record" aria-labelledby="uel-alumni-award-2026-title">
      <div>
        <h2 id="uel-alumni-award-2026-title">Record summary</h2>
        <p id="uel-alumni-award-2026-summary">A University of East London presenter reads the award citation at the lectern while portraits of Valentine Golden Ghanem appear on screen. The recording closes with his name card for The Industry of the Future Award, UEL Alumni Achievement Awards 2026.</p>
        <p>Recording: University of East London. Published with permission.</p>
        <p><a href="{{ '/certificates/#academic-awards' | relative_url }}">See his awards record</a></p>
        {%- if page.video_youtube_id %}
        <p><a href="https://www.youtube.com/watch?v={{ page.video_youtube_id }}" rel="noopener" target="_blank">Watch on YouTube</a> &middot; <a href="https://www.youtube.com/@ValentineGhanem" rel="noopener" target="_blank">YouTube channel</a></p>
        {%- endif %}
      </div>
      <dl class="video-watch__facts">
        <div><dt>Award</dt><dd>The Industry of the Future Award</dd></div>
        <div><dt>Presented by</dt><dd>University of East London Alumni Achievement Awards</dd></div>
        <div><dt>Date</dt><dd>15 October 2026</dd></div>
        <div><dt>Duration</dt><dd>1 minute 55 seconds</dd></div>
      </dl>
    </section>
  </article>
</main>
{% include footer-v3.html %}
