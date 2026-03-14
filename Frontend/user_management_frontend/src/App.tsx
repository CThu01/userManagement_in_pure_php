import { Button } from "./components/ui/button";

function App() {
  return (
    <>
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold underline align-middle">
          Hello world
        </h1>
        <Button variant="default" size="lg">
          Hello World
        </Button>
      </div>
    </>
  );
}

export default App;
