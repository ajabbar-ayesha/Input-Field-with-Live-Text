import React,{ useState} from "react";

function App(){
  const [text , setText] = useState("");

  return(
    <div className="input">
      <h1>type something:</h1>
      <input type="text"
        value={text}
        onChange={(e) => {setText(e.target.value)
          console.log(e.target.value)
        } }
        placeholder="Type here something..."
        className="text"/>
      <p className="pera">you type : {text}</p>
    </div>
  )
}

export default App;


