# Whaticket SaaS 💳

> Infraestrutura SaaS multi-tenant para Whaticket · Multi-tenant SaaS infrastructure for Whaticket

---

## 🇧🇷 Português

Infraestrutura completa para implantação de **Whaticket** em ambiente **multi-tenant SaaS**, com deploy automatizado em VPS. Distribui múltiplas instâncias de Whaticket para diferentes clientes com isolamento e gestão centralizada.

### ✨ Funcionalidades
- Deploy automatizado em VPS (Ubuntu/Debian)
- Ambiente multi-tenant com isolamento
- Gestão central de instâncias
- Scripts de automação para atualizações
- Monitoramento de saúde das instâncias

### 🛠 Stack
- **Deploy:** Shell Script, Docker
- **SO:** Ubuntu 20.04+, Debian 11+
- **Reverse Proxy:** Nginx
- **Banco:** MySQL/MariaDB
- **WhatsApp:** API oficial / Gateway

### 🚀 Instalação
```bash
# Ubuntu 20.04 / Debian 11
apt update && apt upgrade -y
apt install sudo git -y
rm -rf Whaticket-Saas
git clone https://github.com/KaduSR/Whaticket-Saas.git
cd Whaticket-Saas
chmod +x ./automatizaai
./automatizaai
```

### 📋 Pré-requisitos
- VPS com Ubuntu 20.04+ ou Debian 11+
- Acesso root ou sudo
- Conta na WhatsApp Business API ou gateway

---

## 🇺🇸 English

Complete infrastructure for deploying **Whaticket** in a **multi-tenant SaaS** environment, with automated VPS deployment. Distributes multiple Whaticket instances for different clients with isolation and centralized management.

### ✨ Features
- Automated VPS deployment (Ubuntu/Debian)
- Multi-tenant environment with isolation
- Central instance management
- Automation scripts for updates
- Instance health monitoring

### 🛠 Stack
- **Deploy:** Shell Script, Docker
- **OS:** Ubuntu 20.04+, Debian 11+
- **Reverse Proxy:** Nginx
- **Database:** MySQL/MariaDB
- **WhatsApp:** Official API / Gateway

### 🚀 Installation
```bash
# Ubuntu 20.04 / Debian 11
apt update && apt upgrade -y
apt install sudo git -y
rm -rf Whaticket-Saas
git clone https://github.com/KaduSR/Whaticket-Saas.git
cd Whaticket-Saas
chmod +x ./automatizaai
./automatizaai
```

### 📋 Requirements
- VPS with Ubuntu 20.04+ or Debian 11+
- Root or sudo access
- WhatsApp Business API account or gateway

---

<div align="center">

[![Shell](https://img.shields.io/badge/Shell-Script-ECECEC?style=for-the-badge&logo=terminal&logoColor=black)](https://www.shellscript.sh/)
[![Docker](https://img.shields.io/badge/Docker-2579C2?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Ubuntu](https://img.shields.io/badge/Ubuntu-20.04-E9762B?style=for-the-badge&logo=ubuntu&logoColor=white)](https://ubuntu.com/)
[![Debian](https://img.shields.io/badge/Debian-11-87CFAD?style=for-the-badge&logo=debian&logoColor=white)](https://www.debian.org/)
[![Nginx](https://img.shields.io/badge/Nginx-1.24-009639?style=for-the-badge&logo=nginx&logoColor=white)](https://nginx.org/)

</div>

---

📞 **Support:** KaduSR
