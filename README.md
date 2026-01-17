# Farmer Certification Portal

A full-stack application for managing farmer certifications, built for Tradecare Africa Limited.

## 📁 Project Structure

```
Farm Tradecare/
├── farmclient/          # React Native mobile app (Expo)
├── farmapi/            # Node.js/Express backend API (optional)
└── farm.md            # Project requirements document
```

## 🚀 Quick Start

### Mobile App (Required)

The mobile app is the main deliverable. See `farmclient/README.md` for detailed setup instructions.

```bash
cd farmclient
npm install
npm start
```

### Backend API (Optional/Bonus)

The backend is implemented and ready to use. See `farmapi/README.md` for setup instructions.

```bash
cd farmapi
npm install
npm start
```

## 📱 Mobile App Features

- ✅ Farmer Registration (Name, Farm Size, Crop Type)
- ✅ Admin Review (List all farmers, update status)
- ✅ Farmer Status Check (Dashboard with details)
- ✅ Mock Authentication (Role switcher)
- ✅ Local Data Persistence (AsyncStorage)
- ✅ Clean UI with validation

## 🔧 Tech Stack

### Frontend
- React Native (Expo)
- TypeScript
- React Context API
- AsyncStorage
- Expo Router

### Backend (Optional)
- Node.js
- Express
- In-memory store (can be replaced with database)

## 📖 Documentation

- [Mobile App README](farmclient/README.md) - Setup and usage for the React Native app
- [Backend README](farmapi/README.md) - Setup and API documentation (if implemented)

## ✅ Requirements Met

### Core Requirements
- ✅ Farmer Registration screen
- ✅ Admin Review screen with status actions
- ✅ Farmer Status Check dashboard
- ✅ Mock authentication with role switcher
- ✅ Mock data with AsyncStorage persistence

### Technical Requirements
- ✅ React Native (Expo)
- ✅ Mock data (AsyncStorage)
- ✅ State Management (Context API)
- ✅ React Navigation (Expo Router)

### Optional Backend (Bonus)
- ✅ REST API endpoints implemented
- ✅ Node.js/Express backend
- ✅ In-memory data store

## 🎯 Next Steps

1. **Run the mobile app**: Follow instructions in `farmclient/README.md`
2. **Optional**: Start the backend server and integrate with the mobile app
3. **Test**: Register farmers, check status, and use admin features

## 📝 Notes

- The mobile app currently uses local storage (AsyncStorage) with mock data
- Backend is fully implemented but not connected to the mobile app by default
- To connect backend, update the Context to use API calls instead of AsyncStorage

---

**Project**: Farmer Certification Portal  
**Company**: Tradecare Africa Limited  
**Document**: QP10_F_S102_003

