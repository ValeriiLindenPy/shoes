import './App.css'
import RedButton from "./RedButton.tsx";

const alertMsg = () => {
    alert("Hello World!")
}

function App() {


  return (
    <>
      <h1>Shoes New</h1>
        <RedButton message={alertMsg}/>
    </>
  )
}

export default App
