import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Options from "./pages/Options";
import DietHistory from "./pages/DietHistory";
import NewDiet from "./pages/NewDiet";
import UserProfile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/options"
          element={
            <ProtectedRoute>
              <Options />
            </ProtectedRoute>
          }
        />
        <Route
          path="/diethistory"
          element={
            <ProtectedRoute>
              <DietHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/newdiet"
          element={
            <ProtectedRoute>
              <NewDiet />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
