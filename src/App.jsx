import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Home from './pages/Home';
import Profile from "./pages/Profile";
import EmergencyPage from "./pages/Emergency";
import EmergencyBanner from "./components/EmergencyBanner";
import VisitorLogin from './pages/VisitorLogin';
import VisitorDashboard from './pages/VisitorDashboard';
import VisitorPending from './pages/VisitorPending';
import LostAndFound from './pages/LostAndFound';
import KeyManagement from './pages/KeyManagement';
import LocationKeys from './pages/LocationKeys';
import ScanAction from './pages/ScanAction';
import Personnel from './pages/Personnel';
import AnonymousTip from './pages/AnonymousTip';

import ProtectedRoute from './components/ProtectedRoute';

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminEmergency from "./pages/admin/AdminEmergency";
import AdminQRCodes from "./pages/admin/AdminQRCodes";
import AdminKeyManagement from "./pages/admin/AdminKeyManagement";
import AdminTips from "./pages/admin/AdminTips";
import AdminVisitors from "./pages/admin/AdminVisitors";

// Wrapper for pages that should show the Emergency Banner
const WithEmergencyBanner = ({ children }) => (
  <>
    <EmergencyBanner />
    {children}
  </>
);

const App = () => {
  return (
    <Router>
      <div className='min-h-screen min-w-screen'>
        <Routes>

          {/* ---------- PUBLIC ROUTES ---------- */}
          <Route path="/login" element={<Login />} />
          <Route path="/visitor-login" element={<VisitorLogin />} />
          <Route path="/visitor/dashboard" element={<VisitorDashboard />} />
          <Route path="/visitor/pending" element={<VisitorPending />} />

          {/* ---------- PROTECTED ROUTES ---------- */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <Home />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <Profile />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/lost-and-found"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <LostAndFound />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/key-management"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <KeyManagement />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/key-management/:location"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <LocationKeys />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/key-management/scan/:location/:keyId"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <ScanAction />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/personnel"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <Personnel />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/anonymous-tip"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <AnonymousTip />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/emergency"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <EmergencyPage />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <AdminDashboard />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/emergency"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <AdminEmergency />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/qr-codes"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <AdminQRCodes />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/keys"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <AdminKeyManagement />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/tips"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <WithEmergencyBanner>
                  <AdminTips />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/visitors"
            element={
              <ProtectedRoute>
                <WithEmergencyBanner>
                  <AdminVisitors />
                </WithEmergencyBanner>
              </ProtectedRoute>
            }
          />

          {/* ---------- DEFAULT ROUTE ---------- */}
          <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>
      </div>
    </Router>
  );
};

export default App;