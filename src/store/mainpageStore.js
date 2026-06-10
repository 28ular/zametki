import {create} from "zustand";
import {persist} from "zustand/middleware";

export const useMain = create(persist((set) => ({
    todo: [],
    addTodo: (todos) => set((state) => ({
        todo: [
            ...state.todo, { ...todos, completed: false}
        ]
    })),
    removeTodo: (id) => set((state) => ({
        todo: state.todo.filter((t) => t.id !== id)
    })),
    toggleTodo: (id) => set((state) => ({
        todo: state.todo.map((t) => t.id === id ? { ...t, completed: !t.completed} : t``)
    }))
}), {name: 'todo-storage'}))


