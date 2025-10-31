import React, { useState } from 'react'
import { Card } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Plus } from 'lucide-react'
import { toast } from "sonner"
import api from "@/lib/axios"

const AddTask = ({handleTaskAdded}) => {
  const [taskInput, setTaskInput] = useState("");
  const addTask = async () => {
    if (taskInput.trim()) {
      try {
        await api.post("/tasks", {title: taskInput});
        toast.success("Task added successfully!");
        handleTaskAdded();
      } catch (error) {
        console.error("Error adding task:", error);
        toast.error("Failed to add task. Please try again later.");
      }
      setTaskInput("");
    } else {
      toast.error("Task title cannot be empty.");
    }
  }

  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  }

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
        <div className="flex flex-col gap-3 sm:flex-row">
            <Input
                type="text"
                placeholder="Do something"
                className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
            />
            <Button variant="gradient" size="xl" className="px-6" disabled={!taskInput.trim()}  onClick={addTask} onKeyPress={handleKeyPress} >
              <Plus size="5"/> ADD</Button>
        </div>
    </Card>
  )
}

export default AddTask