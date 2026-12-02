---
title: "iCanPlayStayShun's video game history"
home: true
---

{% assign total_entries = 0 %}
{% for period in site.periods %}
  {% capture entry_count %}{% include entry-count.html path=period.path %}{% endcapture %}
  {% assign count = entry_count | strip | plus: 0 %}
  {% assign total_entries = total_entries | plus: count %}
{% endfor %}

<section class="hero">
  <p class="eyebrow">Since the sweet 80s</p>
  <h1>A lifetime of games.<br><span>A journal of memories.</span></h1>
  <p class="hero-intro">This is a trip down (my) memory lane. I keep track of the games I played. Born '77, the earliest games I can remember playing start in the sweet 80s.</p>
  <div class="hero-actions">
    <a class="button" href="{{ '/2026.html' | relative_url }}">Read the latest journal <span aria-hidden="true">→</span></a>
    <a class="text-link" href="{{ '/198x.html' | relative_url }}">Start in the 1980s</a>
  </div>
  <div class="hero-stats" aria-label="Archive summary">
    <span><strong>{{ total_entries }}</strong> entries &amp; replays</span>
    <span><strong>{{ site.periods.size }}</strong> journal pages</span>
    <span><strong>1980–2026</strong> memories collected</span>
  </div>
</section>

<section class="archive-section" aria-labelledby="browse-heading">
  <div class="section-heading"><div><p class="eyebrow">Pick a period</p><h2 id="browse-heading">The journal</h2></div><p>Old favourites, new discoveries,<br>and the occasional replay.</p></div>
  <div class="period-grid">
    {% for period in site.periods %}
    {% capture entry_count %}{% include entry-count.html path=period.path %}{% endcapture %}
    <a class="period-card" href="{{ period.path | relative_url }}">
      <span class="period-number" aria-hidden="true">{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</span>
      <h3>{{ period.label }}</h3>
      <span class="period-meta">{{ entry_count | strip }} entries <span aria-hidden="true">↗</span></span>
    </a>
    {% endfor %}
  </div>
  <p class="archive-note">Entries include games, hardware, DLCs, and replays. The original blog journal runs through 2017; the newer journals continue from 2018 onward.</p>
</section>

<section class="home-note">
  <p class="eyebrow">Personal, not definitive</p>
  <h2>Every rating has a story.</h2>
  <p>These are my experiences, not a universal ranking. A replay can feel very different years later. The original notes and ratings stay as they were written.</p>
  <a class="text-link" href="{{ '/about.html' | relative_url }}">About the journal &amp; rating systems →</a>
</section>
