import ApnaButton from "./apnaButton";

function App() {
  const name = "Rahul sharma"
  let x = 50
  let y = 50

  function fruit() {
    return "Apple"
  }
  return (

    <div>
      <h1>hello Rahul sharma</h1>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis inventore cumque voluptatibus odit excepturi totam aperiam minus dicta quasi saepe?</p>
      <button>click me</button>
      <h1>Good Morning {name}</h1>
      <h1>{x + y}</h1>
      <h1>{Fruit()}</h1>
    </div>
  )

}

export default App;