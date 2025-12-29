# Issue Reporting System Frontend

This is the frontend for the Issue Reporting System built with Next.js, utilizing the App Router feature. The application allows users to report issues, view their submitted issues, and for admins to manage all reported issues.

## Project Structure

```
issue-reporting-frontend
├── app
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   ├── login
│   │   └── page.js
│   ├── register
│   │   └── page.js
│   ├── create-issue
│   │   └── page.js
│   ├── my-issues
│   │   └── page.js
│   └── admin
│       └── issues
│           └── page.js
├── components
│   ├── Header.js
│   ├── DashboardLayout.js
│   ├── IssueCard.js
│   ├── IssueForm.js
│   ├── StatusBadge.js
│   └── ProtectedRoute.js
├── lib
│   └── api.js
├── hooks
│   └── useAuth.js
├── utils
│   └── jwt.js
├── styles
│   └── globals.css
├── .gitignore
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd issue-reporting-frontend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the development server:**
   ```
   npm run dev
   ```

4. **Access the application:**
   Open your browser and navigate to `http://localhost:3000`.

## Features

- User registration and login functionality.
- Create and manage issues.
- View submitted issues for normal users.
- Admin dashboard to manage all issues.
- Protected routes to ensure only authenticated users can access certain pages.

## Technologies Used

- Next.js (latest version)
- Tailwind CSS for styling
- Axios for API requests
- MongoDB for the backend database

## API Endpoints

The frontend communicates with the following backend API endpoints:

- **Authentication:**
  - `POST /auth/register` - Register a new user.
  - `POST /auth/login` - Log in an existing user and receive a JWT token.

- **Issues:**
  - `POST /issues` - Create a new issue (protected).
  - `GET /issues/my` - Retrieve issues submitted by the logged-in user (protected).
  - `GET /issues` - Retrieve all issues (admin only).
  - `PATCH /issues/:id/status` - Update the status of an issue (admin only).

## Contributing

Feel free to submit issues or pull requests to improve the project. 

## License

This project is licensed under the MIT License.