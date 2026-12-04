import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingLayout from "./component/layouts/LandingLayout";
import Signup from "./component/pages/Signup";
import Login from "./component/pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingLayout />} />

        {/* Authentication Pages */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Fallback */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;