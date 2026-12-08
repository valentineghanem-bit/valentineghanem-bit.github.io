---
layout: v3
permalink: /community/videos/agona-swedru-2024-screening/
title: "Agona Swedru Medical Screening Video"
browser_title: "Agona Swedru Medical Screening Video | Valentine Golden Ghanem"
description: "Video record of Valentine Golden Ghanem supporting the Cocoa Clinic medical screening for staff and cocoa farmers in Agona Swedru, Ghana."
jsonld: video
extra_css: ["video-watch.css"]
video_title: "2024 Medical Screening – Agona Swedru"
video_description: "A short field recording shows Valentine Golden Ghanem supporting the Cocoa Clinic screening programme for staff and cocoa farmers in Agona Swedru."
video_content: "/assets/video/agona-swedru-2024-screening.mp4"
video_thumbnail: "/assets/img/community/agona-swedru-2024/group-pic.jpg"
video_thumbnail_caption: "Valentine Golden Ghanem with the Cocoa Clinic screening team in Agona Swedru."
video_date: "2024-10-19"
video_width: 720
video_height: 1280
video_duration: "PT32S"
video_youtube_id: "yZq_dPUjXpo"
---
{% include nav-v3.html %}
<main class="video-watch" id="main-content">
  <article class="video-watch__shell">
    <p class="video-watch__breadcrumb"><a href="{{ '/videos/' | relative_url }}">Videos</a> / {{ page.video_title }}</p>
    <header class="video-watch__header">
      <p class="video-watch__eyebrow">Agona Swedru, Central Region / 19 October 2024</p>
      <h1>{{ page.video_title }}</h1>
      <p>{{ page.video_description }}</p>
    </header>
    <div class="video-watch__player">
      <video controls playsinline preload="metadata" width="{{ page.video_width }}" height="{{ page.video_height }}" style="--vw: {{ page.video_width }}; --vh: {{ page.video_height }};" poster="{{ page.video_thumbnail | relative_url }}" aria-describedby="swedru-video-transcript">
        <source src="{{ page.video_content | relative_url }}" type="video/mp4">
        Your browser does not support embedded video.
      </video>
    </div>
    <section class="video-watch__record" aria-labelledby="swedru-record-title">
      <div>
        <h2 id="swedru-record-title">Record summary and transcript</h2>
        <p id="swedru-video-transcript">The field recording shows Valentine Golden Ghanem and the Cocoa Clinic team during the Agona Swedru medical screening. The programme covered malaria, diabetes, obesity, breast cancer, HIV and general health assessment, with physician consultation and medication where indicated. No identifiable participant health information is presented.</p>
        <p><a href="{{ '/community/#medical-screening' | relative_url }}">Read the complete field record</a></p>
        {%- if page.video_youtube_id %}
        <p><a href="https://www.youtube.com/watch?v={{ page.video_youtube_id }}" rel="noopener" target="_blank">Watch on YouTube</a> &middot; <a href="https://www.youtube.com/@ValentineGhanem" rel="noopener" target="_blank">YouTube channel</a></p>
        {%- endif %}
      </div>
      <dl class="video-watch__facts">
        <div><dt>Activity</dt><dd>Public health medical screening</dd></div>
        <div><dt>Location</dt><dd>Agona West Municipal, Central Region, Ghana</dd></div>
        <div><dt>Organisation</dt><dd>Ghana Cocoa Board, Cocoa Clinic</dd></div>
        <div><dt>Duration</dt><dd>32 seconds</dd></div>
      </dl>
    </section>
  </article>
</main>
{% include footer-v3.html %}
