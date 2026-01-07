import "./App.css";
import Badge from "./components/Badge";

function App() {
  return (
    <div id="root">
      <h1>My Badge App</h1>

      <Badge label="Course" value="React" />
      <Badge label="Week" value="1" />
      <Badge label="Topic" value="Props" />
      <Badge label="Student" value="Somaya" />
    </div>
  );
}

export default App;
