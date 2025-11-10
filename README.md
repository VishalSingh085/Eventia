<<<<<<< HEAD
🌟 Eventia – On-Demand Home Cooked Food & Event Booking Platform

🎯 Project Aim

Eventia connects home cooks, food lovers, and event organizers on a single platform.
Users can discover, book, and attend events, while organizers can create and manage events seamlessly.

Problems Solved:

Home cooks struggle to reach potential customers.

Users have difficulty discovering unique local food events.

Event organizers need a simple platform to manage bookings and attendance.

📝 Overview

Eventia is a full-stack MERN application:

Layer	Technology
Frontend	React, TailwindCSS, Axios, React Router, Lucide Icons
Backend	Node.js, Express.js, MongoDB, Mongoose
Authentication	JWT (JSON Web Tokens)
Testing	Jest, Supertest
Environment	dotenv

Core functionalities:

User authentication (Guest/User/Organizer/Admin)

Event creation, booking, and management.

Admin panel for approvals.

⚡ Features
Role	Features
Guest	Browse upcoming events, View event details
User	Register/Login, Book/Cancel events, Add to favorites, View own bookings
Organizer	Create/Update/Delete events, Manage bookings, View statistics
Admin	Approve/Reject events, View all users, organizers, and events

🚀 Getting Started
1️⃣ Clone Repository
git clone https://github.com/<your-username>/Eventia.git
cd Eventia

2️⃣ Backend Setup
cd server
npm install


Environment Variables (server/.env):

PORT=3000
MONGO_URI=<your-mongodb-uri>
MONGO_URI_TEST=<your-mongodb-test-uri>
JWT_SECRET=<your-jwt-secret>


Run Backend in Development Mode:

npm run dev


Run Backend Tests:

npm test


Backend server runs on: http://localhost:3000

3️⃣ Frontend Setup
cd client
npm install

Environment Variables (client/.env):

VITE_API_URL=http://localhost:3000

Run Frontend: npm run dev


Frontend runs on: http://localhost:5173
 (Vite default port)

🎉 Usage

Guest: Browse events without login.

Register/Login as User, Organizer, or Admin for full features.

Organizers can create and manage events.

Users can book events and cancel events.

Admin can manage all users, organizers, and events.

🛠️ Tech Stack

Frontend: React, TailwindCSS, React Router, Axios, Lucide Icons

Backend: Node.js, Express.js, MongoDB, Mongoose

Authentication: JWT (JSON Web Tokens)

Testing: Jest, Supertest

Environment Management: dotenv

✅ License

This project is licensed under the MIT License.
=======
# Eventia
>>>>>>> 64cd8a22bc63da8547b56347e16d323d80851cb2
