# Backend Setup Guide

This guide will help you set up the backend server for the contact form with real-time notifications.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Gmail account (or any email service that supports SMTP)

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your configuration:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   NOTIFICATION_EMAIL=your-email@gmail.com
   FRONTEND_URL=http://localhost:8000
   PORT=3000
   ```

3. **Gmail App Password Setup** (if using Gmail)
   
   For Gmail, you need to create an App Password:
   1. Go to your Google Account settings
   2. Enable 2-Step Verification
   3. Go to App Passwords
   4. Generate a new app password for "Mail"
   5. Use this password in `EMAIL_PASS`

## Running the Server

### Development Mode
```bash
npm run dev
```
This uses nodemon to automatically restart the server on file changes.

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## API Endpoints

### POST /api/contact
Submit a contact form message.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'm interested in your work."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Your message has been sent successfully!"
}
```

### GET /api/notifications
Get all notifications (last 50).

**Response:**
```json
{
  "success": true,
  "notifications": [...]
}
```

### PATCH /api/notifications/:id/read
Mark a notification as read.

### GET /health
Health check endpoint.

## Real-Time Notifications

The server uses Socket.IO for real-time notifications. When a new message is submitted, all connected clients receive a `new-message` event.

### Frontend Integration

Update your frontend JavaScript to connect to the Socket.IO server:

```javascript
// Add Socket.IO client library to your HTML
// <script src="https://cdn.socket.io/4.6.1/socket.io.min.js"></script>

const socket = io('http://localhost:3000');

socket.on('new-message', (notification) => {
    console.log('New message received:', notification);
    // Display notification to user
});

socket.on('notifications', (notifications) => {
    console.log('All notifications:', notifications);
});
```

## Frontend Configuration

Update the API URL in `js/main.js`:

```javascript
// For development
const API_URL = 'http://localhost:3000/api/contact';

// For production (update with your backend URL)
const API_URL = 'https://your-backend-domain.com/api/contact';
```

Or use an environment variable approach for different environments.

## Deployment

### Option 1: Heroku

1. Create a `Procfile`:
   ```
   web: node server.js
   ```

2. Deploy:
   ```bash
   heroku create your-app-name
   git push heroku main
   heroku config:set EMAIL_USER=your-email@gmail.com
   heroku config:set EMAIL_PASS=your-app-password
   heroku config:set NOTIFICATION_EMAIL=your-email@gmail.com
   ```

### Option 2: Railway

1. Connect your GitHub repository
2. Add environment variables in Railway dashboard
3. Deploy automatically

### Option 3: DigitalOcean / AWS / Azure

Follow standard Node.js deployment procedures for your chosen platform.

## Email Service Alternatives

If you don't want to use Gmail, you can configure other email services:

### SendGrid
```javascript
const transporter = nodemailer.createTransport({
    service: 'SendGrid',
    auth: {
        user: process.env.SENDGRID_USER,
        pass: process.env.SENDGRID_API_KEY
    }
});
```

### Mailgun
```javascript
const transporter = nodemailer.createTransport({
    service: 'Mailgun',
    auth: {
        user: process.env.MAILGUN_USER,
        pass: process.env.MAILGUN_PASS
    }
});
```

### Custom SMTP
```javascript
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});
```

## Security Considerations

1. **Never commit `.env` file** - It's already in `.gitignore`
2. **Use environment variables** for all sensitive data
3. **Enable CORS** properly for production
4. **Rate limiting** - Consider adding rate limiting to prevent spam
5. **Input validation** - Already implemented, but you can enhance it
6. **HTTPS** - Always use HTTPS in production

## Troubleshooting

### Email not sending
- Check your email credentials
- Verify App Password is correct (for Gmail)
- Check firewall/network settings
- Review email service logs

### Socket.IO connection issues
- Verify CORS settings in `server.js`
- Check that Socket.IO client library is loaded
- Ensure WebSocket is not blocked by firewall

### Port already in use
- Change the PORT in `.env`
- Or kill the process using the port:
  ```bash
  # Linux/Mac
  lsof -ti:3000 | xargs kill
  
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  ```

## Support

For issues or questions, please check the main README.md or open an issue on GitHub.

