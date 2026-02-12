# Role-Based Task Management System

A full-stack web application for managing tasks with role-based access control. Users can register, login, and manage their tasks, while administrators have additional privileges to manage all users and tasks.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Role-Based Access Control**: Different permissions for regular users and administrators
- **Task Management**: Create, read, update, and delete tasks
- **User Management**: Administrators can view all users
- **Responsive Web Interface**: EJS-based frontend for user interactions
- **RESTful API**: Well-structured API endpoints for all operations
- **MongoDB Integration**: Persistent data storage with Mongoose ODM

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **EJS** - Templating engine
- **CSS** - Styling (via EJS templates)

### Development Tools
- **dotenv** - Environment variable management
- **cors** - Cross-origin resource sharing
- **nodemon** - Development server (optional)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd role-based-opterions
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory with the following variables:
   ```
   MONGO_URI=mongodb://localhost:27017/taskmanagement
   JWT_SECRET=your_super_secret_jwt_key_here
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system. You can start it with:
   ```bash
   mongod
   ```

5. **Run the application**
   ```bash
   npm start
   ```

The server will start on `http://localhost:3001`

## Usage

### Web Interface
- Visit `http://localhost:3001` for the home page
- Go to `http://localhost:3001/register` to create a new account
- Use `http://localhost:3001/dashboard` to access the main dashboard (requires authentication)

### API Usage

#### Authentication Endpoints

**Register a new user**
```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"  // optional, defaults to "user"
}
```

**Login**
```bash
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Get all users (Admin only)**
```bash
GET /api/v1/auth/users
Authorization: Bearer <jwt_token>
```

#### Task Management Endpoints

**Create a task**
```bash
POST /api/v1/tasks/create
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the task management system",
  "userId": "user_id_here"  // optional, for admin assigning to other users
}
```

**Get tasks**
```bash
GET /api/v1/tasks/get
Authorization: Bearer <jwt_token>
```
- Regular users see only their tasks
- Admins see all tasks

**Update a task**
```bash
PUT /api/v1/tasks/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "completed"
}
```

**Delete a task**
```bash
DELETE /api/v1/tasks/:id
Authorization: Bearer <jwt_token>
```

## Project Structure

```
role-based-opterions/
├── config/
│   └── db.js                 # Database connection configuration
├── controller/
│   ├── authcontroller.js     # Authentication logic
│   └── taskcontroller.js     # Task management logic
├── middleware/
│   ├── authmiddleware.js     # JWT authentication middleware
│   └── rolemiddleware.js     # Role-based access control
├── model/
│   ├── usermodel.js          # User schema
│   └── taskmodel.js          # Task schema
├── router/
│   ├── authrouter.js         # Authentication routes
│   └── taskrouter.js         # Task routes
├── views/
│   ├── index.ejs             # Home page
│   ├── register.ejs          # Registration page
│   └── dashboard.ejs         # User dashboard
├── .env                      # Environment variables
├── package.json              # Dependencies and scripts
├── server.js                 # Main application file
└── README.md                 # This file
```

## Database Models

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (default: 'user')
}
```

### Task Model
```javascript
{
  title: String (required),
  description: String,
  status: String (default: 'pending'),
  user: ObjectId (reference to User, required),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication & Authorization

- **JWT Tokens**: Used for session management
- **Password Hashing**: bcryptjs for secure password storage
- **Role-Based Access**:
  - **User**: Can manage their own tasks
  - **Admin**: Can manage all tasks and view all users

## Error Handling

The application includes global error handling middleware that returns JSON responses with appropriate status codes and error messages.

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Input validation with express-validator
- CORS enabled for cross-origin requests
- Role-based access control

## Development

To run in development mode with auto-restart:
```bash
npm install -g nodemon
nodemon server.js
```

## Testing

Currently, no automated tests are implemented. Manual testing can be done using tools like Postman for API endpoints or directly through the web interface.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For issues or questions, please create an issue in the repository or contact the development team.
