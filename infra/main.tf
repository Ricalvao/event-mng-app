provider "google" {
  project     = var.project_id
  region      = var.region
  zone        = var.zone
  credentials = file("agisitproject-9f9606e594df.json")
}

data "google_service_account" "agisit-pusher" {
  account_id = "agisit-pusher"
}

resource "google_project_iam_member" "grant_artifact_reader" {
  project = var.project_id
  role    = "roles/artifactregistry.reader"
  member  = "serviceAccount:${data.google_service_account.agisit-pusher.email}"
}

resource "google_compute_instance" "agisit_vm" {
  name         = "agisit-vm"
  machine_type = "e2-standard-2"
  zone         = var.zone

  allow_stopping_for_update = true

  tags = ["http-server", "https-server"]

  boot_disk {
    initialize_params {
      image = "ubuntu-2204-lts"
    }
  }

  network_interface {
    network = "default"
    access_config {}
  }

  service_account {
    email  = data.google_service_account.agisit-pusher.email
    scopes = ["https://www.googleapis.com/auth/cloud-platform"]
  }

  metadata = {
    ssh-keys = "ubuntu:${file("~/.ssh/id_rsa.pub")}"
  }

  provisioner "local-exec" {
    command = "echo '${self.network_interface.0.access_config.0.nat_ip}' > vm_ip.txt"
  }
}

resource "google_compute_firewall" "allow_http_https" {
  name    = "allow-http-https"
  network = "default"

  allow {
    protocol = "tcp"
    ports    = ["80", "443", "22"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags   = ["http-server", "https-server"]
}

output "vm_ip" {
  value = google_compute_instance.agisit_vm.network_interface[0].access_config[0].nat_ip
}
