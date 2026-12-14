# 🚗 AI-Enabled Smart Parking Marketplace

An intelligent full-stack parking marketplace that connects parking space owners with users looking for convenient parking. The platform enables users to list, discover, and book parking spaces, with AI-powered search assistance and optimized parking availability through Redis caching.

## 📌 Project Overview

Finding available parking in busy areas can be difficult and time-consuming. This application aims to simplify the parking experience by providing a centralized marketplace where parking owners can list their spaces and users can discover and book suitable parking spots.

The platform combines modern web technologies with AI-powered assistance and caching to deliver a responsive and efficient parking experience.

## ✨ Features

### 👤 User Management
- User registration and login.
- Authentication and protected routes.
- User-specific dashboards.
- Secure access to application features.

### 🅿️ Parking Marketplace
- List and manage parking spaces.
- Discover available parking locations.
- View parking space details and availability.
- Search and explore parking options.
- Book available parking spaces.

### 🤖 AI-Powered Parking Assistance
- Integrated Google Gemini API.
- Natural language parking search assistance.
- AI-powered booking guidance.
- Conversational interaction to help users find suitable parking options.

### ⚡ Performance Optimization
- Redis caching for frequently accessed parking availability data.
- Reduced repeated database queries.
- Improved API response performance.
- Efficient handling of frequently requested information.

### 🐳 Containerization
- Docker-based application setup.
- Docker Compose for managing application services.
- Consistent development environment across machines.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | JavaScript runtime |
| Express.js | Backend API development |
| MongoDB | Database |
| Redis | Caching and performance optimization |
| Google Gemini API | AI-powered parking assistance |
| Docker | Application containerization |
| Docker Compose | Multi-container orchestration |
| Git & GitHub | Version control |

## 🏗️ Application Architecture

The application follows a client-server architecture.

```text
             USER
               |
               v
       +---------------+
       | React Frontend|
       +---------------+
               |
          HTTP Requests
               |
               v
       +---------------+
       | Express / Node|
       |  Backend API  |
       +---------------+
          /     |      \
         /      |       \
        v       v        v
   MongoDB    Redis    Gemini API
   Database   Cache    AI Service
```

### Architecture Components

- **Frontend:** React handles the user interface, dashboards, navigation and API integration.
- **Backend:** Node.js and Express.js handle application logic, authentication and API requests.
- **Database:** MongoDB stores application data, including users, parking listings and booking information.
- **Caching:** Redis stores frequently accessed parking availability data to reduce unnecessary database operations.
- **AI Integration:** Google Gemini API supports natural language parking search and booking assistance.
- **Containerization:** Docker and Docker Compose simplify application setup and environment management.

## 📂 Project Structure

The following is a suggested representation. Update it to match the actual repository structure.

```text
Smart-Parking/
│
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── server/                 # Node.js / Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── package.json
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB
- Redis
- Docker and Docker Compose (if using the containerized setup)
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/MdAffan787/Smart-Parking.git

cd Smart-Parking
```

### 2. Configure Environment Variables

Create the required environment files based on the backend and frontend configuration.

Example backend environment variables (use the actual variable names expected by your application):

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
REDIS_URL=your_redis_connection_url
GEMINI_API_KEY=your_gemini_api_key
```

Example frontend configuration:

```env
VITE_API_URL=http://localhost:5000
```

**Note:** These are illustrative examples. Check the existing source code and environment configuration before using them. Your actual variable names and frontend configuration may differ.

Never commit API keys, database credentials, JWT secrets or other sensitive information to GitHub.

### 3. Install Dependencies

Install frontend and backend dependencies separately.

```bash
# Backend
cd server
npm install
```

```bash
# Frontend
cd client
npm install
```

Adjust these directory names if your repository uses a different structure.

### 4. Start the Application

Start the backend using the development script defined in its `package.json`.

```bash
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd client
npm run dev
```

Use the actual scripts configured in your project if they differ.

### 5. Docker Setup

If your Docker Compose configuration includes all required services, you can start the application using:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

Refer to your Docker Compose configuration for the actual exposed ports and service requirements.

## 🧪 Testing

The application should be verified across its major workflows.

| Test Area | What to Verify |
|---|---|
| Authentication | Registration and login |
| Protected Routes | Unauthorized access prevention |
| Parking Listings | Create, view, update and delete |
| Parking Search | Search and availability results |
| Booking | Successful booking workflow |
| MongoDB | Data creation and retrieval |
| Redis | Cache retrieval and invalidation |
| Gemini AI | AI assistance and error handling |
| Docker | Successful container startup |

Testing results should be documented after running the tests. Do not treat this checklist as proof that all tests have passed.

## 🔐 Security Considerations

- Keep API credentials in environment variables.
- Protect authenticated application routes.
- Validate incoming API requests.
- Handle backend errors appropriately.
- Avoid exposing sensitive information in API responses.
- Configure appropriate access controls for application resources.

## 🚀 Future Improvements

- Real-time parking availability updates.
- Map-based parking discovery.
- Online payment integration.
- Booking history and analytics.
- Parking owner analytics dashboard.
- Enhanced AI-powered recommendations.
- Automated backend and frontend testing.
- Cloud deployment and monitoring.

## 🤖 AI Development Experience – Code0

Code0 VS Code Extension is being used as an AI-assisted development tool during the assessment preparation and improvement process.

The following activities will be documented based on actual Code0 usage.

| No. | Development Activity | Verification |
|---|---|---|
| 1 | Existing project architecture review | Independently inspect the project structure and dependencies |
| 2 | Backend API review and validation improvements | Verify API behavior using actual requests |
| 3 | React component review and refactoring | Run the frontend and verify component behavior |
| 4 | Debugging and error handling improvements | Reproduce and test the relevant errors |
| 5 | Test case generation and review | Execute tests and inspect their results |

**Note:** These are planned activities, not claims of completed work. Update this section with the actual Code0 prompts, changes, verification steps and outcomes after completing them.

### Code0 Extension

[Code0 – VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0)

## 👨‍💻 Developer

**Md Affan**

GitHub: [MdAffan787](https://github.com/MdAffan787)

Project Repository: [AI-Enabled Smart Parking Marketplace](https://github.com/MdAffan787/Smart-Parking)

## 📄 License

Add the appropriate license information if a license has been selected for this project.

---

**Built with React, Node.js, Express.js and MongoDB.**
