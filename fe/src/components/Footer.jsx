import React from 'react'

const Footer = ({completedTasksCount, activeTasksCount}) => {
  return <>
        {completedTasksCount + activeTasksCount > 0 && (
            <div className="text-center">
                <p className="text-sm text-muted-foreground">
                    {
                        completedTasksCount > 0 && (
                            <>
                                Nicesu gamemu! You have completed <span className="font-medium text-success">{completedTasksCount} task{completedTasksCount > 1 ? 's' : ''}</span>.
                                {activeTasksCount > 0 && ` Keep going! You have ${activeTasksCount} active task${activeTasksCount > 1 ? 's' : ''} left.`}
                            </>
                        )
                    }
                </p>
            </div>
        )}
        {completedTasksCount === 0 && activeTasksCount === 0 && (
            <>  
                Start by adding a new task to your list and boost your productivity!
            </>
        )}
    </>
}

export default Footer