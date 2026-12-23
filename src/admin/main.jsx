import React from 'react';
import ReactDOM from 'react-dom/client';
import '../styles/index.css';
import { AdminProvider } from './context/AdminContext';
import AdminApp from './AdminApp';

ReactDOM.createRoot(document.getElementById('admin-root')).render(
  <React.StrictMode>
    <AdminProvider>
      <AdminApp />
    </AdminProvider>
  </React.StrictMode>
);
