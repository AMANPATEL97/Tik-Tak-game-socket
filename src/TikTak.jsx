import React, { useEffect, useRef, useState } from 'react'
import "./TikTak.css"
import Tile from './Tile'
import io from 'socket.io-client'
import OverLay from './OverLay'

const socket = io.connect("http://192.168.0.108:3000")

const WinArr = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]

const TikTak = () => {
    let box = useRef();
    let [user, setUser] = useState({
        first: "",
        second: ""
    });
    let [arr, setArr] = useState(Array.from({ length: 9 }))

    let [currPlayer, setCurrPlayer] = useState("f")

    let [winMsg, setWinMsg] = useState("");
    let [errMsg, setErrMsg] = useState("");

    let [assignValue, setAssingValue] = useState("")
    let [winOverLay, setWinOverLay] = useState(false)


    let getUser = (obj) => {
        socket.emit("user", obj)
    }

    useEffect(() => {
        socket.on("usertoclient", (data) => {
            setUser(data)

        })
    }, [])

    useEffect(() => {
        socket.on("clickarrtoclick", (data) => {
            setArr(data)
            setCurrPlayer(prev => prev == "f" ? "s" : "f")
        })
    })

    useEffect(() => {
        socket.on("winmsgtoclient", (data) => {
            setWinMsg(data)
            setWinOverLay(true)
        })
    }, [])

    useEffect(() => {
        socket.on("cursortoclient", () => {
            box.current.classList.remove("cursor-hide")
        })
    }, [])

    useEffect(()=>{
        socket.on("reloadtoclinet", ()=>{
             window.location.reload();
        })
    },[])


    let clickHandler = (value) => {


        let tempArr = [...arr];

        if (tempArr[value] != undefined) {
            setErrMsg("You Already Click");
            return;
        }


        let place = assignValue;
        tempArr[value] = place;
        setArr(tempArr);
        setCurrPlayer(prev => prev == "f" ? "s" : "f")
        CheckWinFun(tempArr, place);

    }

    let CheckWinFun = (tempArr, place) => {

        for (let i of WinArr) {
            if (tempArr[i[0]] == place && tempArr[i[1]] == place && tempArr[i[2]] == place) {
                setWinOverLay(true)
                if (place == "X") {
                    socket.emit("winmsg", user.first + " WIN")
                    setWinMsg(user.first + " WIN")
                }
                else {
                    socket.emit("winmsg", user.second + " WIN")
                    setWinMsg(user.second + " WIN")
                }

                break;
            }
        }
        socket.emit("clickarr", tempArr)
        box.current.classList.add("cursor-hide")
        socket.emit("cursor", true)
    }

    let restart = ()=>{
        socket.emit("reload", true)
        window.location.reload();
    }

    return (
        <>
            {
                winOverLay
                    ?
                    <div className='winoverlay d-flex justify-content-center align-items-center flex-column'>
                        <h1 className='display-1 text-light fw-bold'>{winMsg}</h1>
                        <button onClick={restart} className='btn btn-lg btn-light'>Restart</button>
                    </div>
                    :
                    ''
            }
            <OverLay user={user} setAssingValue={setAssingValue} setUser={setUser} getUser={getUser}  />
            <div className="container d-flex align-items-center" style={{ height: "100dvh", width: "100%" }}>
                <div className="d-flex justify-content-center" style={{ width: "100%" }}>
                    <div className="col-md-5 col-sm-12 col-12">
                        <h1 className='text-center text-light'>{winMsg}</h1>
                        <div className='d-flex justify-content-between'>

                            <h4 className={'py-1 px-3 text-danger ' + (currPlayer == "f" ? "bg-light" : "")}>{user.first} : X</h4>
                            <h4 className={'py-1 px-3 text-danger ' + (currPlayer == "s" ? "bg-light" : "")}>{user.second} : O</h4>
                        </div>
                        <div ref={box} className="card p-3" style={{ backgroundColor: "#DFD0B8", width: "100%" }}>
                            <div className='d-flex justify-content-between m-2 flex-wrap' style={{ height: 550 }}>
                                {
                                    arr.map((item, index) => <Tile item={item} index={index} onClick={clickHandler} />)
                                }

                            </div>
                            <h2>{errMsg}</h2>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default TikTak

