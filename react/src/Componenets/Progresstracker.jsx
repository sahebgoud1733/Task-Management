export default function Progresstracker({ tasks }) {
    const completedTask = tasks.filter((t) => t.completed).length;
    const totalTasks = tasks.length;
    const percentage = totalTasks === 0 ? 0 : (completedTask / totalTasks) * 100;

    return (
        <div>
            <p>
                {completedTask} of {totalTasks} tasks completed
            </p>
            <div className="Progress-bar">
                <div 
                    className="progress"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
}
