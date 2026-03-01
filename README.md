# 🚀 Notely API – REST Backend

Notely API is a REST backend service built with Node.js.

It provides authentication, note management, and real-time collaboration support for the Notely whiteboard application.

## 🛠️ Tech Stack

- 🟢 Node.js
- 🚂 Express.js
- 🗄 MongoDB + Mongoose
- 🔐 JWT Authentication (Access & Refresh Tokens)
- 🔑 bcrypt (password hashing)
- 🔌 Socket.IO (real-time communication)
- 📁 Multer (file uploads)
- ☁️ AWS S3 (cloud storage)
- 🖼 Sharp (image compression)
- 🎥 fluent-ffmpeg + ffmpeg-static (video compression)
- 📧 Brevo (email service)

## 🏗️ Architecture

The project follows a modular structure inspired by MVC pattern:

```bash
./
 ├── auth/
 ├── controllers/
 ├── db/
 ├── helpers/
 ├── mail/
 ├── middleware/
 ├── routes/
 ├── s3/
 ├── server/
 ├── sharp/
 ├── socket/
 ├── uploads/
 └── videoCompressor/
```

- 🔐 Auth - JWT management (access & refresh tokens)
- 🎮 Controllers - request handling logic
- 🗄 DB - database configuration & models
- 📧 Mail – Brevo mailing integration
- 🧩 Middleware - file uploads ( Multer )
- 🛣 Routes - API endpoints definitions
- ☁️ S3 - AWS S3 configuration & handlers
- 🚀 Server - Express configuration
- 🖼 Sharp - image compression service
- 🔌 Socket - Socket.IO setup
- 📁 Uploads – temporary file storage
- 🎥 VideoCompressor – video compression logic

## 🔐 Authentication

The API uses JWT-based authentication.

 - Access token required for protected routes
 - Refresh token mechanism implemented
 - Tokens sent via Authorization header:

`Authorization: Bearer <token>`

Passwords are securely hashed using bcrypt before being stored.

## 🔌 Real-time Communication

Socket.IO is used to synchronize note updates between users in real-time.

📡 Events:
- login
- logout
- disconnect
- textAdd
- titleUpdate
- elementUpdate
- elementDelete
- canvasUpdate
- boardTemplateUpdate
- boardColorUpdate

## 🗄️ Database

MongoDB is used as the primary database, with Mongoose handling data modeling and operations.

📦 Data models:
- Notes
- User
- Refresh Token
- Reset Password 

## 🔒 Security Features

- JWT access & refresh tokens
- Password hashing (bcrypt)
- Protected routes middleware
- Environment variable configuration
- File upload handling with type control

## ⚙️ Environment Variables

Create a `.env` file:

```bash

#Server Port
PORT=3030

#AWS S3
AWS_REGION=aws_region
AWS_BUCKET_NAME=aws_bucket_name
AWS_ACCESS_KEY=aws_access_key
AWS_SECRET_ACCESS_KEY=aws_secret_key
AWS_ADDRESS=https://<aws_bucekt_name>.s3.eu-north-1.amazonaws.com

#MongoDB database
DATABASE=mongodb://127.0.0.1:27017

#JWT
ACCESS_TOKEN=jwt_access_token
REFRESH_TOKEN=jwt_refresh_token

# Brevo mailing
BREVO_API_KEY=brevo_api_key

#Reset password link to emails
RESET_PASSWORD_ADDRESS=http://localhost:3000/passwordreset

```

## 💻 Local Installation

```bash

git clone https://github.com/oliwierrosiak/notely-node.git

cd notely-node

npm install

node app

```

Server will run on http://localhost:3030

## 🌐 Frontend Repository

The frontend application is available here:

👉 [https://github.com/oliwierrosiak/notely-react.git](https://github.com/oliwierrosiak/notely-react.git)