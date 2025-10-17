# DevTrackr

A full-stack productivity tracker built with **Django REST**, **React**, **PostgreSQL**, and **AWS**.

## Features
- Create, update, and delete tasks
- JWT Authentication (login/register)
- PostgreSQL database
- Dockerized frontend and backend
- Deployed to AWS

## Tech Stack
- **Backend:** Django + DRF
- **Frontend:** React
- **Database:** PostgreSQL
- **Auth:** JWT
- **Deployment:** Docker, AWS EC2/S3/RDS

---

### Setup (for later reference)

```bash
# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Start Django project
django-admin startproject backend .
