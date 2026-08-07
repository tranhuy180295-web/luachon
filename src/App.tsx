import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Assessment from './pages/Assessment';
import JobHeatmapDashboard from './pages/JobHeatmapDashboard';
import Results from './pages/Results';
import SmartMatch from './pages/SmartMatch';
import Welcome from './pages/Welcome';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/results" element={<Results />} />
        <Route path="/smart-match" element={<SmartMatch />} />
        <Route path="/job-heatmap" element={<JobHeatmapDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
