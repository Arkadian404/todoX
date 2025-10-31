import React, { useState } from 'react'
import { Card } from "./ui/card";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Calendar, CheckCircle2, Circle, SquarePen, Trash2 } from "lucide-react";
import { Input } from "./ui/input";
import api from "@/lib/axios";
import { toast } from "sonner";

const TaskCard = ({task, index, handleTaskChanged}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [updateTaskTitle, setUpdateTaskTitle] = useState(task.title || "");
    const deleteTask = async (taskId) => {
        try {
            await api.delete(`/tasks/${taskId}`);
            toast.success("Task deleted successfully!");
            handleTaskChanged();
        } catch (error) {
            console.error("Error deleting task:", error);
            toast.error("Failed to delete task. Please try again later.");
        }
    }

    const updateTask = async () => {
        try {
            setIsEditing(false);
            await api.put(`/tasks/${task._id}`, {title: updateTaskTitle});
            toast.success("Task updated successfully!");
            handleTaskChanged();
        } catch (error) {
            console.error("Error updating task:", error);
            toast.error("Failed to update task. Please try again later.");
        }
    }

    const toggleTaskStatus = async () => {
        try {
            if (task.status === "active") {
                await api.put(`/tasks/${task._id}`, {status: "complete", completedAt: new Date().toISOString()});
                toast.success("Task marked as complete!");

            } else {
                await api.put(`/tasks/${task._id}`, {status: "active", completedAt: null});
                toast.success("Task marked as active!");
            }
            handleTaskChanged();
        } catch (error) {
            console.error("Error updating task status:", error);
            toast.error("Failed to update task status. Please try again later.");
        }
    }

    const handleKeyPress = async (e) => {
        if (e.key === 'Enter') {
            await updateTask();
        }
    }

  return (
    <Card className={cn(
        "p-4 bg-gradient border-0 shadow-custom-md hover:shadow-custom-large transition-all duration-200 animate-fade-in group",
        task.status === "complete" && "opcacity-70"
    )}
        style={{animationDelay: `${index * 50}ms`}}
    >
        <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" className={cn(
                "flex-shrink-0 size-8 rounded-full transtion-all duration-200",
                task.status === "complete" ? "text-success hover:text-success/80" : "text-muted-foreground hover:text-primary"
             )}
                onClick={toggleTaskStatus}>
                {
                    task.status === "complete" ? (
                        <CheckCircle2 size="5" />
                    ) : (
                        <Circle size="5" />
                    )
                }
             </Button>

            <div className="flex-1 min-w-0">
                {
                    isEditing ? (
                        <Input 
                            placeholder="Do something"
                            className="flex-1 h-12 text-base boder-border/50 focus:border-primary/50 focus:ring-primary/20"
                            type="text"
                            value={updateTaskTitle}
                            onChange={(e) => setUpdateTaskTitle(e.target.value)}
                            onKeyPress={handleKeyPress}
                            onBlur={() => {
                                setIsEditing(false);
                                setUpdateTaskTitle(task.title || "");
                            }}    />
                    ) : (
                        <p className={cn(
                            "text-base transtition-all duration-200",
                            task.status === "complete" ? "line-through text-muted-foreground" : "text-foreground"
                        )}>
                            {task.title}
                        </p>
                    )
                }
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar className="size-3 text-muted-foreground"  />
                    <span className="text-xs text-muted-foreground">
                        {new Date(task.createdAt).toLocaleString()}
                    </span>
                    {task.completedAt && (
                        <>
                            <span className="text-xs text-muted-foreground"> - </span>
                            <Calendar className="size-3 text-muted-foreground"/>
                            <span className="text-xs text-muted-foreground">
                                {new Date(task.completedAt).toLocaleString()}
                            </span>
                        </>
                    )}
                </div>
            </div>
          
            <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
                <Button variant="ghost" size="icon" 
                    onClick={() => {
                        setIsEditing(true);
                        setUpdateTaskTitle(task.title || "");
                    }}
                    className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info">
                    <SquarePen className="size-4  " />
                </Button>
                 <Button variant="ghost" size="icon" 
                    onClick={() => deleteTask(task._id)}
                    className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="size-4  " />
                </Button>
            </div>
        </div>
    </Card>
  )
}

export default TaskCard