import BuggyCounter from "./components/BuggyCounter";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {

  return (

    <ErrorBoundary>

      <BuggyCounter />

    </ErrorBoundary>

  );

}

export default App;