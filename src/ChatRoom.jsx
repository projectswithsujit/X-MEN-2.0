
export default function ChatRoom({ id, username }) {

    
    let cid = `#${id}`;
    var ws = new WebSocket(
        `wss://x-men-2-back-end.onrender.com/ws/${id}/${username}`
    );



    ws.onopen = () => {
      console.log("CONNECTED")
    }

    ws.onclose = () => {
      console.log("CLOSED")
    }

    ws.onerror = (e) => {
      console.log("ERROR", e)
    }



    ws.onmessage = function (event) {
        var messages = document.getElementById('messages')
        var message = document.createElement('li')
        var content = document.createTextNode(event.data)
    

        let text;
        console.log(event)
        const [client, usr, says, ...messageParts] = event.data.split(" ");
        text = messageParts.join(' ')


        if (says == "joined") {
                text = `${usr} joined X-MEN`
                message.className = "left"
                content.textContent = text
                message.appendChild(content)
                messages.appendChild(message) 
                return
            }

        if (usr == username) {
            message.className = "me"
            content.textContent = ` ${text}`
        }
        else {
            if (says == "left") {
                text = `${usr} left X-MEN`
                message.className = "left"
            }


            else {
                message.className = "others"
                var usernameInMessage = document.createElement('span')
                usernameInMessage.textContent = `${usr} :`
                message.appendChild(usernameInMessage)
            }
            content.textContent = `${text}`
        }
        message.appendChild(content)
        messages.appendChild(message)
    };

    function sendMessage(event) {
        var input = document.getElementById("messageText")
        ws.send(input.value)
        input.value = ''
        event.preventDefault()
    }

    function MessageBox() {
        return (<form action="" onSubmit={() => { sendMessage(event) }}>
            <input type="text" id="messageText" />
            <button>Send</button>
        </form>)
    }

    return (<>
        <ul id='messages'>
        </ul>
        Online: <span id="onlineCount">0</span>
        <MessageBox />

    </>)
}
