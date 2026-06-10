import cls from './header.module.scss'
import img from '../imagess/ghost-face.png'
import {useDone} from "../store/doneStore.js";
import {useNavigate} from "react-router-dom";

export const Header = () => {

    const { done } = useDone()

    const navigate = useNavigate()

    return  (
        <>

            <div className={ cls.header }>
                <div className={cls.logo}>
                    <img src={img} alt="ghost-face"/>
                </div>

                <li className={cls.list}>
                    <li>main</li>
                    <li>Sabubu</li>
                    <li onClick={() => navigate('/done')} className=" infobos ">done <div className=" info ">{done.length}</div></li>
                </li>
            </div>

        </>
    )
}