// Creating a slice here

import {createSlice, nanoid} from 'redux/toolkit';


const initialState = {
    todos : [{id: 1, text: "Hello World"}]
}

export const todoslice =({
    name : 'todo',
    initialState,
    reducers: {
        addTodo: (state,action) => {
            const todo = {
                id : nanoid(),
                text : "Hello World"
            }
        },
        removeTodo: () => {},
    }
})