import React from 'react'
import { Card } from "./ui/card"
import { Circle } from "lucide-react"

const TaskEmptyState = ({filter}) => {
  return (
    <Card className="p-8 text-center boreder-0 gradient-card shadow-custom-md">
        <div className="space-y-3">
            <Circle className="mx-auto size-12 text-muted-foreground"/>
            <div className="">
                <h3 className="font-medium text-foreground">
                    {
                        filter === "active" ? "No active tasks found." :
                        filter === "completed" ? "No completed tasks found." :
                        "No tasks found."
                    }
                </h3>
                <p className="text-sm text-muted-foreground">
                    {
                        filter === "active" ? "You have no active tasks. Enjoy your free time!" :
                        filter === "completed" ? "You have not completed any tasks yet. Start completing tasks to see them here!" :
                        "You have no tasks. Add a new task to get started!"
                    }
                </p>
            </div>
        </div>
    </Card>
  )
}

export default TaskEmptyState