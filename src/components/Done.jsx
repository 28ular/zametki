import {useDone} from "../store/doneStore.js";

export const Done = () => {

    const { done } = useDone()

    return  (
        <>

        0<h1>Done</h1>
        <hr/>


            { done.length === 0 &&  <p>пока пусто</p> }
        <div>
            {
                done?.map((d) =>
                    <div>
                        <span>{d?.title}</span>
                        <span>{ d?.deadline }</span>
                        <span>{ d.priority }</span>
                    </div>
                )
            }
        </div>
        </>
    )
}