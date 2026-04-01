import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import AddVehicle from './views/AddVehicle';
import Inventory from './views/Inventory';

// Placeholder views for other routes
const Bookings = () => <div className="text-white">Bookings Page</div>;
const Customers = () => <div className="text-white">Customers Page</div>;
const Payments = () => <div className="text-white">Payments Page</div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="vehicles" element={<Inventory />} />
          <Route path="vehicles/add" element={<AddVehicle />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="customers" element={<Customers />} />
          <Route path="payments" element={<Payments />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
