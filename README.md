# VoteSecure

### Secure Online Polling and Anonymous Voting System

VoteSecure is a web-based online polling and voting application
designed to provide controlled voter registration, secure poll
management, anonymous ballot storage and transparent participation
analytics.

## Features

- Voter registration and manual admin approval.
- Secure authentication and role-based authorization.
- Admin and voter dashboards.
- Poll creation and management.
- Candidate management.
- Poll-specific voter eligibility.
- One-vote-per-voter enforcement.
- Logical separation of participation and anonymous ballots.
- Participation analytics.
- Aggregate voting results.
- Automatic poll closure.
- Administrative audit logs.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- Prisma ORM
- REST APIs
- JWT
- bcrypt
- Zod

### Database
- MySQL

## Project Structure

VoteSecure/
├── frontend/
├── backend/
├── docs/
├── .gitignore
└── README.md

## Documentation

Project documentation is available inside the `docs/` directory.

## Project Status

Currently in the initial development preparation stage.

## Important Security Note

The application aims to separate voter participation records
from anonymous ballot records. Logical separation alone does not
guarantee cryptographic anonymity or election-grade security.

## Version

1.0.0