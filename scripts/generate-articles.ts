import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

// Sample articles data - these will be generated using the API
const sampleArticles = [
  {
    title: "Understanding React Hooks: useState and useEffect",
    slug: "understanding-react-hooks-usestate-and-useeffect",
    content: `# Understanding React Hooks: useState and useEffect

React Hooks revolutionized the way we write React components by allowing us to use state and other React features in functional components. In this article, we'll explore two of the most commonly used hooks: \`useState\` and \`useEffect\`.

## Introduction to React Hooks

React Hooks were introduced in React 16.8 as a way to use state and lifecycle methods in functional components. Before hooks, you had to convert functional components to class components to manage state or use lifecycle methods.

## useState Hook

The \`useState\` hook allows you to add state to functional components. Here's a basic example:

\`\`\`javascript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

The \`useState\` hook returns an array with two elements:
1. The current state value
2. A function to update the state

## useEffect Hook

The \`useEffect\` hook lets you perform side effects in functional components. It's similar to \`componentDidMount\`, \`componentDidUpdate\`, and \`componentWillUnmount\` combined.

\`\`\`javascript
import { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## Conclusion

React Hooks provide a powerful and elegant way to manage state and side effects in functional components. \`useState\` and \`useEffect\` are just the beginning - there are many more hooks available to help you build amazing React applications.`,
    date: new Date('2024-01-15').toISOString()
  },
  {
    title: "Async/Await in JavaScript: A Complete Guide",
    slug: "async-await-in-javascript-a-complete-guide",
    content: `# Async/Await in JavaScript: A Complete Guide

Asynchronous programming is a crucial concept in JavaScript, and \`async/await\` provides a clean and readable way to handle asynchronous operations. In this article, we'll explore how to use async/await effectively.

## Understanding Asynchronous JavaScript

JavaScript is single-threaded, which means it can only execute one operation at a time. However, many operations (like network requests or file I/O) take time to complete. Asynchronous programming allows us to start these operations and continue with other tasks while waiting for them to finish.

## The async Keyword

The \`async\` keyword is used to declare an asynchronous function. An async function always returns a Promise:

\`\`\`javascript
async function fetchData() {
  return 'Data fetched';
}

// This is equivalent to:
function fetchData() {
  return Promise.resolve('Data fetched');
}
\`\`\`

## The await Keyword

The \`await\` keyword can only be used inside an \`async\` function. It pauses the execution of the async function and waits for the Promise to resolve:

\`\`\`javascript
async function fetchUserData() {
  const response = await fetch('https://api.example.com/user');
  const data = await response.json();
  return data;
}
\`\`\`

## Error Handling

You can handle errors in async/await using try/catch blocks:

\`\`\`javascript
async function fetchUserData() {
  try {
    const response = await fetch('https://api.example.com/user');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching user data:', error);
    throw error;
  }
}
\`\`\`

## Conclusion

Async/await makes asynchronous code more readable and easier to maintain. It's a powerful tool that every JavaScript developer should master.`,
    date: new Date('2024-01-16').toISOString()
  },
  {
    title: "TypeScript: Type Safety in Modern JavaScript",
    slug: "typescript-type-safety-in-modern-javascript",
    content: `# TypeScript: Type Safety in Modern JavaScript

TypeScript is a statically typed superset of JavaScript that compiles to plain JavaScript. It adds type safety and better tooling to JavaScript development.

## What is TypeScript?

TypeScript extends JavaScript by adding types. By understanding how JavaScript works, TypeScript builds on top of it to provide a better developer experience.

## Basic Types

TypeScript provides several basic types:

\`\`\`typescript
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;
let items: string[] = ["apple", "banana", "orange"];
\`\`\`

## Interfaces

Interfaces define the structure of objects:

\`\`\`typescript
interface User {
  name: string;
  age: number;
  email: string;
}

function createUser(user: User): User {
  return user;
}
\`\`\`

## Type Inference

TypeScript can infer types automatically:

\`\`\`typescript
let message = "Hello"; // TypeScript infers this as string
let count = 42; // TypeScript infers this as number
\`\`\`

## Conclusion

TypeScript brings type safety to JavaScript, helping catch errors early and improving code quality. It's an essential tool for large-scale JavaScript applications.`,
    date: new Date('2024-01-17').toISOString()
  },
  {
    title: "RESTful API Design Best Practices",
    slug: "restful-api-design-best-practices",
    content: `# RESTful API Design Best Practices

REST (Representational State Transfer) is an architectural style for designing networked applications. In this article, we'll explore best practices for designing RESTful APIs.

## What is REST?

REST is a set of principles that define how web standards, such as HTTP, are used to create web services. RESTful APIs use HTTP methods to perform operations on resources.

## HTTP Methods

RESTful APIs use standard HTTP methods:

- **GET**: Retrieve a resource
- **POST**: Create a new resource
- **PUT**: Update an existing resource
- **DELETE**: Remove a resource
- **PATCH**: Partially update a resource

## Resource Naming

Use nouns, not verbs, in your URLs:

\`\`\`
✅ Good: GET /api/users
❌ Bad: GET /api/getUsers
\`\`\`

## Status Codes

Use appropriate HTTP status codes:

- **200 OK**: Successful GET, PUT, PATCH
- **201 Created**: Successful POST
- **204 No Content**: Successful DELETE
- **400 Bad Request**: Invalid request
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

## Conclusion

Following REST principles makes your APIs predictable, maintainable, and easy to use. These best practices will help you design better APIs.`,
    date: new Date('2024-01-18').toISOString()
  },
  {
    title: "Node.js Event Loop Explained",
    slug: "nodejs-event-loop-explained",
    content: `# Node.js Event Loop Explained

The event loop is the heart of Node.js, enabling its non-blocking I/O operations. Understanding the event loop is crucial for writing efficient Node.js applications.

## What is the Event Loop?

The event loop is what allows Node.js to perform non-blocking I/O operations despite JavaScript being single-threaded. It offloads operations to the system kernel whenever possible.

## How It Works

The event loop has several phases:

1. **Timers**: Executes callbacks scheduled by setTimeout() and setInterval()
2. **Pending callbacks**: Executes I/O callbacks deferred to the next loop iteration
3. **Idle, prepare**: Internal use only
4. **Poll**: Fetch new I/O events
5. **Check**: setImmediate() callbacks are invoked here
6. **Close callbacks**: Some close callbacks, e.g. socket.on('close', ...)

## Example

\`\`\`javascript
console.log('Start');

setTimeout(() => {
  console.log('Timer');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise');
});

console.log('End');
\`\`\`

Output:
\`\`\`
Start
End
Promise
Timer
\`\`\`

## Conclusion

Understanding the event loop helps you write more efficient Node.js code and avoid common pitfalls.`,
    date: new Date('2024-01-19').toISOString()
  },
  {
    title: "CSS Grid vs Flexbox: When to Use Which",
    slug: "css-grid-vs-flexbox-when-to-use-which",
    content: `# CSS Grid vs Flexbox: When to Use Which

CSS Grid and Flexbox are powerful layout tools, but they serve different purposes. Understanding when to use each is key to creating effective layouts.

## CSS Flexbox

Flexbox is designed for one-dimensional layouts - either a row or a column:

\`\`\`css
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

**Use Flexbox when:**
- You need to align items in one direction
- You want to distribute space between items
- You need to center content

## CSS Grid

Grid is designed for two-dimensional layouts - rows and columns:

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 20px;
}
\`\`\`

**Use Grid when:**
- You need to create complex two-dimensional layouts
- You want precise control over both rows and columns
- You're building page layouts

## Using Both Together

You can use both together! Grid for the overall layout, Flexbox for components:

\`\`\`css
.page {
  display: grid;
  grid-template-columns: 1fr 3fr;
}

.sidebar {
  display: flex;
  flex-direction: column;
}
\`\`\`

## Conclusion

Both Grid and Flexbox are valuable tools. Choose based on your layout needs - one-dimensional or two-dimensional.`,
    date: new Date('2024-01-20').toISOString()
  },
  {
    title: "Docker Containers: A Beginner's Guide",
    slug: "docker-containers-a-beginners-guide",
    content: `# Docker Containers: A Beginner's Guide

Docker has revolutionized software deployment by making it easy to package and run applications in containers. This guide will help you get started with Docker.

## What is Docker?

Docker is a platform for developing, shipping, and running applications using containerization. Containers package an application with all its dependencies, ensuring it runs consistently across different environments.

## Key Concepts

### Images
An image is a read-only template for creating containers. Think of it as a blueprint.

### Containers
A container is a runnable instance of an image. You can create, start, stop, move, or delete containers.

### Dockerfile
A Dockerfile is a text file that contains instructions for building a Docker image:

\`\`\`dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
\`\`\`

## Basic Commands

\`\`\`bash
# Build an image
docker build -t my-app .

# Run a container
docker run -p 3000:3000 my-app

# List running containers
docker ps

# Stop a container
docker stop <container-id>
\`\`\`

## Conclusion

Docker simplifies application deployment and ensures consistency across environments. It's an essential tool for modern development.`,
    date: new Date('2024-01-21').toISOString()
  },
  {
    title: "Git Workflow: Branching Strategies",
    slug: "git-workflow-branching-strategies",
    content: `# Git Workflow: Branching Strategies

Effective Git workflows are essential for team collaboration. This article explores common branching strategies and when to use them.

## Git Flow

Git Flow is a branching model that uses different branches for different purposes:

- **main/master**: Production-ready code
- **develop**: Integration branch for features
- **feature/**: New features
- **release/**: Preparing a new release
- **hotfix/**: Urgent production fixes

## GitHub Flow

GitHub Flow is simpler, with just two branch types:

- **main**: Production-ready code
- **feature branches**: All development happens here

Workflow:
1. Create a feature branch
2. Make changes and commit
3. Open a pull request
4. Merge after review

## Trunk-Based Development

All developers work on a single branch (trunk). Features are developed in small, incremental commits.

## Choosing a Strategy

- **Git Flow**: Complex projects with scheduled releases
- **GitHub Flow**: Simpler projects with continuous deployment
- **Trunk-Based**: Small teams, frequent deployments

## Conclusion

The right branching strategy depends on your team size, release cycle, and project complexity. Choose what works best for your team.`,
    date: new Date('2024-01-22').toISOString()
  },
  {
    title: "MongoDB vs SQL: Choosing the Right Database",
    slug: "mongodb-vs-sql-choosing-the-right-database",
    content: `# MongoDB vs SQL: Choosing the Right Database

Choosing between MongoDB (NoSQL) and SQL databases is an important architectural decision. This article helps you make the right choice.

## SQL Databases

SQL databases are relational, storing data in tables with predefined schemas:

**Advantages:**
- ACID compliance
- Strong consistency
- Mature ecosystem
- Complex queries with JOINs

**Use when:**
- You need transactions
- Data relationships are complex
- You need strong consistency

## MongoDB (NoSQL)

MongoDB is a document database, storing data in flexible JSON-like documents:

**Advantages:**
- Flexible schema
- Horizontal scaling
- Fast writes
- Easy to use

**Use when:**
- Schema is evolving
- You need to scale horizontally
- Data is document-oriented
- High write throughput needed

## Example: User Data

**SQL:**
\`\`\`sql
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);
\`\`\`

**MongoDB:**
\`\`\`javascript
{
  _id: ObjectId("..."),
  name: "John",
  email: "john@example.com"
}
\`\`\`

## Conclusion

Both have their place. SQL for structured, relational data. MongoDB for flexible, document-based data. Choose based on your specific needs.`,
    date: new Date('2024-01-23').toISOString()
  },
  {
    title: "Web Security: Common Vulnerabilities and Prevention",
    slug: "web-security-common-vulnerabilities-and-prevention",
    content: `# Web Security: Common Vulnerabilities and Prevention

Web security is crucial for protecting user data and maintaining trust. This article covers common vulnerabilities and how to prevent them.

## OWASP Top 10

The OWASP Top 10 lists the most critical web application security risks:

1. **Injection**: SQL, NoSQL, OS command injection
2. **Broken Authentication**: Weak passwords, session management
3. **Sensitive Data Exposure**: Unencrypted data
4. **XML External Entities (XXE)**: XML parser vulnerabilities
5. **Broken Access Control**: Unauthorized access
6. **Security Misconfiguration**: Default settings, exposed files
7. **XSS (Cross-Site Scripting)**: Injecting malicious scripts
8. **Insecure Deserialization**: Object injection attacks
9. **Using Components with Known Vulnerabilities**: Outdated libraries
10. **Insufficient Logging & Monitoring**: Missing security events

## Prevention Strategies

### Input Validation
Always validate and sanitize user input:

\`\`\`javascript
function sanitizeInput(input) {
  return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
}
\`\`\`

### Authentication
Use strong authentication mechanisms:
- Strong password requirements
- Multi-factor authentication
- Secure session management

### HTTPS
Always use HTTPS to encrypt data in transit.

### Regular Updates
Keep dependencies updated to patch known vulnerabilities.

## Conclusion

Security should be a priority from the start. Following best practices and staying informed about vulnerabilities helps protect your applications and users.`,
    date: new Date('2024-01-24').toISOString()
  }
]

async function generateArticles() {
  const articlesDir = join(process.cwd(), 'data', 'articles')
  
  // Create directory if it doesn't exist
  if (!existsSync(articlesDir)) {
    await mkdir(articlesDir, { recursive: true })
  }

  // Save each article
  for (const article of sampleArticles) {
    const filePath = join(articlesDir, `${article.slug}.json`)
    await writeFile(filePath, JSON.stringify(article, null, 2), 'utf-8')
    console.log(`Created article: ${article.title}`)
  }

  console.log(`\nSuccessfully created ${sampleArticles.length} articles!`)
}

generateArticles().catch(console.error)

