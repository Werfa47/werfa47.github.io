---
layout: default
title: Home
---

<section class="hero retro-hero">
  <div class="hero-topline">
    <span>INDEPENDENT CREATIVE DATABASE</span>
    <span>NO. 001 — 2026</span>
  </div>

  <div class="hero-content">
    <div class="hero-kicker"><span class="tiny-square"></span> WELCOME TO THE ARCHIVE</div>

    <div class="hero-art" aria-hidden="true">
      <div class="hero-orbit orbit-one"></div>
      <div class="hero-orbit orbit-two"></div>
      <div class="hero-core">✳</div>
      <div class="hero-art-label label-left">FIG. 01<br> DIGITAL OBJECT</div>
      <div class="hero-art-label label-right">SIGNAL<br> DETECTED_</div>
    </div>

    <p class="eyebrow">PERSONAL PROJECT ARCHIVE / EST. 2026</p>
    <h1>WERFACH<span>.</span></h1>
    <p class="hero-description">
      A collection of projects, experiments<br>
      and digital creations.
    </p>

    <div class="hero-actions">
      <a class="button primary" href="#projects">ENTER THE ARCHIVE <span>↓</span></a>
      <a class="button secondary" href="#about">ABOUT THIS SPACE ↗</a>
    </div>
  </div>

  <div class="hero-bottomline">
    <span>CREATED WITH CURIOSITY</span>
    <span class="hero-coordinate">51° // DIGITAL DREAMSCAPE</span>
    <span>✦ ENDLESS EXPERIMENTATION ✦</span>
  </div>
</section>

<section class="content-section archive-section" id="projects">
  <div class="section-label"><span>01</span> / THE COLLECTION <span class="label-rule"></span> <small>DATABASE ACCESS: GRANTED</small></div>

  <div class="archive-heading">
    <div>
      <p class="micro-label">PERSONAL DATABASE // PROJECT INDEX</p>
      <h2>Project <span>Archive.</span></h2>
      <p class="archive-description">A selection of things I've made and explored.</p>
    </div>

    <div class="project-counter">
      <span>{{ site.projects.size }}</span>
      <small>ENTRIES<br>IN DATABASE</small>
    </div>
  </div>

  <div class="archive-toolbar">
    <div class="toolbar-title"><i class="status-light"></i> DIRECTORY / PROJECTS</div>
    <div class="toolbar-readout">SORT: YEAR ↓ &nbsp; // &nbsp; VIEW: GRID</div>
  </div>

  <div class="filters">
    <button class="filter active" data-filter="ALL">ALL <sup>00</sup></button>
    <button class="filter" data-filter="WEB">WEB</button>
    <button class="filter" data-filter="SOFTWARE">SOFTWARE</button>
    <button class="filter" data-filter="GRAPHICS">GRAPHICS</button>
    <button class="filter" data-filter="PHOTOGRAPHY">PHOTOGRAPHY</button>
    <button class="filter" data-filter="OTHER">OTHER</button>
  </div>

  <div class="project-grid">
    {% assign projects = site.projects | sort: "year" | reverse %}
    {% for project in projects %}
    <article class="project-card retro-card" data-category="{{ project.category | upcase }}">
      <div class="card-windowbar">
        <span class="window-dots"><i></i><i></i><i></i></span>
        <span class="window-title">ARCHIVE_ENTRY_{{ forloop.index | prepend: '00' | slice: -3, 3 }}</span>
        <span class="window-mark">✳</span>
      </div>

      <a href="{{ project.url | relative_url }}" class="project-image">
        {% if project.image %}
          <img src="{{ project.image | relative_url }}" alt="{{ project.title }}" loading="lazy">
        {% else %}
          <div class="image-placeholder">
            <span>✳</span>
            <small>IMAGE NOT AVAILABLE</small>
          </div>
        {% endif %}
        <div class="image-overlay"><span>OPEN FILE ↗</span></div>
        <span class="image-index">IMG_{{ forloop.index | prepend: '000' | slice: -3, 3 }}</span>
      </a>

      <div class="project-info">
        <div class="project-meta">
          <span>[ {{ project.category | upcase }} ]</span>
          <span>{{ project.year }} / ENTRY {{ forloop.index }}</span>
        </div>
        <h3><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
        <p>{{ project.description }}</p>
        <div class="card-bottomline">
          <span class="entry-status"><i></i> FILE AVAILABLE</span>
          <a class="project-link" href="{{ project.url | relative_url }}">ACCESS FILE <span>↗</span></a>
        </div>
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
  <div class="section-label"><span>02</span> / ABOUT THE ARCHIVE <span class="label-rule"></span> <small>READ ME.TXT</small></div>
  <div class="about-terminal">
    <div class="about-terminal-bar">
      <span class="window-dots"><i></i><i></i><i></i></span>
      <span>ABOUT_WERFACH.TXT</span>
      <span>— □ ×</span>
    </div>
    <div class="about-terminal-content">
      <p class="micro-label">HELLO, WORLD_</p>
      <h2>My digital <span>universe.</span></h2>
      <p class="description">
        A personal collection of projects, ideas,
        experiments and things created along the way.
      </p>
      <div class="terminal-prompt"><span>guest@werfach:~$</span> explore --all <b>▋</b></div>
    </div>
  </div>
</section>
