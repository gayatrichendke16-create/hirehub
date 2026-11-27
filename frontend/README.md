# 🚀 HireHub - Modern Full-Stack Job Portal

HireHub is a feature-rich, full-stack job portal web application built with a sleek SaaS dark-mode aesthetic. It seamlessly connects job seekers with recruiters, featuring real-time search, dynamic salary insights, interactive application tracking, and live chat functionality.

---

## 🛠️ Tech Stack

* **Frontend:** React.js, Vite, Axios, Custom CSS (SaaS UI Theme)
* **Backend:** Spring Boot, Spring Data JPA, REST APIs
* **Database:** PostgreSQL
* **Version Control:** Git & GitHub

---

## ✨ Key Features

* **🎨 Sleek SaaS UI/UX:** Built with a modern dark-mode interface, multi-color accent cards, and personalized user profile integration (`gayatri.jpg`).
* **🔍 Smart Job Discovery:** Real-time job title search and intelligent location filters.
* **💰 Dynamic Salary Package Integration:** Clear compensation display for every job listing.
* **📝 Full CRUD Operations:** Add, view, manage, and delete job postings seamlessly.
* **📊 Interactive Application Status Tracker:** Track applied jobs and application progress in real-time.
* **💬 Live Recruiter Chat:** Built-in messaging interface for direct communication with recruiters.

---

## ⚙️ Architectural Flow

1. **Frontend (React/Vite):** Acts as the user interface where users can search jobs, view details, update profiles, and manage applications. It communicates securely with the backend via **Axios**.
2. **Backend (Spring Boot):** Handles RESTful API endpoints, business logic, exception handling (`ResourceNotFoundException`), and database transactions.
3. **Database (PostgreSQL):** Securely stores user credentials, job listings, applications, and chat messages using Spring Data JPA repositories.

---

## 📌 Getting Started Locally

### Prerequisites
* Node.js & npm installed
* Java JDK (17+) installed
* PostgreSQL database configured

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/gayatrichendke16-create/hirehub.git
cd hirehub
\`\`\`

### 2. Run the Backend (Spring Boot)
Navigate to the backend folder, configure your `application.properties` with your PostgreSQL credentials, and run:
\`\`\`bash
mvn spring-boot:run
\`\`\`

### 3. Run the Frontend (React)
Navigate to the frontend folder, install dependencies, and start the development server:
\`\`jon
cd frontend
npm install
npm run dev
\`\`\`

---

## 👩‍💻 Author
Developed with dedication by **Gayatri** for academic presentation and professional portfolio demonstration.