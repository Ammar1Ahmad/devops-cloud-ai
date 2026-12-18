# Lab: Ship an Application to Kubernetes with Helm

**Advanced · Kubernetes** · Live version: <https://devopscloudai.lovable.app/labs>

## Objective
Package a service as a Helm chart and roll it out with health probes and resource limits — then prove you can roll back safely.

## Prerequisites
- Running cluster (kind, EKS or GKE)
- `kubectl` and `helm` installed

## Steps
1. Scaffold the chart and template the deployment.
2. Add readiness and liveness probes.
3. Set resource requests and limits.
4. Install the release and watch the rollout.
5. Roll back to the previous revision.

```bash
kubectl apply -f deployment.yaml
# deployment.apps/api created

kubectl get pods -l app=api
kubectl rollout status deployment/api

helm upgrade --install api ./chart -n prod --atomic
# Release "api" has been upgraded. Happy Helming!

helm history api -n prod
```

## Validation
- Pods become Ready only after the readiness probe passes.
- A deliberately broken image fails the rollout and `--atomic` rolls it back automatically.
- `helm history` shows each revision, and `helm rollback` restores the previous one.
