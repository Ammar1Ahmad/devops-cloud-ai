const GITHUB_USERNAME = "Ammar1Ahmad";

const stages = [
  {
    name: "Plan",
    summary: "Turn a user problem into small, prioritised work with clear acceptance criteria and reliability targets.",
    together: "Product, developers, operations/SRE and security agree on the problem and how success will be measured.",
    tools: "GitHub Issues and Projects, roadmaps, SLOs",
  },
  {
    name: "Code",
    summary: "Write code in small changes. Everything — app, infrastructure, pipelines, docs — lives in version control.",
    together: "Developers review each other's pull requests, including operability, observability and rollback.",
    tools: "Git, GitHub, pull requests, code review",
  },
  {
    name: "Build",
    summary: "Continuous integration builds every change automatically into one versioned artefact or container image.",
    together: "Developers and the platform team maintain the pipeline as code, together.",
    tools: "GitHub Actions, Docker, artefact registries",
  },
  {
    name: "Test",
    summary: "Unit, integration and end-to-end tests plus security and dependency scanning run on every change.",
    together: "QA designs the test strategy with developers; security checks shift left into the pipeline.",
    tools: "CI pipelines, linters, SAST/dependency scanners",
  },
  {
    name: "Release",
    summary: "Decide that a known-good version is ready for users, with release notes and a tested rollback path.",
    together: "Product, developers and operations share the release decision and its risk.",
    tools: "Git tags, GitHub Releases, feature flags",
  },
  {
    name: "Deploy",
    summary: "The same artefact is deployed to staging, then production, using infrastructure as code.",
    together: "Platform/operations and developers use rolling, blue-green or canary strategies to limit blast radius.",
    tools: "Kubernetes, Terraform, cloud platforms",
  },
  {
    name: "Operate",
    summary: "Keep the service reliable, scalable, secure and cost-aware; automate repetitive operational work.",
    together: "SRE and developers share on-call: you build it, you run it.",
    tools: "Autoscaling, backups, patching, cloud consoles",
  },
  {
    name: "Monitor",
    summary: "Logs, metrics and traces show system health; SLIs and SLOs show whether users are having a good experience.",
    together: "SRE, developers, product and support watch the same dashboards and user feedback.",
    tools: "Prometheus, Grafana, log and tracing platforms",
  },
  {
    name: "Learn",
    summary: "Incidents and feedback become small, tracked improvements — then the loop returns to planning.",
    together: "Everyone joins blameless post-incident reviews: how did the system allow this, and what do we change?",
    tools: "Post-incident reviews, retrospectives, error budgets",
  },
];

const tabsEl = document.getElementById("stage-tabs");
const cardEl = document.getElementById("stage-card");

function showStage(index) {
  const stage = stages[index];
  [...tabsEl.children].forEach((button, i) => {
    button.setAttribute("aria-selected", String(i === index));
  });
  cardEl.innerHTML = `
    <h3>${index + 1}. ${stage.name}</h3>
    <p>${stage.summary}</p>
    <div class="stage-meta">
      <div><h4>Who works together</h4><p>${stage.together}</p></div>
      <div><h4>Typical tools</h4><p>${stage.tools}</p></div>
    </div>`;
}

stages.forEach((stage, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.role = "tab";
  button.textContent = stage.name;
  button.addEventListener("click", () => showStage(index));
  tabsEl.appendChild(button);
});
showStage(0);

// ---- Live GitHub repositories -------------------------------------------------

const gridEl = document.getElementById("repo-grid");
const statusEl = document.getElementById("repo-status");
const searchEl = document.getElementById("repo-search");
const languageEl = document.getElementById("repo-language");
let repositories = [];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderRepositories() {
  const query = searchEl.value.trim().toLowerCase();
  const language = languageEl.value;
  const visible = repositories.filter((repo) => {
    const matchesQuery =
      !query ||
      repo.name.toLowerCase().includes(query) ||
      (repo.description || "").toLowerCase().includes(query) ||
      (repo.topics || []).some((topic) => topic.includes(query));
    const matchesLanguage = !language || repo.language === language;
    return matchesQuery && matchesLanguage;
  });

  statusEl.textContent = visible.length
    ? `Showing ${visible.length} of ${repositories.length} public repositories.`
    : "No repositories match your search.";

  gridEl.innerHTML = visible
    .map((repo) => {
      const updated = new Date(repo.updated_at).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      const topics = (repo.topics || [])
        .map((topic) => `<span>${escapeHtml(topic)}</span>`)
        .join("");
      return `
        <article class="repo-card">
          <h3><a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener">${escapeHtml(repo.name)}</a></h3>
          <p>${escapeHtml(repo.description || "No description yet.")}</p>
          ${topics ? `<div class="repo-topics">${topics}</div>` : ""}
          <div class="repo-meta">
            ${repo.language ? `<span>● ${escapeHtml(repo.language)}</span>` : ""}
            <span>★ ${repo.stargazers_count}</span>
            <span>Forks: ${repo.forks_count}</span>
            <span>Updated ${updated}</span>
          </div>
        </article>`;
    })
    .join("");
}

async function loadRepositories() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    repositories = (await response.json()).filter((repo) => !repo.fork);

    document.getElementById("stat-repos").textContent = repositories.length;
    document.getElementById("stat-stars").textContent = repositories.reduce(
      (sum, repo) => sum + repo.stargazers_count,
      0,
    );
    const languages = [...new Set(repositories.map((repo) => repo.language).filter(Boolean))].sort();
    document.getElementById("stat-languages").textContent = languages.length;
    languages.forEach((language) => {
      const option = document.createElement("option");
      option.value = language;
      option.textContent = language;
      languageEl.appendChild(option);
    });

    renderRepositories();
  } catch (error) {
    statusEl.innerHTML =
      `Could not load repositories right now (${escapeHtml(error.message)}). ` +
      `You can browse them directly on <a href="https://github.com/${GITHUB_USERNAME}?tab=repositories" target="_blank" rel="noopener">GitHub</a>.`;
  }
}

searchEl.addEventListener("input", renderRepositories);
languageEl.addEventListener("change", renderRepositories);
loadRepositories();
