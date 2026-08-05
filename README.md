#  Bulk Email Sender

A modern **Bulk Email Sender** web application built using **SvelteKit** for the frontend and **Hono** for the backend. The application allows users to configure SMTP servers, upload recipient lists, compose rich HTML emails, schedule campaigns, send bulk emails with attachments, and monitor delivery reports through a modern dashboard.

---

#  Features

###  Authentication

* Secure user registration and login
* Session-based authentication
* Protected application routes

###  SMTP Configuration

* Add multiple SMTP configurations
* Test SMTP connection before saving
* Gmail, Outlook and custom SMTP support

###  Email Composer

* Rich text editor (Quill)
* HTML email support
* Email preview
* File attachment support
* CSV recipient upload
* Batch email sending

###  Email Scheduling

* Schedule campaigns for future delivery
* View scheduled campaigns
* Cancel scheduled jobs

###  Dashboard

* Welcome dashboard
* Email statistics
* SMTP status
* Reports summary
* Quick navigation cards

###  Reports

* Delivery history
* Success / Failed statistics
* Export reports as CSV
* Export reports as JSON
* Clear reports

###  Modern UI

* Fully responsive design
* Mobile friendly
* Modern card layout
* Gradient theme
* Interactive dashboard

---

# 🛠 Tech Stack

## Frontend

* SvelteKit
* TypeScript
* Vite
* Quill Editor
* PapaParse
* Axios

## Backend

* Hono
* Node.js
* SQLite
* Nodemailer
* Argon2

---

#  Project Structure

```text
Bulk Email Sender
│
├── frontend
│   ├── src
│   ├── routes
│   ├── lib
│   └── package.json
│
├── src
│   ├── routes
│   ├── services
│   ├── middleware
│   └── package.json
│
└── README.md
```

---

## Screenshots

### Login
![Login](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Send Email
![Send Email](screenshots/send-email.png)

### Reports 
![Reports](screenshots/report.png)

### Scheduled
![Scheduled](screenshots/scheduled-email.png)

### SMTP
![SMTP](screenshots/smtp.png)





#  Installation

## Clone Repository

```bash
git clone <repository-url>
cd Bulk-Email-Sender
```

---

## Backend Setup

```bash
npm install
npm run dev
```

Backend runs on

```text
http://localhost:3000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```text
http://localhost:5173
```

---

#  API Endpoints

## Authentication

| Method | Endpoint       |
| ------ | -------------- |
| POST   | /auth/register |
| POST   | /auth/login    |
| POST   | /auth/logout   |
| GET    | /auth/me       |

---

## SMTP

| Method | Endpoint   |
| ------ | ---------- |
| GET    | /smtp      |
| POST   | /smtp      |
| POST   | /smtp/test |

---

## Email

| Method | Endpoint |
| ------ | -------- |
| POST   | /send    |

---

## Reports

| Method | Endpoint            |
| ------ | ------------------- |
| GET    | /report             |
| GET    | /report/export/csv  |
| GET    | /report/export/json |
| DELETE | /report/clear       |

---

## Scheduled Jobs

| Method | Endpoint            |
| ------ | ------------------- |
| GET    | /scheduled-jobs     |
| DELETE | /scheduled-jobs/:id |

---

# 📱 Application Screens

* Login Page
* Dashboard
* SMTP Configuration
* Send Email
* Scheduled Jobs
* Reports

---

# ✨ Highlights

* Secure authentication
* Responsive design
* Rich text email editor
* SMTP testing
* Email scheduling
* CSV upload
* Batch email sending
* Delivery reports
* Export reports
* Modern dashboard

---

# 👨‍💻 Developed By

**Saurabh Shukla**

---

# 📄 Assignment

This project is developed as part of the **SvelteKit Frontend Migration Assignment**, where the existing vanilla HTML/CSS/JavaScript frontend was migrated to a modern SvelteKit application while preserving the Hono backend functionality and enhancing the overall user experience.
