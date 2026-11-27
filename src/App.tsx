import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/context/ToastContext";
import { AppLayout } from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/DashboardPage";
import MyGoalsPage from "@/pages/MyGoalsPage";
import GoalDetailPage from "@/pages/GoalDetailPage";
import AllTasksPage from "@/pages/AllTasksPage";
import CompletedTasksPage from "@/pages/CompletedTasksPage";
import SettingsPage from "@/pages/SettingsPage";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="goals" element={<MyGoalsPage />} />
              <Route path="goals/:folderId" element={<GoalDetailPage />} />
              <Route path="tasks" element={<AllTasksPage />} />
              <Route path="completed" element={<CompletedTasksPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
