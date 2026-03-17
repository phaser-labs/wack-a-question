import { dataGameWhackAQuestion } from "./data/data-game-whack-a-question";
import { GameWhackAQuestion } from "./game-whack-a-question";


function App() {

  return (
    <div id="app">
      <GameWhackAQuestion data={dataGameWhackAQuestion} />
    </div>
  );
}

export default App;
