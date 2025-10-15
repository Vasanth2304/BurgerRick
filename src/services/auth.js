// Authentication helper functions
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { auth, db } from './firebase';

// Sign up STORE USER (Admin/Staff) with email and password
export const signUpStore = async (email, password, displayName, role = 'staff') => {
  try {
    console.log('🔹 Step 1: Creating Firebase Auth user...');
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log('✅ Step 1 complete: User created in Auth:', userCredential.user.uid);
    
    // Update user profile with display name
    if (displayName) {
      console.log('🔹 Step 2: Updating user profile...');
      await updateProfile(userCredential.user, {
        displayName: displayName
      });
      console.log('✅ Step 2 complete: Profile updated');
    }
    
    // Store user role and details in Firestore (only if db is available)
    if (db) {
      console.log('🔹 Step 3: Saving user data to Firestore...');
      const userData = {
        uid: userCredential.user.uid,
        email: email,
        displayName: displayName,
        role: role, // 'admin' or 'staff'
        userType: 'store',
        createdAt: new Date().toISOString(),
        active: true
      };
      console.log('User data to save:', userData);
      
      await setDoc(doc(db, 'users', userCredential.user.uid), userData);
      console.log('✅ Step 3 complete: User document created in Firestore!');
      console.log('📍 Document path: users/' + userCredential.user.uid);
    } else {
      console.error('❌ Firestore not available - user data not saved to database');
      throw new Error('Firestore not initialized. Please check Firebase configuration.');
    }
    
    return { user: userCredential.user, error: null };
  } catch (error) {
    console.error('❌ Sign up error:', error.code, error.message);
    return { user: null, error: error.message };
  }
};

// Create CUSTOMER USER by Store (with phone number)
export const createCustomer = async (name, phoneNumber, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update user profile
    await updateProfile(userCredential.user, {
      displayName: name
    });
    
    // Store customer details in Firestore
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      uid: userCredential.user.uid,
      name: name,
      phoneNumber: phoneNumber,
      email: email,
      userType: 'customer',
      createdAt: new Date().toISOString(),
      active: true,
      totalOrders: 0,
      totalSpent: 0
    });
    
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: error.message };
  }
};

// Sign in with phone number and password (for customers)
export const signInWithPhone = async (phoneNumber, password) => {
  try {
    // Find user by phone number in Firestore
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('phoneNumber', '==', phoneNumber), where('userType', '==', 'customer'));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return { user: null, error: 'No user found with this phone number' };
    }
    
    const userData = querySnapshot.docs[0].data();
    
    // Sign in with email and password
    const userCredential = await signInWithEmailAndPassword(auth, userData.email, password);
    
    return { user: userCredential.user, userData, error: null };
  } catch (error) {
    return { user: null, error: error.message };
  }
};

// Sign in with email and password (for store users)
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    // Get user role from Firestore
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
    const userData = userDoc.exists() ? userDoc.data() : null;
    
    return { user: userCredential.user, userData, error: null };
  } catch (error) {
    return { user: null, error: error.message };
  }
};

// Sign out
export const logOut = async () => {
  try {
    await signOut(auth);
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

// Listen to auth state changes
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, async (user) => {
    if (user && db) {
      // Get user data from Firestore
      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          console.log('✅ User data loaded from Firestore:', userData);
          callback(user, userData);
        } else {
          console.warn('⚠️ User authenticated but no Firestore document found. User may need to complete signup.');
          callback(user, null);
        }
      } catch (error) {
        // This is likely a permissions error - Firestore rules need to be configured
        console.error('❌ Error fetching user data from Firestore:', error.code, error.message);
        if (error.code === 'permission-denied') {
          console.error('🔒 Firestore Security Rules are blocking access. Please update rules in Firebase Console.');
        }
        // Still call callback with user (without userData) so they can use the app
        callback(user, null);
      }
    } else if (user) {
      console.log('✅ User authenticated (Firestore not available)');
      callback(user, null);
    } else {
      console.log('No user authenticated');
      callback(null, null);
    }
  });
};

// Get user data from Firestore
export const getUserData = async (uid) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return { data: userDoc.data(), error: null };
    }
    return { data: null, error: 'User not found' };
  } catch (error) {
    return { data: null, error: error.message };
  }
};
