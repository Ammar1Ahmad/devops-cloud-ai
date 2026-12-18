# Lab: Build and Scan a Docker Image

**Intermediate · DevSecOps** · Live version: <https://devopscloudai.lovable.app/labs>

## Objective
Produce a minimal container image and make the build fail on high-severity CVEs, so vulnerable images never reach a registry or a cluster.

## Prerequisites
- Docker installed
- Trivy installed

## Steps
1. Write a multi-stage Dockerfile (build stage + slim runtime stage).
2. Build the image and inspect its layers.
3. Scan with Trivy and read the report.
4. Fix the base image (update or switch to a slimmer base) and rescan.

```bash
docker build -t api:1.0 .
trivy image --exit-code 1 --severity HIGH,CRITICAL api:1.0
# api:1.0 (alpine 3.20)
# Total: 0 (HIGH: 0, CRITICAL: 0)
```

## Validation
- The scan exits non-zero when a HIGH/CRITICAL CVE is present (try an old base image to prove the gate works).
- After the fix, the scan passes with zero HIGH/CRITICAL findings.
- The final image contains no build tools or source code from the build stage.

## Next step
Add the same Trivy command as a step in your CI pipeline so every pull request is gated automatically.
