# DevOps Cloud AI

**Build. Automate. Scale.**

A public showcase of **DevOps Cloud AI** — an e-learning platform by **Ammar Ahmad** ([@Ammar1Ahmad](https://github.com/Ammar1Ahmad)) for mastering DevOps, cloud and AI infrastructure, from Linux fundamentals to production Kubernetes, GitOps, observability and reliability engineering.

🌐 **Live platform:** <https://devopscloudai.lovable.app/>

> One continuous journey — nine connected stages, twelve role-based learning paths, hands-on labs and a tool ecosystem — instead of isolated courses with no clear next step.

## At a glance

| | |
| --- | --- |
| Roadmap stages | 9 |
| Modules | 170 |
| Guided learning | 406 hours |
| Learning paths | 12 |
| Tools covered | 15 |
| Levels | Beginner → Expert |

## The engineering roadmap

| # | Stage | Level | Modules | Hours | What you learn |
| --- | --- | --- | ---: | ---: | --- |
| 01 | [Foundations](roadmaps/linux-fundamentals.md) | Beginner | 24 | 56 | Linux internals, networking, Git and operating system fundamentals — the systems layer every engineer stands on. |
| 02 | DevOps Core | Beginner | 18 | 42 | Delivery pipelines end to end: build systems, CI/CD, artefacts, environments and deployment strategy. |
| 03 | Cloud Engineering | Intermediate | 26 | 64 | AWS first, then Azure and GCP: identity, compute, networking, storage, databases and serverless. |
| 04 | Infrastructure as Code | Intermediate | 16 | 38 | Declarative infrastructure with Terraform and configuration management with Ansible. |
| 05 | Kubernetes | Advanced | 28 | 72 | From pods to production clusters: workloads, networking, storage, security and managed Kubernetes. |
| 06 | GitOps | Advanced | 12 | 28 | Git as the single source of truth, with continuous reconciliation through Argo CD and Flux. |
| 07 | Observability | Advanced | 15 | 34 | Metrics, logs and traces; instrumenting systems, defining SLOs and meaningful alerting. |
| 08 | DevSecOps | Advanced | 14 | 32 | Security embedded in the pipeline: scanning, secrets, policy as code and hardened clusters. |
| 09 | Production Engineering | Expert | 17 | 40 | Reliability, scale and cost — the discipline that keeps production alive. |

Full stage-by-stage detail: [`roadmaps/README.md`](roadmaps/README.md)

## Learning paths — pick the engineer you want to become

| Path | Level | Modules | Hours |
| --- | --- | ---: | ---: |
| Linux Engineer | Beginner | 24 | 56 |
| DevOps Engineer | Intermediate | 62 | 148 |
| Cloud Engineer | Intermediate | 48 | 118 |
| Kubernetes Engineer | Advanced | 40 | 96 |
| Platform Engineer | Advanced | 54 | 132 |
| Site Reliability Engineer (SRE) | Expert | 46 | 112 |
| DevSecOps Engineer | Advanced | 38 | 88 |
| Cloud Architect | Expert | 58 | 144 |
| CI/CD Engineer | Intermediate | 28 | 72 |
| Infrastructure Automation Engineer | Intermediate | 30 | 78 |
| Cloud Security Engineer | Advanced | 32 | 84 |
| Observability Engineer | Advanced | 28 | 72 |

Each path sequences the roadmap stages that matter for that role, so learners always know what to study next and why.

## Hands-on labs

Every stage ships guided labs with an objective, environment, steps, expected output and validation — the same loop you run on a real engineering team. **Run the commands, not just read them.**

Featured labs:

- [Deploy an EC2 instance and harden SSH access](labs/ec2-ssh-hardening.md) — Beginner · Cloud Engineering
- [Build and scan a Docker image with Trivy](labs/docker-image-scanning.md) — Intermediate · DevSecOps
- [Ship an application to Kubernetes with Helm](labs/kubernetes-helm.md) — Advanced · Kubernetes
- Provision a VPC with Terraform modules
- Wire Prometheus and Grafana to a live workload

Lab index and format: [`labs/README.md`](labs/README.md) · Live labs: <https://devopscloudai.lovable.app/labs>

## Linux fundamentals

The journey starts at the kernel, the shell and the network — not at a framework tutorial. The Foundations stage covers:

- Linux internals and the boot process
- The filesystem hierarchy, files, permissions and ownership
- Users, groups, sudo and SSH access
- Processes, signals, systemd and service management
- Shell fluency and Bash scripting for automation
- Networking fundamentals: TCP/IP, DNS, ports, firewalls and troubleshooting
- Package management, logs and system observability basics
- Git and GitHub workflows for engineering teams

Detailed curriculum: [`roadmaps/linux-fundamentals.md`](roadmaps/linux-fundamentals.md)

## Tools ecosystem

The stack you will actually operate — each tool maps back to the lessons and labs where it is used:

**Linux · Bash · Git · Docker · Kubernetes · Helm · Terraform · Ansible · AWS · Argo CD · Prometheus · Grafana · Trivy · Vault · Nginx**

Tool-by-tool guide: [`docs/tools.md`](docs/tools.md) · Live directory: <https://devopscloudai.lovable.app/tools>

## How development and DevOps work together

DevOps is not a separate team that receives finished software. Product, developers, QA, security and operations share one loop:

```text
Plan → Code → Build → Test → Release → Deploy → Operate → Monitor → Learn → Plan…
```

Monitoring and user feedback feed straight back into planning, so the next change is based on evidence from production. The full guide — including CI/CD, shared on-call, blameless post-incident reviews and where AI assistance fits — is in [`docs/devops-lifecycle.md`](docs/devops-lifecycle.md).

## Why DevOps Cloud AI

- **Systems first** — every path starts at the kernel, the shell and the network.
- **Production shaped** — lessons end where real engineering starts: trade-offs, failure modes, scaling and cost.
- **One continuous path** — nine stages that connect; no guessing what to learn next.
- **Security by default** — DevSecOps is embedded across the roadmap, not bolted on afterwards.
- **Progress that rolls up** — completion flows from lesson to module to course to roadmap stage, with quizzes, skills unlocked, streaks and a recommended next lesson.

## Website in this repository

This repository also contains a static showcase website (`index.html`, `styles.css`, `app.js`) designed for GitHub Pages. It presents the roadmap, learning paths and labs, and connects live to the public GitHub API to list [@Ammar1Ahmad](https://github.com/Ammar1Ahmad)'s public repositories with search and language filtering. No build step and no API token are needed for public data.

Run it locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Publish it from **Settings → Pages → GitHub Actions** using the included workflow (`.github/workflows/pages.yml`).

## Repository structure

```text
.
├── README.md                        # This showcase
├── ROADMAP.md                       # The 9-stage roadmap at a glance
├── CONTRIBUTING.md                  # How to contribute
├── index.html                       # Showcase website (GitHub Pages)
├── styles.css
├── app.js                           # Lifecycle explorer + live GitHub repository feed
├── roadmaps/
│   ├── README.md                    # All nine stages and twelve learning paths
│   └── linux-fundamentals.md        # Foundations curriculum in detail
├── labs/
│   ├── README.md                    # Lab index and format
│   ├── ec2-ssh-hardening.md
│   ├── docker-image-scanning.md
│   └── kubernetes-helm.md
├── docs/
│   ├── devops-lifecycle.md          # How development and DevOps work together
│   └── tools.md                     # The 15-tool operating stack
└── .github/workflows/
    └── pages.yml                    # GitHub Pages deployment
```

## Contributing

Issues and pull requests are welcome — corrections, new lab ideas and roadmap suggestions especially. Small, well-described changes are easiest to review: exactly the DevOps way.
