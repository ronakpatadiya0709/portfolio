# Developer Portfolio & Admin Dashboard

A modern, high-performance developer portfolio built with Next.js 14+, fully customized with a secure Admin Dashboard for managing content.

## Features

- **Public Portfolio**: Responsive, beautiful design showcasing projects, experience, and blog posts.
- **Admin Dashboard**: Secure area to manage all content (CRUD for Projects, Experience, Blogs).
- **Authentication**: Secure login using NextAuth.js (v5 Beta) with Admin-only access.
- **Database**: MongoDB integration for persistent data storage.
- **Tech Stack**: Next.js, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion.

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Database (Local or Atlas)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Setup:**
    Create a `.env` file in the root directory and add the following variables:

    ```env
    MONGODB_URI=your_mongodb_connection_string
    AUTH_SECRET=generate_openssl_random_string   # openssl rand -base64 32
    ADMIN_EMAIL=your_email@example.com
    ADMIN_PASSWORD=your_secure_password
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) to view the portfolio.
    Navigate to [http://localhost:3000/admin](http://localhost:3000/admin) to access the dashboard.

## Deployment

This project is optimized for deployment on Vercel.

1.  Push your code to a GitHub repository.
2.  Import the project into Vercel.
3.  Add the Environment Variables (MONGODB_URI, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD) in the Vercel Project Settings.
4.  Deploy!

