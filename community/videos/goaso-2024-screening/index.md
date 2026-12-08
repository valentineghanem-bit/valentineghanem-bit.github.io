---
layout: v3
permalink: /community/videos/goaso-2024-screening/
title: "Goaso Cocoa Farmers Medical Screening Video"
browser_title: "Goaso Medical Screening Video | Valentine Golden Ghanem"
description: "Video record of Valentine Golden Ghanem and the Cocoa Clinic medical team during the 2024 medical screening for cocoa farmers in Goaso, Ghana."
jsonld: video
extra_css: ["video-watch.css"]
video_title: "2024 Medical Screening – Goaso"
video_description: "A short field recording shows Valentine Golden Ghanem and the Cocoa Clinic medical team during the Goaso health-screening outreach for cocoa farmers."
video_content: "/assets/video/goaso-2024-screening.mp4"
video_thumbnail: "/assets/img/community/goaso-2024/with-ceo.jpg"
video_thumbnail_caption: "Valentine Golden Ghanem with the Cocoa Clinic CEO during the 2024 Goaso medical screening."
video_date: "2024-11-06"
video_width: 1280
video_height: 720
video_duration: "PT13S"
video_youtube_id: "2OF4LGZLyD4"
---
{% include nav-v3.html %}
<main class="video-watch" id="main-content">
  <article class="video-watch__shell">
    <p class="video-watch__breadcrumb"><a href="{{ '/videos/' | relative_url }}">Videos</a> / {{ page.video_title }}</p>
    <header class="video-watch__header">
      <p class="video-watch__eyebrow">Goaso, Ahafo Region / 6 November 2024</p>
      <h1>{{ page.video_title }}</h1>
      <p>{{ page.video_description }}</p>
    </header>
    <div class="video-watch__player">
      <video controls playsinline preload="metadata" width="{{ page.video_width }}" height="{{ page.video_height }}" style="--vw: {{ page.video_width }}; --vh: {{ page.video_height }};" poster="{{ page.video_thumbnail | relative_url }}" aria-describedby="goaso-video-transcript">
        <source src="{{ page.video_content | relative_url }}" type="video/mp4">
        Your browser does not support embedded video.
      </video>
    </div>
    <section class="video-watch__record" aria-labelledby="goaso-record-title">
      <div>
        <h2 id="goaso-record-title">Record summary and transcript</h2>
        <p id="goaso-video-transcript">The short field recording shows Valentine Golden Ghanem and members of the Cocoa Clinic medical team at the Goaso outreach site. It documents the setting and team involved in the cocoa farmers' medical screening. No clinical results or identifiable participant health information are presented.</p>
        <p><a href="{{ '/community/#medical-screening' | relative_url }}">Read the complete field record</a></p>
        {%- if page.video_youtube_id %}
        <p><a href="https://www.youtube.com/watch?v={{ page.video_youtube_id }}" rel="noopener" target="_blank">Watch on YouTube</a> &middot; <a href="https://www.youtube.com/@ValentineGhanem" rel="noopener" target="_blank">YouTube channel</a></p>
        {%- endif %}
      </div>
      <dl class="video-watch__facts">
        <div><dt>Activity</dt><dd>Preventive medical screening</dd></div>
        <div><dt>Location</dt><dd>Goaso, Ahafo Region, Ghana</dd></div>
        <div><dt>Organisation</dt><dd>Ghana Cocoa Board, Cocoa Clinic Medical Team</dd></div>
        <div><dt>Duration</dt><dd>13 seconds</dd></div>
      </dl>
    </section>
  </article>
</main>
{% include footer-v3.html %}
