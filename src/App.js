import React from "react";

function App() {
  function showMessage() {
    alert("Hello from React!");
  }

  return (
    <div>
      <button onClick={showMessage} >Click Me</button>
    </div>
  );
}

export default App;
