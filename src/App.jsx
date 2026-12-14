import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout activePage="Overview" />} />
        <Route
          path="/directory"
          element={<AppLayout activePage="Directory" />}
        />
        <Route path="/teams" element={<AppLayout activePage="Teams" />} />
        <Route
          path="/teams/design"
          element={<AppLayout activePage="Design" />}
        />
        <Route
          path="/teams/engineering"
          element={<AppLayout activePage="Engineering" />}
        />
        <Route
          path="/teams/marketing"
          element={<AppLayout activePage="Marketing" />}
        />
        <Route
          path="/teams/people"
          element={<AppLayout activePage="People" />}
        />
        <Route path="/projects" element={<AppLayout activePage="Projects" />} />
        <Route
          path="/analytics"
          element={<AppLayout activePage="Analytics" />}
        />
        <Route path="/settings" element={<AppLayout activePage="Settings" />} />
        <Route
          path="/help"
          element={<AppLayout activePage="Help & support" />}
        />
        <Route path="/calendar" element={<AppLayout activePage="Calendar" />} />
        <Route path="*" element={<Navigate to="/directory" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
