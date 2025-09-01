# Testing Guide - Mock Authentication

This app is now configured to work with mock authentication for testing purposes. You don't need a real Supabase account to test the functionality.

## 🚀 Quick Start

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🔐 Test Credentials

### **Login Test:**
- **Email:** `test@example.com`
- **Password:** `password123`

### **Registration Test:**
- Use any email address
- Password must be at least 6 characters
- Registration will create a mock user account

## 🧪 Testing Scenarios

### **1. Login Flow:**
1. Visit `http://localhost:3000`
2. You'll be redirected to `/auth/login`
3. Enter the test credentials:
   - Email: `test@example.com`
   - Password: `password123`
4. Click "Sign in"
5. You should be redirected to the dashboard

### **2. Registration Flow:**
1. Go to `/auth/register`
2. Enter any email and password (min 6 characters)
3. Click "Create account"
4. You'll see a success message
5. After 3 seconds, you'll be redirected to login

### **3. Dashboard:**
1. After successful login, you'll see the dashboard
2. View your user information
3. Test the "Sign Out" button
4. You'll be redirected back to login

### **4. Error Handling:**
- Try logging in with wrong credentials
- Try registering with a short password
- Try submitting empty forms

## 🔄 Mock Features

### **What Works:**
- ✅ User registration
- ✅ User login/logout
- ✅ Session management
- ✅ Protected routes
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states

### **What's Mocked:**
- 🔄 User data (not persisted)
- 🔄 Sessions (reset on page refresh)
- 🔄 Database operations
- 🔄 Email verification

## 🎯 Next Steps

Once you're satisfied with the testing, you can:

1. **Set up real Supabase:**
   - Replace the mock implementation in `src/lib/supabase.ts`
   - Add real environment variables
   - Configure Supabase project

2. **Add polling features:**
   - Create poll creation forms
   - Add voting functionality
   - Implement real-time updates

## 🐛 Troubleshooting

### **If the app doesn't load:**
- Check that the dev server is running
- Clear browser cache
- Check browser console for errors

### **If login doesn't work:**
- Make sure you're using the exact test credentials
- Check that the mock implementation is in place
- Verify the AuthContext is working

### **If you see Supabase errors:**
- The mock implementation should prevent this
- Make sure you're not importing the real Supabase client
