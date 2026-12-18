# Roadmaps and Learning Paths

DevOps Cloud AI is one continuous journey: **nine stages, 170 modules, 406 hours**, from Linux fundamentals to production engineering. Live platform: <https://devopscloudai.lovable.app/>

## The nine stages

### 01 · Foundations — Beginner · 24 modules · 56 hours
The systems layer every engineer stands on: Linux internals, networking, Git and operating system fundamentals.
→ Detailed curriculum: [Linux fundamentals](linux-fundamentals.md)

### 02 · DevOps Core — Beginner · 18 modules · 42 hours
Delivery pipelines end to end: build systems, CI/CD, artefacts, environments and deployment strategy. Includes GitHub workflows, branching, pull requests and pipeline design.

### 03 · Cloud Engineering — Intermediate · 26 modules · 64 hours
AWS first, then Azure and GCP: identity and access, compute, networking (VPCs, subnets, load balancing), storage, databases and serverless.

### 04 · Infrastructure as Code — Intermediate · 16 modules · 38 hours
Declarative infrastructure with Terraform (providers, modules, state, workspaces) and configuration management with Ansible (playbooks, roles, inventories).

### 05 · Kubernetes — Advanced · 28 modules · 72 hours
From pods to production clusters: workloads, services and ingress, storage, RBAC and security, Helm packaging, and managed Kubernetes (EKS/GKE/AKS).

### 06 · GitOps — Advanced · 12 modules · 28 hours
Git as the single source of truth. Continuous reconciliation of clusters against Git with Argo CD and Flux, promotion between environments, and drift detection.

### 07 · Observability — Advanced · 15 modules · 34 hours
Metrics, logs and traces with Prometheus and Grafana. Instrumenting systems, defining SLIs/SLOs, error budgets and alerting on user-visible symptoms.

### 08 · DevSecOps — Advanced · 14 modules · 32 hours
Security embedded in the pipeline: image and dependency scanning (Trivy), secrets management (Vault), policy as code and hardened clusters.

### 09 · Production Engineering — Expert · 17 modules · 40 hours
Reliability, scale and cost: SRE practice, capacity planning, incident response, blameless post-incident reviews and FinOps.

## Twelve learning paths

Each path sequences the stages that matter for a role:

| Path | Level | Modules | Hours | Core stages |
| --- | --- | ---: | ---: | --- |
| Linux Engineer | Beginner | 24 | 56 | Foundations |
| DevOps Engineer | Intermediate | 62 | 148 | Foundations, DevOps Core, Cloud, IaC |
| Cloud Engineer | Intermediate | 48 | 118 | Foundations, Cloud, IaC |
| Kubernetes Engineer | Advanced | 40 | 96 | DevOps Core, Kubernetes, GitOps |
| Platform Engineer | Advanced | 54 | 132 | Cloud, IaC, Kubernetes, GitOps, Observability |
| Site Reliability Engineer | Expert | 46 | 112 | Kubernetes, Observability, Production Engineering |
| DevSecOps Engineer | Advanced | 38 | 88 | DevOps Core, DevSecOps, Kubernetes |
| Cloud Architect | Expert | 58 | 144 | Cloud, IaC, Kubernetes, Production Engineering |
| CI/CD Engineer | Intermediate | 28 | 72 | DevOps Core, GitOps |
| Infrastructure Automation Engineer | Intermediate | 30 | 78 | IaC, Cloud, DevOps Core |
| Cloud Security Engineer | Advanced | 32 | 84 | Cloud, DevSecOps |
| Observability Engineer | Advanced | 28 | 72 | Observability, Kubernetes, Production Engineering |

## How progress works

Completion rolls up from lesson → module → course → roadmap stage:

- lesson states: not started, in progress, completed;
- quiz attempts, scores and retries recorded per topic;
- skills unlocked as stages complete;
- streaks, recent activity and a recommended next lesson.
