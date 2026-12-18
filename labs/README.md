# Hands-on Labs

**Run the commands, not just read them.**

Every DevOps Cloud AI stage ships guided labs. Live labs: <https://devopscloudai.lovable.app/labs>

## Lab format

Each lab follows the same loop you run on a real engineering team:

1. **Objective** — what you will build or fix, and why it matters in production.
2. **Environment** — accounts, tools and versions you need before starting.
3. **Prerequisites** — skills and setup assumed.
4. **Steps** — small, verifiable actions, one at a time.
5. **Expected output** — what success looks like in the terminal.
6. **Validation** — how to prove it works, not just that commands ran.
7. **Clean-up** — how to tear down cloud resources so labs never surprise your bill.

## Featured walkthroughs

| Lab | Level | Stage | Skills |
| --- | --- | --- | --- |
| [Deploy an EC2 instance and harden SSH](ec2-ssh-hardening.md) | Beginner | Cloud Engineering | VPC, subnets, bastion hosts, SSH hardening |
| [Build and scan a Docker image](docker-image-scanning.md) | Intermediate | DevSecOps | Multi-stage builds, Trivy, CVE gates |
| [Ship an application to Kubernetes with Helm](kubernetes-helm.md) | Advanced | Kubernetes | Helm charts, probes, resource limits, rollback |
| Provision a VPC with Terraform modules | Intermediate | Infrastructure as Code | Terraform modules, state, networking |
| Wire Prometheus and Grafana to a live workload | Advanced | Observability | Metrics, dashboards, alerting |

## Labs by stage

- **Foundations:** users and sudo, SSH hardening, disk-full diagnosis, Bash backup automation, DNS troubleshooting
- **DevOps Core:** first CI pipeline, build artefacts, environment promotion, deployment strategies
- **Cloud Engineering:** VPC design, EC2 + bastion, IAM least privilege, S3 static hosting
- **Infrastructure as Code:** Terraform modules and remote state, Ansible roles
- **Kubernetes:** deployments and services, ingress, Helm releases, rolling updates and rollback
- **GitOps:** Argo CD application sync, drift detection, environment promotion
- **Observability:** Prometheus scraping, Grafana dashboards, SLO-based alerts
- **DevSecOps:** Trivy image gates, Vault secrets, policy as code
- **Production Engineering:** incident simulation, capacity test, cost audit
