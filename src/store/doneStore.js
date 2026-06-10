import {create} from "zustand";
import {persist} from "zustand/middleware";

export const useDone = create(persist((set) => ({
    done: [],
    addDone: (task) => set((state) => ({
        done: [
            ...state.done,
            {
                ...task, completed:true
            }
        ]
    }))


}
),
    {
    name: 'done-app'
    }
))