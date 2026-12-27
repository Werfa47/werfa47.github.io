
---
layout: default
title: Home
---

<section class="hero">
  <div class="section-label">PERSONAL PROJECT ARCHIVE / 2026</div>

  <h1>WERFACH<span>.</span></h1>

  <p class="subtitle">
    A collection of projects, experiments and digital creations.
  </p>

  <a class="button primary" href="#projects">
    EXPLORE ARCHIVE ↓
  </a>
</section>

<section id="projects" class="content-section">

  <div class="section-label">01 / THE COLLECTION</div>

  <h2>Project <span>Archive.</span></h2>

  <div class="filters">
    <button class="filter active" data-filter="ALL">ALL</button>
    <button class="filter" data-filter="WEB">WEB</button>
    <button class="filter" data-filter="SOFTWARE">SOFTWARE</button>
    <button class="filter" data-filter="GRAPHICS">GRAPHICS</button>
    <button class="filter" data-filter="PHOTOGRAPHY">PHOTOGRAPHY</button>
    <button class="filter" data-filter="OTHER">OTHER</button>
  </div>

  <div class="project-grid">

    {% assign projects = site.projects | sort: "year" | reverse %}

    {% for project in projects %}

    <article class="project-card"
             data-category="{{ project.category | upcase }}">

      <a href="{{ project.url | relative_url }}" class="project-image">
        {% if project.image %}
          <img src="{{ project.image | relative_url }}"
               alt="{{ project.title }}"
               loading="lazy">
        {% else %}
          <div class="image-placeholder">✳</div>
        {% endif %}
      </a>

      <div class="project-info">

        <div class="project-meta">
          <span>{{ project.category }}</span>
          <span>{{ project.year }}</span>
        </div>

        <h3>
          <a href="{{ project.url | relative_url }}">
            {{ project.title }}
          </a>
        </h3>

        <p>
          {{ project.description | default: project.excerpt | strip_html | truncate: 110 }}
        </p>

        <a class="project-link"
           href="{{ project.url | relative_url }}">
          EXPLORE PROJECT ↗
        </a>

      </div>
    </article>

    {% endfor %}

  </div>

  <p class="empty-message" hidden>
    NO PROJECTS FOUND IN THIS CATEGORY.
  </p>

</section>

<section class="content-section about" id="about">
  <div class="section-label">02 / ABOUT THE ARCHIVE</div>
  <h2>My digital <span>universe.</span></h2>
  <p class="description">
    A personal collection of things I've created,
    explored and experimented with.
  </p>
</section>
