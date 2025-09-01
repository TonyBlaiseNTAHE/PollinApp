// Mock Supabase client for testing without actual Supabase setup
export function createClient() {
  return {
    auth: {
      getSession: async () => ({
        data: { session: null },
        error: null
      }),
      signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
        // Mock authentication logic
        if (email === 'test@example.com' && password === 'password123') {
          const mockUser = {
            id: 'mock-user-id',
            email: email,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            user_metadata: {},
            app_metadata: {},
            aud: 'authenticated',
            role: 'authenticated'
          }
          
          const mockSession = {
            access_token: 'mock-access-token',
            refresh_token: 'mock-refresh-token',
            expires_in: 3600,
            expires_at: Math.floor(Date.now() / 1000) + 3600,
            token_type: 'bearer',
            user: mockUser
          }
          
          return { data: { user: mockUser, session: mockSession }, error: null }
        } else {
          return { 
            data: { user: null, session: null }, 
            error: { message: 'Invalid email or password' } 
          }
        }
      },
      signUp: async ({ email, password }: { email: string; password: string }) => {
        // Mock registration logic
        if (password.length < 6) {
          return { 
            data: { user: null, session: null }, 
            error: { message: 'Password must be at least 6 characters' } 
          }
        }
        
        const mockUser = {
          id: 'mock-user-id-' + Date.now(),
          email: email,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          user_metadata: {},
          app_metadata: {},
          aud: 'authenticated',
          role: 'authenticated'
        }
        
        return { data: { user: mockUser, session: null }, error: null }
      },
      signOut: async () => {
        return { error: null }
      },
      onAuthStateChange: (callback: (event: string, session: any) => void) => {
        // Mock auth state change listener
        return {
          data: {
            subscription: {
              unsubscribe: () => {}
            }
          }
        }
      }
    }
  }
}
