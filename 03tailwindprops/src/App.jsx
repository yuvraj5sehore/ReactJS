import Card from "./Components/Card";

function App() {
  let obj = {
    name:"yuvraj",
    age:23
  }

  return (
    <>
      <h1 className="bg-green-400 text-black p-4 rounded-xl mb-4">Tailwind test</h1>
      <Card username='Yuvraj Thakur' btnText = "click me"/>
      <Card username="shourya" btnText = "visit me"/>
    </>
  );
}

export default App;
