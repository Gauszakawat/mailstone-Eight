import tasks from '../data/task.json';

export const gettask = async ()=>{
    return tasks;
     
};
export const posttask = async (newtask)=>{
    newtask.id = tasks.length + 1;

    tasks.push(newtask);
    return { ok: true , message: 'task added done' }
}