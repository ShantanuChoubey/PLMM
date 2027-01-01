import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Mentors from "./pages/Mentors";
import Login from "./pages/Login";
import AiQuiz from "./pages/AiQuiz";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mentors" element={<Mentors />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ai-quiz" element={<AiQuiz />} />
      </Routes>
    </BrowserRouter>
  );
}
