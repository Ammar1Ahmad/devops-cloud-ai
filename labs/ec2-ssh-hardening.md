# Lab: Deploy an EC2 Instance and Harden SSH

**Beginner · Cloud Engineering** · Live version: <https://devopscloudai.lovable.app/labs>

## Objective
Launch an EC2 instance in a private subnet and reach it only through a bastion host, with key-based SSH authentication only. This is the access pattern used for production servers that must never be directly exposed to the internet.

## Prerequisites
- AWS account
- IAM user/role with EC2 and VPC access
- Local SSH key pair

## Steps
1. Create a VPC with public and private subnets.
2. Launch the instance into the private subnet.
3. Attach a security group allowing SSH only from the bastion.
4. Disable password authentication in `sshd_config`.
5. Validate access through the bastion.

```bash
aws ec2 run-instances --image-id ami-0c1234567890 \
  --instance-type t3.micro --subnet-id subnet-0ab12 \
  --security-group-ids sg-09f4 --key-name devops-lab

ssh -J bastion ec2-user@10.0.2.15 'uname -sr'
# Linux 6.1.0-aws
```

## Validation
- Direct SSH to the instance from your machine fails (no public route).
- SSH through the bastion with your key succeeds.
- Password login is refused: `Permission denied (publickey)`.

## Clean-up
Terminate the instance and bastion, then delete the VPC resources you created for the lab.
