---
layout: v3
permalink: /videos/
title: "Videos"
browser_title: "Videos | Valentine Golden Ghanem"
description: "Video records of Valentine Golden Ghanem: the 2026 UEL Industry of the Future Award, his UEL graduation, and Cocoa Clinic community health screenings in Ghana."
jsonld: videos
extra_css: ["video-watch.css"]
---
{%- assign videos = site.pages | where: "jsonld", "video" | sort: "video_date" | reverse -%}
{% include nav-v3.html %}
<main class="video-watch" id="main-content">
  <div class="video-watch__shell">
    <div class="video-watch__hero">
    <figure class="video-watch__portrait">
      <img src="{{ '/assets/img/hero/videos-tuxedo-portrait-1023.webp' | relative_url }}"
           srcset="{{ '/assets/img/hero/videos-tuxedo-portrait-640.webp' | relative_url }} 640w, {{ '/assets/img/hero/videos-tuxedo-portrait-1023.webp' | relative_url }} 1023w"
           sizes="(min-width: 900px) 34vw, 100vw"
           alt="Valentine Golden Ghanem in a black tuxedo and bow tie, studio portrait"
           width="1023" height="1537" fetchpriority="high">
    </figure>
    <header class="video-watch__header">
      <p class="video-watch__eyebrow">Video records / {{ videos.size }} recordings</p>
      <h1>Video <span>records.</span></h1>
      <p>Recognition, graduation and community health work by Valentine Golden Ghanem. Each recording has its own page with a summary and details. All of them are also on <a href="https://www.youtube.com/@ValentineGhanem" rel="noopener" target="_blank">his YouTube channel</a>.</p>
    </header>
    </div>
    <ul class="video-index" role="list">
      {% for v in videos %}
      <li class="video-index__item">
        <a href="{{ v.url | relative_url }}" class="video-index__link">
          <span class="video-index__thumb">
            <img src="{{ v.video_thumbnail | relative_url }}" alt="{{ v.video_thumbnail_caption }}" loading="{% if forloop.index <= 3 %}eager{% else %}lazy{% endif %}" decoding="async">
            <span class="video-index__play" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
          </span>
          <span class="video-index__meta">{{ v.video_date | date: "%-d %B %Y" }} &middot; {{ v.video_duration | remove: "PT" | replace: "M", " min " | replace: "S", " s" | strip }}</span>
          <span class="video-index__title">{{ v.video_title }}</span>
        </a>
      </li>
      {% endfor %}
    </ul>
  </div>
</main>
{% include footer-v3.html %}
