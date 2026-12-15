---
layout: default
title: Cruise Schedule
description: "Where to find Cosmic Dr. Chris at sea — upcoming and past cruise lecture sailings."
---

<h1>Cruise Schedule</h1>
<p>Expert lectures aboard cruise ships, tailored to each itinerary. Itinerary titles are the cruise lines' own.</p>

{% assign today = site.time | date: '%Y-%m-%d' %}

<h2>Upcoming sailings</h2>
{% for c in site.data.cruises %}
  {% if c.endDate >= today %}
  <div class="card">
    <h3>{{ c.itinerary }}{% if c.status == 'tentative' %} <span class="badge">Tentative</span>{% endif %}</h3>
    <p class="meta">{{ c.ship }} · {{ c.cruiseLine }} · {{ c.startDate | date: '%B %-d, %Y' }} – {{ c.endDate | date: '%B %-d, %Y' }}</p>
    <p>{{ c.ports }}</p>
    {% if c.lectures != '' %}
    <p class="meta">Lectures</p>
    <ul class="lectures">
      {% assign lectures = c.lectures | split: '; ' %}
      {% for lecture in lectures %}<li>{{ lecture }}</li>{% endfor %}
    </ul>
    {% endif %}
    {% if c.link != '' %}<p><a href="{{ c.link }}">{{ c.cruiseLine }} itinerary →</a></p>{% endif %}
  </div>
  {% endif %}
{% endfor %}

<h2>Past sailings</h2>
{% assign past = site.data.cruises | reverse %}
{% for c in past %}
  {% if c.endDate < today %}
  <div class="card">
    <h3>{{ c.itinerary }}</h3>
    <p class="meta">{{ c.ship }} · {{ c.cruiseLine }} · {{ c.startDate | date: '%B %-d, %Y' }} – {{ c.endDate | date: '%B %-d, %Y' }}</p>
    <p>{{ c.ports }}</p>
    {% if c.lectures != '' %}
    <p class="meta">Lectures</p>
    <ul class="lectures">
      {% assign lectures = c.lectures | split: '; ' %}
      {% for lecture in lectures %}<li>{{ lecture }}</li>{% endfor %}
    </ul>
    {% endif %}
  </div>
  {% endif %}
{% endfor %}
