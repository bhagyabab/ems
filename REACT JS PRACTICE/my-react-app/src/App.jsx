import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddEmployee from "./AddEmployee";
import ViewEmployee from "./ViewEmployee";
import UpdateEmployee from "./UpdateEmployee";
import DeleteEmployee from "./DeleteEmployee";
import LandingPage from "./LandingPage";
import Login from "./Login";
import AdminHome from "./AdminHome";
import UserHome from "./UserHome";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        {/* Admin routes */}
        <Route path="/home" element={<AdminHome />}>
          <Route index element={<div>Welcome to Admin Dashboard</div>} />
          <Route path="add" element={<AddEmployee />} />
          <Route path="view" element={<ViewEmployee />} />
          <Route path="update" element={<UpdateEmployee />} />
          <Route path="delete" element={<DeleteEmployee />} />
        </Route>

        {/* Employee/User routes */}
        <Route path="/user" element={<UserHome />}>
          {/* Nested routes for user-specific pages if needed */}
          <Route index element={<div>Welcome to User Dashboard</div>} />
          <Route path="view" element={<ViewEmployee />} />
          <Route path="update" element={<UpdateEmployee />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
