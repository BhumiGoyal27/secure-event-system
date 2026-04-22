💻 Secure Event Management System

A full-stack secure event-driven system built using Spring Boot, React, and RabbitMQ, implementing JWT-based authentication and real-time processing flow visualization.

Features: 
🔐 JWT Authentication & Authorization,
👤 User Registration & Login,
📊 Interactive Dashboard (React),
⚡ Event-driven architecture using RabbitMQ,
🧾 Real-time logs visualization,
🗑️ User management (Create/Delete),
🔒 Protected APIs with Spring Security

🏗️ Tech Stack

Frontend:
React (Vite),
CSS,
Framer Motion,

Backend:
Spring Boot,
Spring Security,
JWT Authentication,
REST APIs,
Messaging,
RabbitMQ.
Database,
MySQL / H2,

📂 Project Structure
secure-event-system/
 ├── backend/     # Spring Boot backend
 ├── frontend/    # React frontend
 
⚙️ How to Run

🔹 Backend: 
cd backend
mvn spring-boot:run
🔹 Frontend: 
cd frontend
npm install
npm run dev

🔐 Authentication Flow
User logs in → /auth/login
Backend returns JWT token
Token stored in frontend
All API calls include:
Authorization: Bearer <token>


🎯 Key Highlights
End-to-end JWT security implementation,
Full-stack integration,
Real-time event simulation,
Clean modular architecture

📌 Future Improvements
Role-based access control,
Token expiration handling,
Docker deployment,
Kafka integration

👩‍💻 Author

Bhumi Goyal
