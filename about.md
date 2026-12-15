---
layout: default
title: About
description: "Dr. Chris Stoughton — experimental physicist, Sloan Digital Sky Survey builder, GQuEST principal investigator, and cruise lecturer."
---

<h1>About</h1>
<img class="about-photo" src="/assets/images/033_Stoughton.jpg" alt="Dr. Chris Stoughton">
<p><strong>{{ site.data.profile.headline }}</strong></p>
<p>{{ site.data.profile.intro }}</p>

<ul class="highlights">
{% for h in site.data.profile.highlights %}
  <li>{{ h }}</li>
{% endfor %}
</ul>

<h2>Research</h2>
{{ site.data.profile.research | markdownify }}

<h2>Public science</h2>
{{ site.data.profile.publicScience | markdownify }}

<h2>Astronomy at sea</h2>
{{ site.data.profile.atSea | markdownify }}

<h2>Interests</h2>
{{ site.data.profile.interests | markdownify }}
