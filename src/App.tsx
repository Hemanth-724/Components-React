import MyComponent from "./Components/MyComponents";
import TakComponents from "./Components/TaskComponents.tsx";
import CardTwo from "./Components/card_component-2.tsx";

function App() {
  return (
    <div className="container mt-5">
      
      <MyComponent />

      <div className="row mt-4">
        
        <div className="col-md-6">
          <TakComponents />
        </div>

        <div className="col-md-6">
          <CardTwo />
        </div>

      </div>

    </div>
  );
}

export default App;