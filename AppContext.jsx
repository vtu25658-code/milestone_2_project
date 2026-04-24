import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Mock Data
  const initialEvent = {
    id: 1,
    name: "Nexus Innovators Annual Conference 2026",
    date: "2026-05-20T09:00:00",
    location: "Grand Horizon Center, San Francisco",
    description: "Join us for the most exclusive tech event of the year. Discover the future of AI, cloud architecture, and the agentic web. Network with industry leaders and experience hands-on workshops.",
    totalTickets: 500,
    ticketsSold: 342,
    ticketsAvailable: 158,
    ticketTypes: [
      { id: 'ga', name: 'General Admission', price: 0, description: 'Access to all main stages and expo hall.' }, // Free for internal
      { id: 'vip', name: 'VIP Access', price: 150, description: 'Premium seating, exclusive networking lounge access, and catered lunch.' },
      { id: 'early', name: 'Early Bird', price: 0, description: 'Discounted GA entry. Limited availability.' }
    ]
  };

  const [eventData, setEventData] = useState(initialEvent);
  const [user, setUser] = useState(null); // null if not logged in
  const [users, setUsers] = useState([
    { id: 101, name: "Event Admin", email: "admin@company.com", password: "password", role: "admin" }
  ]);
  const [bookings, setBookings] = useState([]);

  // Load from local storage
  useEffect(() => {
    const savedBookings = localStorage.getItem('event_bookings');
    const savedUser = localStorage.getItem('event_user');
    const savedUsers = localStorage.getItem('event_users');
    
    if (savedBookings) setBookings(JSON.parse(savedBookings));
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedUsers) setUsers(JSON.parse(savedUsers));
  }, []);

  const login = (email, password) => {
    const existingUser = users.find(u => u.email === email && u.password === password);
    if (existingUser) {
      const sessionUser = { id: existingUser.id, name: existingUser.name, email: existingUser.email, role: existingUser.role };
      setUser(sessionUser);
      localStorage.setItem('event_user', JSON.stringify(sessionUser));
      return true;
    }
    return false;
  };

  const register = (name, email, password, department) => {
    if (users.find(u => u.email === email)) {
      return false; // Email already exists
    }
    const newUser = {
      id: `USR-${Math.floor(Math.random() * 100000)}`,
      name,
      email,
      password,
      role: 'user',
      department
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('event_users', JSON.stringify(updatedUsers));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('event_user');
  };

  const addBooking = (bookingData) => {
    const newBooking = {
      ...bookingData,
      id: `BKG-${Math.floor(Math.random() * 100000)}`,
      createdAt: new Date().toISOString(),
      userId: user ? user.id : 'guest',
      status: 'Confirmed'
    };
    
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('event_bookings', JSON.stringify(updatedBookings));

    // Update available tickets
    const totalNewTickets = bookingData.tickets.reduce((sum, t) => sum + t.quantity, 0);
    setEventData(prev => ({
      ...prev,
      ticketsSold: prev.ticketsSold + totalNewTickets,
      ticketsAvailable: prev.ticketsAvailable - totalNewTickets
    }));

    return newBooking;
  };

  return (
    <AppContext.Provider value={{
      eventData,
      user,
      login,
      register,
      logout,
      bookings,
      addBooking
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
