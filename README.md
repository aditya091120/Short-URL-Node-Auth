# Short URL Node Auth

A URL Shortener application built using **Node.js, Express.js, MongoDB, and EJS**, with user authentication using JWT and cookies.

The application allows users to create short URLs from long URLs and manage their shortened links.

## Features

- **User Authentication** – User signup and login functionality.
- **JWT Authentication** – Secure authentication using JSON Web Tokens.
- **Cookie-Based Sessions** – Stores authentication tokens in cookies.
- **URL Shortening** – Converts long URLs into short, shareable links.
- **URL Redirection** – Redirects users to the original URL using the short URL.
- **MongoDB Integration** – Stores user and URL data in MongoDB.
- **Server-Side Rendering** – Uses EJS templates to render dynamic pages.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side templating |
| JWT | Authentication |
| Cookie Parser | Cookie handling |
| HTML & CSS | Frontend |

## Project Structure

```text
Short-URL-Node-Auth/
│
├── controllers/
│   └── user.js
│
├── models/
│   ├── user.js
│   └── url.js
│
├── routes/
│   ├── user.js
│   └── url.js
│
├── service/
│   └── auth.js
│
├── views/
│   ├── home.ejs
│   ├── login.ejs
│   └── signup.ejs
│
├── middleware/
│
├── connect.js
├── index.js
├── package.json
├── package-lock.json
└── .gitignore
```

*Note: Adjust the folder structure above to match your actual project files.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/aditya091120/short-url-node-auth.git
```

### 2. Navigate to the Project Directory

```bash
cd short-url-node-auth
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=8001
MONGO_URI=mongodb://127.0.0.1:27017/short-url
JWT_SECRET=your_secure_secret_key
```

Update the environment variables according to your configuration.

### 5. Start the Application

```bash
npm start
```

Or, if you use Nodemon:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:8001
```

## Authentication Flow

1. A new user registers with their name, email, and password.
2. User credentials are stored in MongoDB.
3. During login, the server verifies the user's credentials.
4. A JWT token is generated after successful authentication.
5. The token is stored in a browser cookie.
6. Authenticated requests use the token to identify the logged-in user.

## How URL Shortening Works

1. The user enters a long URL.
2. The backend generates a unique short ID.
3. The original URL and short ID are stored in MongoDB.
4. The application generates a short URL.
5. When someone visits the short URL, the server finds the original URL and redirects them.

## Future Improvements

- Add password hashing using bcrypt.
- Add URL analytics and click tracking.
- Add URL expiration functionality.
- Improve input validation and error handling.
- Build a dashboard to manage shortened URLs.

## Author

**Aditya Raj Singh**

- GitHub: [aditya091120](https://github.com/aditya091120)
- LinkedIn: [Aditya Raj]([https://www.linkedin.com/in/ad483333a/](https://www.linkedin.com/in/aditya-raj-singh-aa483333a/))

---

If you find this project useful, consider giving it a ⭐ on GitHub.
