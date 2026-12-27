
---
layout: default
title: Home
---

<section class="hero">
  <div class="hero-topline">
    <span>PERSONAL PROJECT ARCHIVE</span>
    <span>EST. 2026</span>
  </div>

  <div class="hero-content">
    <div class="hero-symbol">✳</div>

    <p class="eyebrow">WELCOME TO MY DIGITAL SPACE</p>

    <h1>WERFACH<span>.</span></h1>

    <p class="hero-description">
      A collection of projects, experiments
      and digital creations.
    </p>

    <a class="button primary" href="#projects">
      EXPLORE ARCHIVE ↓
    </a>
  </div>

  <div class="hero-bottomline">
    <span>CREATED WITH CURIOSITY</span>
    <span>✦ DIGITAL DREAMSCAPE ✦</span>
  </div>
</section>

<section class="content-section" id="projects">

  <div class="section-label">01 / THE COLLECTION</div>

  <div class="archive-heading">
    <div>
      <h2>Project <span>Archive.</span></h2>
      <p class="archive-description">
        A selection of things I've made and explored.
      </p>
    </div>

    <div class="project-counter">
      <span>{{ site.projects.size }}</span>
      <small>PROJECTS</small>
    </div>
  </div>

  <div class="filters">
    <button class="filter active" data-filter="ALL">
      ALL
    </button>

    <button class="filter" data-filter="WEB">
      WEB
    </button>

    <button class="filter" data-filter="SOFTWARE">
      SOFTWARE
    </button>

    <button class="filter" data-filter="GRAPHICS">
      GRAPHICS
    </button>

    <button class="filter" data-filter="PHOTOGRAPHY">
      PHOTOGRAPHY
    </button>

    <button class="filter" data-filter="OTHER">
      OTHER
    </button>
  </div>

  <div class="project-grid">

    {% assign projects = site.projects | sort: "year" | reverse %}

    {% for project in projects %}

    <article
      class="project-card"
      data-category="{{ project.category | upcase }}">

      <a href="{{ project.url | relative_url }}"
         class="project-image">

        {% if project.image %}
          <img
            src="{{ project.image | relative_url }}"
            alt="{{ project.title }}"
            loading="lazy">
        {% else %}
          <div class="image-placeholder">
            <span>✳</span>
            <small>IMAGE NOT AVAILABLE</small>
          </div>
        {% endif %}

        <div class="image-overlay">
          <span>VIEW PROJECT ↗</span>
        </div>

      </a>

      <div class="project-info">

        <div class="project-meta">
          <span>{{ project.category | upcase }}</span>
          <span>{{ project.year }}</span>
        </div>

        <h3>
          <a href="{{ project.url | relative_url }}">
            {{ project.title }}
          </a>
        </h3>

        <p>
          {{ project.description }}
        </p>

        <a class="project-link"
           href="{{ project.url | relative_url }}">
          EXPLORE PROJECT <span>↗</span>
        </a>

      </div>

    </article>

    {% endfor %}

  </div>

  <div class="empty-message" hidden>
    <span>✳</span>
    <p>NO PROJECTS FOUND IN THIS CATEGORY.</p>
  </div>

</section>

<section class="content-section about-section" id="about">

  <div class="section-label">02 / ABOUT THE ARCHIVE</div>

  <h2>My digital <span>universe.</span></h2>

  <p class="description">
    A personal collection of projects, ideas,
    experiments and things created along the way.
  </p>

</section>
