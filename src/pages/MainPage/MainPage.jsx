import {useEffect, useState} from "react";
import data from '../../db/DataCardDescriptions/maindata.json'
import cls from '../MainPage/styles/mainpage.module.scss'
import {useMain} from "../../store/mainpageStore.js";
import {MainCreate} from "./ui/MainCreate.jsx";
import {MdOutlineDateRange} from "react-icons/md";
import AOS from 'aos';
import 'aos/dist/aos.css'
import {useDone} from "../../store/doneStore.js";
import {toast} from "react-toastify";


export const MainPage =  () => {

    const { todo , addTodo , removeTodo , toggleTodo } = useMain();
    const { addDone } = useDone()

    const pass = ['skebob', 'ular', '']

    const [ password, setPassword ] = useState('')

    useEffect(()=>{
        AOS.init({})
    }, [])


    const verify = () => {
        if ( pass.includes(password) ) {
            alert('welcome back');
            setPassword('');
        }else {
            alert(' error ');
        }
    }
    const datas = [
        {
            title: 'John',
        }
    ]

    const dataas = [...[...todo].reverse(), ...data]


    return (
        <>
            <div className="container">
                <div className={cls.wrapper}>
                    <div className={cls.create}>
                        <MainCreate/>
                    </div>
                </div>
                {
                    dataas?.map((c) => (
                            <div data-aos={'zoom-in'}  key={c.id || Math.random()} className={` ${cls.mainpage} ${c.priority} `}>
                                <div className={cls.card}>
                                    <div className={cls.title}>
                                        <span>{ c.title || 'не заполнил'}</span>
                                        <span className={c.priority === 'low' ? 'lowText' : c.priority === 'medium' ? 'mediumText' : 'highText' } >{ c.priority }</span>
                                    </div>
                                    <hr className={cls.hr}/>
                                    <p className={cls.description}>{ c.description || 'не заполнил' }</p>
                                    <div className={cls.deadline}>
                                        <span>
                                            <MdOutlineDateRange /> { c.deadline }
                                            <span style={{ marginLeft: '130px' } }>статус: { c.completed ? <span style={{ color: 'green' }}>выполнено</span> : <span style={{ color: 'black' }}>в процессе...</span> }</span>
                                        </span>
                                        <button onClick={() => {
                                            const noty = toast.success("Успешно!")
                                            addDone(c)
                                            setTimeout(() => {
                                                removeTodo(c.id)
                                            },200)
                                        }} >{ c?.completed ? '✅' : '❌' }</button>
                                    </div>
                                </div>
                            </div>
                    ))
                }
            </div>
        </>
    )
}