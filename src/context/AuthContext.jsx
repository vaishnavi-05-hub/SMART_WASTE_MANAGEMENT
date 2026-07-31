import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Active User State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('gvmc_user');
    return saved ? JSON.parse(saved) : null; // null means guest / login modal required
  });

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('gvmc_registered_users');
    return saved ? JSON.parse(saved) : [
      {
        role: 'Citizen',
        fullName: 'Visakha Citizen',
        email: 'citizen@gvmc.gov.in',
        mobile: '9849188234',
        password: 'password123'
      },
      {
        role: 'Staff',
        fullName: 'M. Appala Raju',
        employeeId: 'GVMC-EMP-6201',
        assignedWard: 'Ward 62 - Gajuwaka Industrial',
        designation: 'Sanitation Inspector',
        email: 'staff@gvmc.gov.in',
        mobile: '9848023456',
        password: 'password123'
      },
      {
        role: 'Admin',
        fullName: 'Dr. P. Naresh Kumar',
        adminId: 'GVMC-ADM-101',
        department: 'Public Health & Sanitation Division',
        email: 'admin@gvmc.gov.in',
        mobile: '8912746401',
        password: 'password123'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('gvmc_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const loginUser = (userObj) => {
    setCurrentUser(userObj);
    localStorage.setItem('gvmc_user', JSON.stringify(userObj));
  };

  const registerUser = (newUser) => {
    setRegisteredUsers(prev => [...prev, newUser]);
    loginUser(newUser);
  };

  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem('gvmc_user');
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      registeredUsers,
      loginUser,
      registerUser,
      logoutUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
