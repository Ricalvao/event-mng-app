# Event Management Microservices App — AGISIT Capstone Project

This project showcases a microservices-based, containerized web application deployed on **Google Cloud Platform (GCP)** using **Terraform** and **Ansible**. It demonstrates an Infrastructure as Code (IaC) pipeline for provisioning, configuration, and deployment.

The application is an event management system, with answers functionality relating events to users. This application was built with potential future use by TUIST in mind.

---

## Functionality
This web application allows members of an organization to manage and RSVP to events in a structured and intuitive interface.

### Key Features

- Event Creation: Managers can create events and view summary statistics.
- RSVP System: Members can respond to events with attendance statuses, even on behalf of others.
- Calendar View: All events are shown in a full-screen calendar with interactive modals.
- Answer Summary: Each event includes a breakdown of responses categorized by member information.

---

## Architecture Overview

```
Frontend (React)
    │
    ├──> event-service (Node.js/Express)
    ├──> member-service (Node.js/Express)
    └──> answer-service (Node.js/Express)
          │
      PostgreSQL (Shared Database)
```

---

## Deployment Instructions

### Prerequisites

- Google Cloud Platform project with billing enabled
- `gcloud`, `terraform`, `ansible`, and `docker` installed
- SSH key pair (`id_rsa`, `id_rsa.pub`)
- GCP key with roles for creating VM instances, assign SAs to VMs and assign IAM roles at the project level, ie: `compute.admin` and `resourcemanager.projectIamAdmin`

---

### Step-by-Step Guide

#### 1. Authenticate with GCP

```bash
gcloud auth login
gcloud config set project [PROJECT_ID]
```

#### 2. Create Service Account and Download Key

```bash
gcloud iam service-accounts create agisit-puller   --display-name="Artifact Registry Reader"

gcloud projects add-iam-policy-binding [PROJECT_ID] \
  --member="serviceAccount:agisit-puller@[PROJECT_ID].iam.gserviceaccount.com" \
  --role="roles/artifactregistry.reader"

gcloud iam service-accounts keys create key.json \
  --iam-account=agisit-puller@[PROJECT_ID].iam.gserviceaccount.com
```

#### 3. Create Artifact Registry

```bash
gcloud artifacts repositories create agisit-registry \
  --repository-format=docker \
  --location=europe-west1 \
  --description="Docker registry for AGISIT app"
```

#### 4. Build & Push Docker Images

```bash
gcloud auth configure-docker europe-west1-docker.pkg.dev

docker build -t europe-west1-docker.pkg.dev/[PROJECT_ID]/agisit-registry/event-service ./event-service
docker push europe-west1-docker.pkg.dev/[PROJECT_ID]/agisit-registry/event-service

# Repeat for member-service, answer-service, frontend
```

#### 5. Update Terraform Variables

In `infra/terraform.tfvars`:

```hcl
project_id     = "[PROJECT_ID]"
```

#### 6. Run Terraform

```bash
cd infra/
terraform init
terraform apply
```

#### 7. Configure Ansible Inventory

In `ansible/inventory.ini`:

```ini
[vm]
[EXTERNAL_VM_IP] ansible_user=ubuntu ansible_ssh_private_key_file=~/.ssh/id_rsa
```

#### 8. Update Group Vars

In `ansible/files/docker-compose.yml`:

```bash
image: europe-west1-docker.pkg.dev/[PROJECT_ID]/agisit-registry/event-service:latest

# Repeat for member-service, answer-service, frontend
```

#### 9. Deploy with Ansible

```bash
cd ansible/
ansible-playbook -i inventory.ini ansible-setup-vm.yml
ansible-playbook -i inventory.ini ansible-deploy-app.yml
```

#### 10. Shutdown (Optional)

```bash
ansible-playbook -i inventory.ini ansible-shutdown.yml
cd ../infra
terraform destroy
```

---

## Access the App

Once deployed:

```
http://[EXTERNAL_VM_IP]
```

---

## Project Structure

```
project-root/
├── infra/            # Terraform IaC for provisioning
├── ansible/          # Ansible playbooks and inventory
├── app/
├───── event-service/    # Microservice for events
├───── member-service/   # Microservice for members
├───── answer-service/   # Microservice for answers
├───── frontend/         # React frontend app
└── README.md         # This file
```

---

## Built With

- **Terraform** — Provisioning and Infrastructure as Code
- **Ansible** — Server setup and application deployment
- **Docker** — Containerization of services
- **Google Cloud Platform** — Hosting the solution