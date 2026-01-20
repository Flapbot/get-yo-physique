# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account
3. Create a free cluster (M0)
4. Create a database user:
   - Go to "Database Access" → "Add New Database User"
   - Username: `your-username`
   - Password: `your-password` (save this!)
5. Whitelist your IP:
   - Go to "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (for development) or add your IP
6. Get your connection string:
   - Go to "Database" → "Connect" → "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
7. Update your `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/getyophysique_mvp?retryWrites=true&w=majority
   ```
   Replace `username`, `password`, and `cluster0.xxxxx` with your actual values.

## Option 2: Local MongoDB Installation

### Windows:
1. Download MongoDB Community Server from [mongodb.com/download](https://www.mongodb.com/try/download/community)
2. Install MongoDB (default installation is fine)
3. MongoDB usually runs as a Windows service automatically
4. If not running, start it:
   ```powershell
   net start MongoDB
   ```
5. Your `.env` should have:
   ```
   MONGODB_URI=mongodb://localhost:27017/getyophysique_mvp
   ```

### macOS:
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux:
```bash
# Ubuntu/Debian
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

## Verify MongoDB is Running

### Check if MongoDB is accessible:
```bash
# Windows PowerShell
Test-NetConnection localhost -Port 27017

# Or try connecting with MongoDB shell (if installed)
mongo
```

### For MongoDB Atlas:
- Check the cluster status in the Atlas dashboard (should show "Active")

## Troubleshooting

- **Connection Refused**: MongoDB is not running. Start it or use MongoDB Atlas.
- **Authentication Failed**: Check your username/password in the connection string.
- **Network Access Denied**: Make sure your IP is whitelisted in MongoDB Atlas.

