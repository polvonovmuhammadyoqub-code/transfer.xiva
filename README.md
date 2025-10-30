# transfer.xiva

## Overview
Transfer.xiva is a travel and transportation marketplace focused on providing a user-driven platform for booking and listing transfers in Khiva, Uzbekistan. The application allows users to easily find, book, and manage transfer services, enhancing their travel experience in the region.

## Project Structure
The project is divided into two main parts: the frontend and the backend.

### Frontend
The frontend is built using Next.js and TypeScript, providing a responsive and dynamic user interface. Key components include:
- **Pages**: The main entry point and listing details.
- **Components**: Reusable UI components such as headers, footers, and transfer cards.
- **Hooks**: Custom hooks for managing state and API interactions.
- **Localization**: Support for multiple languages, including Uzbek and English.

### Backend
The backend is built using Node.js and Express, serving as the API for the application. Key components include:
- **Controllers**: Handle API requests related to transfers and users.
- **Routes**: Define the API endpoints.
- **Services**: Contain business logic for managing transfers.
- **Database**: Uses Prisma for database schema and interactions.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn
- Docker (for containerized deployment)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd transfer.xiva
   ```

2. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```

3. Install backend dependencies:
   ```
   cd ../backend
   npm install
   ```

### Running the Application
To run the application locally, you can use the following commands:

#### Frontend
1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Start the development server:
   ```
   npm run dev
   ```

#### Backend
1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Start the backend server:
   ```
   npm run start
   ```

### Docker Deployment
To run the application using Docker, you can use the provided `docker-compose.yml` file:
```
cd infra
docker-compose up --build
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.