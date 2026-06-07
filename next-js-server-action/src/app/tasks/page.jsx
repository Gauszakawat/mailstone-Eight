import Addtask, { Addtasks } from '@/component/Addtask';
import Taskscard from '@/component/Taskscard';
import { createtask } from '@/li/Addtask';
import { gettask } from '@/li/task';
import React from 'react';

const taskpage = async () =>  {
    const tasks1 = await gettask();
    return (
        <div>
            <h1>task : {tasks1.length}</h1>
             <Addtasks createtask={createtask}></Addtasks>
            <div className='grid grid-cols-3' >
                {
                    tasks1.map(task=>(<Taskscard key={task.id} task={task}></Taskscard>))
                }
            </div>
           
        </div>
    );
};

export default taskpage;