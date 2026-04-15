import React, { useState } from 'react'
import './OverLay.css'

const OverLay = ({setUser, user, getUser, setAssingValue}) => {
    let [name, setName] = useState("")
    let [cls, setCls] = useState("")
    let overlayHide = ()=>{
        setCls("slideup")
        let {...obj} = user;
        if(user.first==""){
            obj.first = name;
            setAssingValue("X")
            setUser(prev=> { return {...prev, first : name}})
        }else{
            obj.second = name;
            setAssingValue("O")
            setUser(prev=> { return {...prev, second : name}})
        }

        getUser(obj);
    }

    return (
        <>
            <div class={"loader-overlay " +cls}>
                <div class="loader-spinner">
                    <input value={name} onChange={(e)=>setName(e.target.value)} type='text' placeholder='Insert Your Name' />
                    <button onClick={overlayHide}>GO</button>
                </div>
            </div>
        </>
    )
}

export default OverLay