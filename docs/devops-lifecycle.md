# How the Development Process and DevOps Work Together

Software does not move in a straight line from "developers write it" to "operations runs it". In a DevOps way of working, the same cross-functional team owns a service from the first idea to production feedback — and back again.

## The old way vs the DevOps way

| Old, siloed way | DevOps way |
| --- | --- |
| Developers throw finished code "over the wall" to operations. | Developers and operations design, release and run the service together. |
| Big releases every few months; failures are large and hard to undo. | Small, frequent releases; failures are small and easy to roll back. |
| Testing and security happen at the end, under time pressure. | Testing and security are automated into every change ("shift left"). |
| Infrastructure is configured by hand and drifts over time. | Infrastructure is code: versioned, reviewed and reproducible. |
| Incidents become blame exercises between teams. | Incidents become shared learning, with blameless post-incident reviews. |

## The lifecycle, stage by stage

### 1. Plan
Product, engineering, operations and security agree on the problem, the users affected, and how success will be measured. Work is split into small pieces that can be delivered and learned from quickly. Operational needs — reliability targets, capacity, compliance — are planned here, not discovered later.

### 2. Code
Developers work in short-lived branches and open pull requests. Code review is where development and operations knowledge meet early: Is this observable? Can it be rolled back? Does it handle failure gracefully? Everything — application code, infrastructure, pipeline definitions, documentation — lives in version control.

### 3. Build
Continuous integration builds every change automatically and produces one versioned artefact (for example a container image). That exact artefact is promoted through environments; it is never rebuilt differently for production.

### 4. Test
Automated tests run at several levels: unit tests for logic, integration tests for contracts between services, end-to-end tests for critical user journeys, plus linting, dependency and security scanning. QA specialists help design the test strategy rather than manually checking finished work.

### 5. Release
A release is a decision: this version, with these changes, is ready for users. Release notes, feature flags and a tested rollback path make that decision low-risk. Feature flags separate *deploying* code from *releasing* a feature to users.

### 6. Deploy
Deployment is automated and repeatable. Infrastructure as code (for example Terraform) and declarative deployment (for example Kubernetes) mean staging and production are built the same way. Strategies such as rolling, blue-green and canary deployments limit the blast radius of a bad change.

### 7. Operate
Operations and site reliability engineering (SRE) keep the service healthy: capacity planning, backups, patching, cost management and automation of repetitive work ("toil"). Developers share on-call responsibility for the services they build — "you build it, you run it".

### 8. Monitor
Logs, metrics and traces show what the system is doing; service-level indicators (SLIs) and objectives (SLOs) show whether users are getting a good experience. Alerts should fire on user-visible symptoms, not on every internal blip.

### 9. Learn
Incidents, user feedback and product data feed back into planning. Blameless post-incident reviews ask "how did our system allow this?" rather than "who caused this?", and produce small, tracked improvements. This closes the loop and starts the next iteration.

## Where AI fits in DevOps Cloud AI

AI can assist — never replace — this shared responsibility:

- summarising logs and suggesting likely causes during incidents;
- explaining failed pipeline steps in plain language;
- drafting tests, documentation and infrastructure code for human review;
- spotting cost, performance and reliability patterns across cloud accounts;
- answering "how does this system work?" from the team's own repositories and runbooks.

Every AI suggestion still goes through the same pull request, test and approval path as a human change. That is what keeps the system trustworthy.

## Glossary

- **CI/CD** — continuous integration and continuous delivery/deployment.
- **IaC** — infrastructure as code.
- **SRE** — site reliability engineering.
- **Artefact** — the built, versioned output of a pipeline (package or container image).
- **Rollback** — returning production to a previous known-good version.
- **Blast radius** — how much of the system/users a failure can affect.
