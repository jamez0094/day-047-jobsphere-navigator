# JobSphere Navigator

JobSphere Navigator is a full-stack web application designed to help users track their job applications. It provides a simple and intuitive interface to add, view, update, and delete job application records, making the job search process more organized and manageable.

## Features

*   **Add New Applications**: Easily add new job applications with details like company, position, application date, status, job link, and notes.
*   **View All Applications**: See a comprehensive list of all your tracked job applications.
*   **Filter and Search**: Quickly find applications by searching across company names or positions, or by filtering based on their current status.
*   **Update Status**: Update the status of an application (e.g., Applied, Interviewing, Offer, Rejected) as you progress through the hiring process.
*   **Edit & Delete**: Modify existing application details or remove applications that are no longer relevant.
*   **Responsive Design**: A clean and responsive user interface built with Tailwind CSS.

## Tech Stack

**Frontend:**
*   React.js
*   Tailwind CSS
*   Axios for API communication

**Backend:**
*   Node.js
*   Express.js
*   `uuid` for unique ID generation
*   Simple file-based persistence (`db.json`) for job data

## How to Run Locally

Follow these steps to get JobSphere Navigator up and running on your local machine.

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed.

*   [Node.js](https://nodejs.org/)
*   [npm](https://www.npmjs.com/)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd job-sphere-navigator
```

### 2. Setup Backend

Navigate into the `server` directory and install dependencies, then start the server.

```bash
cd server
npm install
npm start
# The backend server will run on http://localhost:5000
```

### 3. Setup Frontend

Open a new terminal, navigate back to the project root, then into the main directory and install frontend dependencies, then start the React development server.

```bash
cd ..
npm install
npm start
# The frontend application will open in your browser, typically at http://localhost:3000
```

Once both the backend and frontend servers are running, you can access the application in your web browser.