import React, { useEffect, useState } from "react";
import { fetchUser } from "../services/userServices";

const TaskForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    state: "pending",
    dueDate: "",
  });
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      const data = await fetchUser();
      setUsers(data);
      if (data.length > 0) setUserId(data[0]._id);
    };
    loadUsers();
  }, []);

  const handleSumbit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert("title is required");
      return;
    }

    if (!userId) {
      alert("Please select a user");
      return;
    }
  };
  return <div></div>;
};

export default TaskForm;
