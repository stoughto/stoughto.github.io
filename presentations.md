---
layout: default
title: Presentations
description: "Presentations by Chris Stoughton — astronomy, history, and the night sky, tailored to each itinerary."
---

<h1>Presentations</h1>
<p>{{ site.data.talks | size }} talks, each tailored to the ports on the itinerary so the sky above the ship and the history ashore tell one story. Search, or filter by region and topic.</p>

<div class="filters">
  <input type="search" id="talk-search" placeholder="Search presentations…" aria-label="Search presentations">
  <select id="talk-region" aria-label="Filter by region">
    <option value="">All regions</option>
    {% assign regions = site.data.talks | map: 'region' | uniq | sort %}
    {% for r in regions %}{% if r != '' %}<option value="{{ r }}">{{ r }}</option>{% endif %}{% endfor %}
  </select>
  <select id="talk-topic" aria-label="Filter by topic">
    <option value="">All topics</option>
    {% assign all_tags = '' | split: '' %}
    {% for t in site.data.talks %}{% for tag in t.tags %}{% assign all_tags = all_tags | push: tag %}{% endfor %}{% endfor %}
    {% assign topics = all_tags | uniq | sort %}
    {% for tag in topics %}<option value="{{ tag }}">{{ tag }}</option>{% endfor %}
  </select>
</div>
<p class="meta" id="talk-count"></p>

<div class="talk-grid" id="talk-grid">
{% for t in site.data.talks %}
  <div class="card" data-region="{{ t.region }}" data-tags="{{ t.tags | join: '|' }}">
    <h3>{% if t.url != '' %}<a href="{{ t.url }}">{{ t.title }}</a>{% else %}{{ t.title }}{% endif %}</h3>
    <p>{{ t.description }}</p>
    <p>{% if t.region != '' %}<span class="tag">{{ t.region }}</span>{% endif %}{% for tag in t.tags %}<span class="tag">{{ tag }}</span>{% endfor %}</p>
  </div>
{% endfor %}
</div>
