import { Button, ThemeProvider } from "@hxnova/react-components";
import NovaTheme from "@hxnova/themes";
import { useState } from "react";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <ThemeProvider theme={NovaTheme}>
      <div>
        <h1>💖 Hello from React!</h1>
        <p>Welcome to your Electron + React application.</p>
        <Button onClick={() => setCount(count + 1)}>Count is: {count}</Button>
      </div>
    </ThemeProvider>
  );
}

export default App;
