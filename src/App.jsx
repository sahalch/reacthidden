import { useState } from "react";

function App() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setShowDetails(true)}>
        Show Details
      </button>

      {showDetails && (
        <p>
          This is the hidden text. It is displayed after clicking the button.
        </p>
      )}
    </div>
  );
}

export default App;