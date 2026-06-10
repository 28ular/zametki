import {useEffect, useState} from "react";
 import cls from '../../MainPage/styles/mainpage.module.scss'
import {useMain} from "../../../store/mainpageStore.js";
import {Select, Space} from "antd";
import { ToastContainer, toast } from 'react-toastify';


export const MainCreate = () => {


     const { todo, addTodo } = useMain()

    const [ password, setPassword ] = useState('')

    const pass = ['skebob', 'ular']

    const [vberidymodal, setvberidymodal] = useState(false)

    const [createModal, setCreateModal] = useState(true)

    const [ modal , setModal ] = useState(false)

    const [ toggle, setToggle ] = useState(false)


    const [title , setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [deadline , setDeadline] = useState('')
    const [ priority, setPriority ] = useState('low')
    const [errorPassword, setErrorPassword] = useState(false)
    const [ success, setSuccess ] = useState(false)



    const verify = () => {
        if ( !password ) {
            toast.warning('Заполните поле')
        }else if (pass.includes(password)) {
            toast.success('успешно!')
            setSuccess(true)
            setTimeout( () => {
                setSuccess(false)
            }, 1000)
            setPassword('')
            setTimeout( () => {
                setModal(true)
                setCreateModal(false)
            }, 1000)
            setToggle(false)
        }else {
            toast.error('Неверный Пароль!')
            setErrorPassword(true)
            setToggle(false)
            setTimeout(() => {
                setErrorPassword(false)
            }, 1500)
        }
    }

    const createTodo = () => {
        if ( !title || !description || !deadline) {
            toast.warning('Заполните все поля!')
            return;
        }

        if ( findDate ) {
            alert('asdl;kjaslkdjaskldjaslkjd')
        }


        addTodo({
            id: Date.now(),
            title: title,
            description: description,
            deadline: deadline,
            priority: priority,
        })
        setTitle('')
        setDescription('')
        setDeadline('')
        setModal(false)
        setCreateModal(true)
        setvberidymodal(false)
        toast.success('Успешно!')
    }

  const findDate = todo?.some((t) => t?.deadline === '2026-05-28')




    return (
        <>
            <ToastContainer/>
                <button className={cls.createBtn} onClick={() => setvberidymodal(prev => !prev)} >{ vberidymodal ? 'закрыть' : 'открыть' }</button>
            {
                vberidymodal && (
                    <div className={cls.create}>
                        {
                            createModal && (
                                <div className={cls.createContainer}>
                                    <h3 className={cls.txt} >Прежде чем создать Задачу докажите что у вас есть доступ к этому введите пароль, если у вас нету напишете и запросите доступ:<a
                                        href="https://t.me/uu_mrts"> написать Улару </a> </h3>
                                    <div className={cls.inputWrapper}>
                                        <input className={ errorPassword ? cls.errorInput : success ? cls.successInput : ''} type={ toggle ? 'text' : 'password'} value={password} onChange={ (e) => {
                                            setPassword(e.target.value)
                                            setErrorPassword(false)
                                        } }  />
                                        <span className={cls.toggle} onClick={() => setToggle(prev => !prev)}>{ toggle ? '❌' : '👀' }</span>
                                    </div>

                                    <button onClick={verify}>verify</button>
                                </div>
                            )
                        }
                        {
                            modal && (
                                <div className={cls.createContainer}>
                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="title..."
                                    />
                                    <input
                                        type="text"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="description..."
                                    />
                                    <input 
                                        type="date"
                                        value={deadline}
                                        onChange={(e) => setDeadline(e.target.value)}
                                        placeholder="deadline..."
                                    />
                                    <Space wrap>
                                        <Select
                                            defaultValue="low"
                                            style={{ width: 295, backgroundColor:'#333' , border: 'none', }}
                                            onChange={(value) => setPriority(value)}
                                            options={[
                                                { value: 'low', label: <span style={{color: 'green'}}> low </span> },
                                                { value: 'medium', label: <span style={{color: 'orange'}}> medium </span> },
                                                { value: 'high', label: <span style={{color: 'red'}}> high </span> },
                                            ]}
                                        />
                                    </Space>
                                    <button onClick={createTodo}>create</button>
                                </div>
                            )
                        }
                    </div>
                )
            }

        </>
    )
}