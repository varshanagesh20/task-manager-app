import React from "react";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import Contact from "./component/Contact";
import UserList from "./component/UserList";
import TaskItem from "./component/TaskItem";
// import TaskList from "./component/TaskList";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import EditTaskPage from "./pages/EditTaskPage";
import UserPage from "./pages/UserPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import TaskPage from "./pages/TaskPage";
import TaskListPage from "./pages/TaskListPage";
import TaskFormPage from "./pages/TaskFormPage";
import ViewTask from "./pages/ViewTask";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/users" element={<UserPage />} />
          {/* <Route path="/tasks" element={<TaskList />} /> */}
          <Route path="/tasks" element={<TaskListPage />} />
          <Route path="/create-task" element={<TaskFormPage />} />
          <Route path="/tasks/:id" element={<ViewTask />} />
          <Route path="/edit-task/:id" element={<EditTaskPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
