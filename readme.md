Smart Device Management Backend

A backend system for a simplified Smart Device Management Platform where users can register, authenticate, and manage their smart devices. The backend provides APIs for user management, device management, and data analytics.

###Features

User registration and authentication (JWT)

Device management: register, list, update, delete, heartbeat

Data logging: create logs, fetch latest logs

Analytics: aggregated usage over time

Clean architecture with controllers, services, models

Validation using Joi

MongoDB integration

rate limiting, background job for device auto-deactivation

###Setup Instructions

Clone the repository

git clone <your-repo-url>
cd <project-folder>


Install dependencies

npm install


###Environment variables

Create a .env file in the root:

PORT=5000
JWT_SECRET=dlfhlkdfjldfwk&^*&*&TYUFJHGHKL
MONGO_URI=mongodb+srv://akshat:Akshat%401410@cluster0.16mlu.mongodb.net/device-manager-test


Start the server

npm run dev   # for development with nodemon
npm start     # for production


The server will start at http://localhost:5000.

### Assumptions

Only authenticated users can access devices/logs.

Each device belongs to a single user.

Device value in logs is always numeric.

Default log limit is 10 if not specified.

Usage range defaults to last 24 hours.

MongoDB is used as the database.
