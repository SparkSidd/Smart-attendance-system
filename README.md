# ⚡ Smart Attendance System — Interactive Role-Based Academic Management Platform

<div align="center">

[![React](https://img.shields.io/badge/React-18.3-61DAFB.svg?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF.svg?style=for-the-badge&logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.0-0055FF.svg?style=for-the-badge&logo=framer)](https://framer.com/motion)
[![License](https://img.shields.io/badge/License-MIT-purple.svg?style=for-the-badge)](LICENSE)
[![Author](https://img.shields.io/badge/Author-SparkSidd-orange.svg?style=for-the-badge&logo=github)](https://github.com/SparkSidd)

**Modern, Gamified, Multi-Role Attendance Management & Academic Engagement Portal.**  
*Ideated & Built in a Rapid 2-Hour Design Sprint · Role-Guarded Dashboards (Student, Faculty, Admin)*

[Executive Summary](#-executive-summary) • [Core Capabilities](#-core-capabilities) • [Architecture](#-architecture--routing-guard) • [Quick Start](#-quick-start)

</div>

---

## 📌 Executive Summary

Designed and implemented in a **high-intensity 2-hour design hackathon**, the **Smart Attendance System** addresses chronic student attendance disengagement through gamified incentives, role-tailored dashboards, and seamless attendance verification.

The platform includes full authentication routing guards, distinct student/instructor portals, visual absence notifications, and low-friction mobile check-in flows.

---

## 🚀 Core Capabilities

- **🎮 Gamified Attendance Tracking**: Streak tracking, punctuality milestones, and visual achievement badges to incentivize class participation.
- **🛡️ Role-Guarded Access Architecture**: Granular authentication barriers separating Student self-service portals from Teacher grade/attendance registers.
- **📊 Real-Time Absence Risk Analytics**: Automatically highlights students approaching institutional mandatory attendance thresholds (e.g., `< 75%`).
- **📱 Fluid Micro-Interactions**: Built using Framer Motion and Tailwind CSS for smooth feedback and zero layout shift.

---

## 🏗️ Architecture & Routing Guard

```mermaid
graph TD
    User([User Ingestion]) --> AuthGuard{Role Verification Guard}
    AuthGuard -->|Role: Student| StudentPortal[Student Dashboard: Streak Counter, Metrics, Class Feed]
    AuthGuard -->|Role: Faculty| FacultyPortal[Instructor Dashboard: Bulk Attendance, Class Analytics]
    AuthGuard -->|Unauthenticated| Login[Sign In / Session Gate]
```

---

## ⚡ Quick Start

```bash
# 1. Navigate to frontend root
cd "SIGIL(ecm)"

# 2. Install dependencies
npm install

# 3. Start local development environment
npm run dev
```

Visit `http://localhost:5173` to explore the role-based portals.

---

## 📄 License
This project is open-source under the MIT License.
