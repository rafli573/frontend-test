import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import MasterUser from "./pages/MasterUser";
import MasterItem from "./pages/MasterItem";
import Transaksi from "./pages/Transaksi";
import Report from "./pages/report";
import Layout from "./components/layout/layout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/master-user"
          element={
            <ProtectedRoute>
              <Layout>
                <MasterUser />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/master-item"
          element={
            <ProtectedRoute>
              <Layout>
                <MasterItem />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/transaksi"
          element={
            <ProtectedRoute>
              <Layout>
                <Transaksi />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <Layout>
                <Report />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 404 - Redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
