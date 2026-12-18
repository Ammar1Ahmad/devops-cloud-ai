# Linux Fundamentals — Foundations Stage

**Beginner · 24 modules · 56 hours** · Stage 01 of the [DevOps Cloud AI roadmap](README.md) · Live platform: <https://devopscloudai.lovable.app/>

Every DevOps, cloud and SRE path stands on Linux. This stage builds systems fluency first — kernel, shell and network — before containers, Kubernetes or cloud consoles.

## Curriculum

### 1. How Linux works
- Kernel, user space, distributions and the boot process
- systemd, targets/runlevels and service units
- The filesystem hierarchy standard (`/etc`, `/var`, `/proc`, `/sys`, `/home`)

### 2. Shell fluency
- Navigating and inspecting: `pwd`, `ls`, `cd`, `cat`, `less`, `find`, `grep`
- Pipes, redirection, quoting and exit codes
- Text processing with `awk`, `sed`, `sort`, `uniq`, `cut` and `jq`
- Environment variables, aliases, history and shell configuration

### 3. Files, permissions and ownership
- Reading `rwx` permissions for owner, group and others
- `chmod`, `chown`, umask, ACLs and special bits (setuid, sticky)
- Links: hard vs symbolic; inodes explained

### 4. Users, groups and access
- `/etc/passwd`, `/etc/shadow`, `/etc/group`
- Creating users, `sudo` policy and least privilege
- SSH keys, `sshd_config` hardening and bastion/jump-host access

### 5. Processes and system resources
- Processes, threads, signals and job control (`ps`, `top`, `kill`, `nice`)
- CPU, memory, disk and I/O inspection (`free`, `df`, `du`, `iostat`, `vmstat`)
- Logs with `journalctl` and `/var/log`; log rotation

### 6. Networking fundamentals
- TCP/IP, ports, sockets and the client–server model
- DNS resolution, `/etc/hosts`, `dig` and `nslookup`
- Inspecting connections with `ss`, `ip`, `ping`, `curl`, `traceroute`
- Firewalls: `ufw`/`iptables` concepts and security groups in the cloud

### 7. Packages and software management
- `apt`/`dnf`, repositories, dependencies and updates
- Compiling from source vs packages vs containers — when each fits
- Cron and systemd timers for scheduled automation

### 8. Bash scripting for automation
- Variables, conditionals, loops and functions
- Arguments, error handling (`set -euo pipefail`) and logging
- Writing idempotent, testable operational scripts

### 9. Git and GitHub essentials
- Repositories, commits, branches and merges
- Pull requests, code review and protected branches
- Resolving conflicts and recovering from mistakes (`reflog`, `revert`, `reset`)

### 10. Troubleshooting like an engineer
- A repeatable method: observe → hypothesise → test → fix → verify
- "The server is slow / unreachable / out of disk" playbooks
- Reading error messages and logs before changing anything

## Practice labs in this stage

- Create users and groups, then enforce least-privilege sudo
- Harden SSH: key-only auth, no root login, custom port discussion
- Find and fix a full-disk scenario using `df`, `du` and log analysis
- Write a Bash script that backs up a directory with rotation
- Diagnose a broken DNS / port / firewall scenario step by step
- First GitHub workflow: branch, pull request, review, merge

## Where this leads

Foundations unlocks **DevOps Core** (CI/CD) and the **Linux Engineer** path, and underpins every later stage — Docker, Kubernetes, cloud and SRE all assume this fluency.
