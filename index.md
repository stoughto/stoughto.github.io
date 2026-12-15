---
layout: default
title: Home
---

<div class="hero">
  <img src="/assets/images/andromeda-banner.svg" alt="Hubble panoramic mosaic of the Andromeda galaxy">
  <div class="hero-text">
    <h1>{{ site.data.profile.headline }}</h1>
    <p>{{ site.data.profile.intro }}</p>
  </div>
</div>
<p class="credit">Banner: Hubble Andromeda mosaic — <a href="https://science.nasa.gov/missions/hubble/nasas-hubble-traces-hidden-history-of-andromeda-galaxy/">NASA, ESA</a></p>

<h2>Highlights</h2>
<ul class="highlights">
{% for h in site.data.profile.highlights %}
  <li>{{ h }}</li>
{% endfor %}
</ul>

{% assign today = site.time | date: '%Y-%m-%d' %}
{% assign next_cruise = nil %}
{% for c in site.data.cruises %}
  {% if next_cruise == nil and c.endDate >= today %}{% assign next_cruise = c %}{% endif %}
{% endfor %}
{% if next_cruise %}
<h2>Next sailing</h2>
<div class="card">
  <h3>{{ next_cruise.itinerary }}</h3>
  <p class="meta">{{ next_cruise.ship }} · {{ next_cruise.cruiseLine }} · {{ next_cruise.startDate | date: '%B %-d, %Y' }} – {{ next_cruise.endDate | date: '%B %-d, %Y' }}</p>
  <p>{{ next_cruise.ports }}</p>
  <p><a href="/cruise-schedule.html">Full cruise schedule →</a></p>
</div>
{% endif %}

<h2>Featured presentations</h2>
<div class="talk-grid">
{% for t in site.data.talks %}
  {% if t.featured %}
  <div class="card">
    <h3>{{ t.title }}</h3>
    <p>{{ t.description }}</p>
    {% if t.region != '' %}<p class="meta">{{ t.region }}</p>{% endif %}
  </div>
  {% endif %}
{% endfor %}
</div>
<p><a href="/presentations.html">All {{ site.data.talks | size }} presentations →</a></p>

<h2>From the road &amp; the rail</h2>
<p>On location, from Gibraltar to Ephesus. Select a photo to view it larger.</p>
<div class="gallery">
  <figure><button type="button"><img src="/assets/images/t/gibraltar.jpg" alt="Jebel Musa in Morocco, from Europa Point, Gibraltar"></button><figcaption>Jebel Musa in Morocco, from Europa Point, Gibraltar</figcaption></figure>
  <figure><button type="button"><img src="/assets/images/t/malta-einstein.jpg" alt="Upper Barrakka, Valletta, Malta — with Einstein"></button><figcaption>Upper Barrakka, Valletta, Malta — with Einstein</figcaption></figure>
  <figure><button type="button"><img src="/assets/images/t/ecuador-middle-of-the-world.jpg" alt="Museo de Sitio Intiñan, Ecuador — middle of the world"></button><figcaption>Museo de Sitio Intiñan, Ecuador — middle of the world</figcaption></figure>
  <figure><button type="button"><img src="/assets/images/t/apollo.jpg" alt="Apollo test capsule, Meteor Crater, Arizona"></button><figcaption>Apollo test capsule, Meteor Crater, Arizona</figcaption></figure>
  <figure><button type="button"><img src="/assets/images/t/alexandria-ruins-group.jpg" alt="Serapeum, Roman ruins in Alexandria"></button><figcaption>Serapeum, Roman ruins in Alexandria</figcaption></figure>
  <figure><button type="button"><img src="/assets/images/t/key-sistine-chapel.jpg" alt="Key, Sistine Chapel"></button><figcaption>Key, Sistine Chapel</figcaption></figure>
  <figure><button type="button"><img src="/assets/images/t/mosaic-in-alexandria.png" alt="Kallinike Mosaic, Alexandria"></button><figcaption>Kallinike Mosaic, Alexandria</figcaption></figure>
  <figure><button type="button"><img src="/assets/images/t/king-teti.jpg" alt="Pyramid of Teti"></button><figcaption>Pyramid of Teti</figcaption></figure>
  <figure><button type="button"><img src="/assets/images/ephesus.svg" alt="Ancient City of Ephesus"></button><figcaption>Ancient City of Ephesus</figcaption></figure>
</div>

<h2>Astronomy at sea</h2>
{{ site.data.profile.atSea | markdownify }}
<p><a href="/about.html">More about Chris →</a></p>
