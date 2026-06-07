import { useEffect, useState } from "react"
import ChatRoom from "./ChatRoom"
import "./App.css"

export default function App(){
  const [joined, setJoined] = useState(false)
  const [uid, setUid] = useState("")
  const [usrname, setUsrname] = useState("")

  function joinRoomAction(formData){
    setUsrname(formData.get("username"))
    setJoined(!joined)
  }

  function JoinRoom(){
    return(<form id="join-from" action={joinRoomAction}>
        <input type="text" id="username" name="username" />
        <button type="submit" id="join-btn">Join</button>
    </form>)
  }

  useEffect(()=>{
    if(joined == true){
      let rndm_uid = Date.now()
      setUid(rndm_uid)
    }
  }, [joined])



  return(<>
  <h1 id="main-header">X-MEN 2.0</h1>

    {joined==false? <JoinRoom /> : <ChatRoom username={usrname} id={uid}/> }

    
  </>
  )
}