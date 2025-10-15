import { useState } from 'react';
import { auth, db } from '../services/firebase';

export default function TestPage() {
  const [testResults, setTestResults] = useState({});

  const runTests = async () => {
    const results = {};

    // Test 1: Firebase Auth available
    results.authAvailable = !!auth;
    
    // Test 2: Firestore available
    results.firestoreAvailable = !!db;
    
    // Test 3: Try to check auth providers
    try {
      const { fetchSignInMethodsForEmail } = await import('firebase/auth');
      await fetchSignInMethodsForEmail(auth, 'test@example.com');
      results.authEnabled = true;
    } catch (error) {
      results.authEnabled = false;
      results.authError = error.message;
    }

    setTestResults(results);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            🔍 Firebase Connection Test
          </h1>
          
          <button
            onClick={runTests}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-200 mb-6"
          >
            Run Tests
          </button>

          {Object.keys(testResults).length > 0 && (
            <div className="space-y-4">
              <TestResult 
                label="Firebase Auth Service" 
                status={testResults.authAvailable} 
              />
              <TestResult 
                label="Firestore Service" 
                status={testResults.firestoreAvailable} 
              />
              <TestResult 
                label="Email/Password Auth Enabled" 
                status={testResults.authEnabled}
                error={testResults.authError}
              />

              <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">📋 Setup Checklist:</h3>
                <ol className="list-decimal list-inside space-y-2 text-blue-800 text-sm">
                  <li>
                    <a 
                      href="https://console.firebase.google.com/project/burgerrick-847df/firestore"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-blue-600"
                    >
                      Create Firestore Database
                    </a> (Start in test mode)
                  </li>
                  <li>
                    <a 
                      href="https://console.firebase.google.com/project/burgerrick-847df/authentication/providers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-blue-600"
                    >
                      Enable Email/Password Authentication
                    </a>
                  </li>
                  <li>Refresh this page after completing above steps</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TestResult({ label, status, error }) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
      <span className="font-medium text-gray-700">{label}</span>
      <div className="flex items-center gap-2">
        {status ? (
          <span className="text-green-600 flex items-center gap-1">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Passed
          </span>
        ) : (
          <span className="text-red-600 flex items-center gap-1">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            Failed
          </span>
        )}
      </div>
      {error && (
        <div className="mt-2 text-xs text-red-600">{error}</div>
      )}
    </div>
  );
}
