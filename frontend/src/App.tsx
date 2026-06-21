import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import StockDetails from "./pages/stockDetails";
import DashboardLayout from "./layouts/DashboardLayout";
import Portfolio from "./pages/Portfolio";

import {
  AuthProvider,
} from "./contexts/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route
            path="/login"
            element={<Login />}
          />
          <Route
  path="/stocks/:symbol"
  element={
    <ProtectedRoute>
      <DashboardLayout>
        <StockDetails />
      </DashboardLayout>
    </ProtectedRoute>
  }
/>

          <Route
            path="/register"
            element={<Register />}
          />
<Route
  path="/portfolio"
  element={
    <ProtectedRoute>
      <DashboardLayout>
        <Portfolio />
      </DashboardLayout>
    </ProtectedRoute>
  }
/>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;