# 🔥 Firebase Setup Guide for BurgerRick POS

## Current Status
✅ Firebase initialized successfully  
✅ Firestore database created  
❌ **Security rules need configuration**  
❌ **Email/Password authentication needs to be enabled**

---

## Step 1: Enable Email/Password Authentication

1. Go to: https://console.firebase.google.com/project/burgerrick-847df/authentication/providers
2. Click on **"Email/Password"** provider
3. Toggle **"Enable"** to ON
4. Click **"Save"**

---

## Step 2: Configure Firestore Security Rules

1. Go to: https://console.firebase.google.com/project/burgerrick-847df/firestore/rules
2. Replace the rules with the following:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own user document
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
      // Allow creation during signup
      allow create: if request.auth != null;
    }
    
    // Store users (admin/staff) can read all users
    match /users/{userId} {
      allow read: if request.auth != null && 
                     exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'store';
    }
    
    // Orders - customers can only see their own, store users can see all
    match /orders/{orderId} {
      allow read: if request.auth != null && 
                     (resource.data.customerId == request.auth.uid ||
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'store');
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null &&
                               get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'store';
    }
    
    // Menu items - everyone can read, only store users can modify
    match /menuItems/{itemId} {
      allow read: if true;
      allow write: if request.auth != null &&
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'store';
    }
    
    // Pending orders - only store users can access
    match /pendingOrders/{orderId} {
      allow read, write: if request.auth != null &&
                            get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'store';
    }
  }
}
```

3. Click **"Publish"**

---

## Step 3: Test the Setup

1. Visit: http://localhost:5174/test
2. Click **"Run Tests"**
3. All tests should pass ✅

---

## Step 4: Create Your First Store Account

1. Go to: http://localhost:5174/store/signup
2. Fill in:
   - **Name**: Your name
   - **Email**: admin@burgerrick.com (or your email)
   - **Password**: (secure password)
   - **Role**: Admin
3. Click **"Create Store Account"**

---

## Troubleshooting

### "Missing or insufficient permissions" Error
- **Cause**: Firestore security rules not configured
- **Fix**: Follow Step 2 above to set up rules

### "User not found" or "Invalid credentials"
- **Cause**: Email/Password authentication not enabled
- **Fix**: Follow Step 1 above

### 400 Bad Request Errors
- **Cause**: Firestore database doesn't exist
- **Fix**: Database should already be created (you've passed this step!)

---

## Security Notes

⚠️ The rules above are for **development**. For production:
- Add stricter validation
- Implement rate limiting
- Add audit logging
- Use Firebase App Check
- Enable MFA for admin accounts

---

## Next Steps After Setup

Once Firebase is fully configured:
1. ✅ Login should work
2. ✅ Create store accounts
3. ✅ Build POS system
4. ✅ Manage menu items
5. ✅ Process orders
