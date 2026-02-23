# Zeller Customer Frontend Challenge

A React application that displays and filters Zeller customers by user type (Admin/Manager). Built with modern technologies including TypeScript, Vite, Apollo Client, and Tailwind CSS.

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2-06B6D4?logo=tailwindcss)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Environment Configuration](#-environment-configuration)
- [Testing](#-testing)
- [Architecture](#-architecture)

## ✨ Features

- **Customer List Display**: View all Zeller customers fetched from AWS AppSync GraphQL API
- **Role-based Filtering**: Filter customers by role (Admin/Manager) using interactive radio cards
- **Responsive Design**: Clean, modern UI built with Tailwind CSS
- **Type Safety**: Full TypeScript support throughout the codebase
- **Comprehensive Testing**: Unit tests with Vitest and React Testing Library

## 🛠 Tech Stack

| Category             | Technology                    |
| -------------------- | ----------------------------- |
| **Framework**        | React 19                      |
| **Language**         | TypeScript 5.9                |
| **Build Tool**       | Vite 7                        |
| **Styling**          | Tailwind CSS 4                |
| **State Management** | Apollo Client 4               |
| **API**              | GraphQL (AWS AppSync)         |
| **Testing**          | Vitest, React Testing Library |
| **Linting**          | ESLint 9                      |
| **Package Manager**  | Yarn                          |

## 📁 Project Structure

```
src/
├── __tests__/               # Test files and utilities
│   ├── components/          # Component tests
│   │   ├── common/          # Common component tests
│   │   └── customer/        # Customer component tests
│   ├── mocks/               # Apollo and data mocks
│   ├── pages/               # Page tests
│   └── setup.ts             # Test setup configuration
├── assets/                  # Static assets
├── components/
│   ├── common/              # Reusable UI components
│   │   ├── Avatar.tsx       # User avatar component
│   │   ├── Divider.tsx      # Horizontal divider
│   │   ├── RadioCard.tsx    # Radio button card
│   │   ├── RadioCardGroup.tsx # Radio card group container
│   │   ├── RadioGroup.tsx   # Basic radio group
│   │   └── Spinner.tsx      # Loading spinner
│   └── customer/            # Customer-specific components
│       ├── CustomerCard.tsx # Individual customer card
│       └── CustomerList.tsx # Customer list container
├── config/
│   └── aws.ts               # AWS AppSync configuration
├── graphql/
│   ├── apollo/
│   │   └── client.ts        # Apollo Client setup
│   └── queries/
│       └── customers.ts     # Customer GraphQL queries
├── pages/
│   └── Customers.tsx        # Main customers page
├── types/
│   └── customerQuery.ts     # TypeScript type definitions
├── App.tsx                  # Root application component
├── main.tsx                 # Application entry point
└── index.css                # Global styles
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **Yarn** >= 1.22.x

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd zeller-customer-fe-challenge
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

4. **Configure your API key**

   Edit `.env.local` and add your AWS AppSync API key:

   ```
   VITE_GRAPHQL_API_KEY=your-actual-api-key-here
   ```

5. **Start the development server**

   ```bash
   yarn dev
   ```

6. **Open the application**

   Navigate to [http://localhost:5173](http://localhost:5173) in your browser.

## 📜 Available Scripts

| Command              | Description                              |
| -------------------- | ---------------------------------------- |
| `yarn dev`           | Start development server with hot reload |
| `yarn build`         | Type-check and build for production      |
| `yarn preview`       | Preview production build locally         |
| `yarn lint`          | Run ESLint to check code quality         |
| `yarn test`          | Run tests in watch mode                  |
| `yarn test:run`      | Run tests once                           |
| `yarn test:coverage` | Run tests with coverage report           |
| `yarn test:ui`       | Run tests with Vitest UI                 |

## ⚙️ Environment Configuration

This project uses Vite's environment variable system. All client-side variables must be prefixed with `VITE_`.

### Environment Files

| File              | Purpose                            |
| ----------------- | ---------------------------------- |
| `.env`            | Default values (committed to repo) |
| `.env.local`      | Local overrides (git-ignored)      |
| `.env.production` | Production-specific values         |
| `.env.example`    | Template for required variables    |

### Required Variables

| Variable               | Description                            |
| ---------------------- | -------------------------------------- |
| `VITE_GRAPHQL_API_KEY` | AWS AppSync API key for authentication |

### Usage in Code

```typescript
// Access via import.meta.env
const apiKey = import.meta.env.VITE_GRAPHQL_API_KEY;

// Or use the AWS config
import awsconfig from "./config/aws";
console.log(awsconfig.aws_appsync_apiKey);
```

## 🧪 Testing

The project uses **Vitest** as the test runner with **React Testing Library** for component testing.

### Running Tests

```bash
# Run tests in watch mode
yarn test

# Run tests once
yarn test:run

# Run tests with coverage
yarn test:coverage

# Run tests with UI
yarn test:ui
```

### Test Structure

Tests are organized in `src/__tests__/` mirroring the source structure:

- **Component Tests**: `src/__tests__/components/`
- **Page Tests**: `src/__tests__/pages/`
- **Mocks**: `src/__tests__/mocks/`

### Example Test

```typescript
import { render, screen } from '@testing-library/react';
import CustomerCard from '../../components/customer/CustomerCard';

describe('CustomerCard', () => {
  it('renders customer name and role', () => {
    render(<CustomerCard name="John Doe" role="Admin" />);

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });
});
```

## 🏗 Architecture

### Data Flow

```
┌─────────────────┐     ┌──────────────┐     ┌─────────────────┐
│   AWS AppSync   │────▶│ Apollo Client│────▶│  React Components│
│   (GraphQL API) │     │   (Cache)    │     │   (UI Layer)     │
└─────────────────┘     └──────────────┘     └─────────────────┘
```

### Key Components

- **`Customers.tsx`**: Main page component that fetches customer data and manages filtering state
- **`CustomerList.tsx`**: Renders a list of customers with loading states
- **`CustomerCard.tsx`**: Displays individual customer information with avatar
- **`RadioCardGroup.tsx`**: Interactive filter component for selecting user types

### GraphQL Query

```graphql
query ListZellerCustomers {
  listZellerCustomers {
    items {
      email
      id
      name
      role
    }
  }
}
```

### Type Definitions

```typescript
interface Customer {
  email: string;
  id: string;
  name: string;
  role: "MANAGER" | "ADMIN";
}
```
