import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AssessmentPage from "@/pages/AssessmentPage";
import CareerHubPage from "@/pages/CareerHubPage";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";
import ResultsPage from "@/pages/ResultsPage";

const router = createBrowserRouter([
  { path: "/", Component: HomePage },
  { path: "/assessment", Component: AssessmentPage },
  { path: "/results", Component: ResultsPage },
  { path: "/career-hub", Component: CareerHubPage },
  { path: "*", Component: NotFoundPage },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
