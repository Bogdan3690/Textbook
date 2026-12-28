import { nanoid } from "nanoid"

export const addTask = text => {
    return{
        type : "tasks/addTask",
        payload: {
            id: nanoid(),
            text: "Learn HTML and CSS", 
            completed: true 
        }
    }
}

export const deleteTask = (taskId) => {
    return{
        type : "tasks/deleteTask",
        payload: taskId        
    }
}

export const toggleCompletedTask = (taskId) => {
    return{
        type : "tasks/toggleCompletedTask",
        payload: taskId 
    }
}

export const setStatusFilter = (value) => {
    return{
        type : "tasks/setStatusFilter",
        payload: taskId 
    }
}