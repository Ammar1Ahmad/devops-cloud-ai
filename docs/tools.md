# Tools Ecosystem — The Operating Stack

The 15 tools taught across DevOps Cloud AI, each mapped to the roadmap stage where it is learned and practised in labs. Live directory: <https://devopscloudai.lovable.app/tools>

| Tool | Level | Discipline | What it does |
| --- | --- | --- | --- |
| Linux | Beginner | Foundations | The operating system behind nearly every production workload. |
| Bash | Beginner | Foundations | Shell scripting for automation and day-to-day operations. |
| Git | Beginner | CI/CD | Distributed version control; the source of truth for delivery. |
| Nginx | Beginner | Networking | Reverse proxy, load balancer and TLS termination. |
| Docker | Intermediate | Containers | Build, ship and run applications as immutable images. |
| Terraform | Intermediate | Infrastructure as Code | Provision cloud infrastructure declaratively, with state. |
| Ansible | Intermediate | Infrastructure as Code | Agentless configuration management and server automation. |
| AWS | Intermediate | Cloud | Compute, networking, storage and managed services at scale. |
| Grafana | Intermediate | Observability | Dashboards and visualisation across every signal. |
| Trivy | Intermediate | Security | Vulnerability scanning for images, filesystems and IaC. |
| Kubernetes | Advanced | Containers | Declarative orchestration for containerised workloads. |
| Helm | Advanced | Kubernetes | Package, template and release Kubernetes manifests. |
| Argo CD | Advanced | GitOps | Continuous reconciliation of clusters against Git. |
| Prometheus | Advanced | Observability | Time-series metrics collection and alerting. |
| Vault | Advanced | Security | Dynamic secrets, encryption and identity-based access. |

## How the stack fits together

```text
Linux + Bash          → the machines and the automation language
Git + GitHub          → source of truth for code, infra and pipelines
Docker                → immutable application images
CI/CD (GitHub Actions)→ build, test, scan (Trivy), publish
Terraform + Ansible   → provision and configure cloud infrastructure (AWS)
Kubernetes + Helm     → run and release workloads declaratively
Argo CD               → keep clusters reconciled with Git (GitOps)
Prometheus + Grafana  → metrics, dashboards, SLOs and alerts
Vault + Nginx         → secrets, identity, ingress and TLS at the edge
```
