// Authentication utilities
// TODO: Replace with Supabase Auth when connected

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

/**
 * Register a new user
 * Temporarily uses localStorage, will be replaced with Supabase Auth
 */
export const registerUser = async (data: RegisterData): Promise<AuthUser> => {
  const users = JSON.parse(localStorage.getItem('zen60-users') || '[]');

  // Check if email already exists
  if (users.find((u: AuthUser & { password: string }) => u.email === data.email)) {
    throw new Error('Email já cadastrado');
  }

  const newUser: AuthUser & { password: string } = {
    id: crypto.randomUUID(),
    name: data.name,
    email: data.email,
    password: data.password, // In production, use proper hashing
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem('zen60-users', JSON.stringify(users));

  // Remove password from returned data
  const { password, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

/**
 * Login user
 * Temporarily uses localStorage, will be replaced with Supabase Auth
 */
export const loginUser = async (data: LoginData): Promise<AuthUser> => {
  const users = JSON.parse(localStorage.getItem('zen60-users') || '[]');
  
  const user = users.find(
    (u: AuthUser & { password: string }) =>
      u.email === data.email && u.password === data.password
  );

  if (!user) {
    throw new Error('Email ou senha incorretos');
  }

  // Remove password from returned data
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = (): AuthUser | null => {
  try {
    const stored = localStorage.getItem('zen60-user');
    if (!stored) return null;

    const parsed = JSON.parse(stored);
    return parsed.state?.profile || null;
  } catch {
    return null;
  }
};

/**
 * Logout user
 */
export const logoutUser = () => {
  // Clear user data but keep the users database
  const users = localStorage.getItem('zen60-users');
  const hasVisited = localStorage.getItem('zen60-has-visited');
  
  localStorage.clear();
  
  if (users) localStorage.setItem('zen60-users', users);
  if (hasVisited) localStorage.setItem('zen60-has-visited', hasVisited);
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};
