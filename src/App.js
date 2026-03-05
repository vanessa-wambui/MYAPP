import './App.css';
import Firstcomponent from './components/Firstcomponent';
import Secondcomponent from './components/Secondcomponent';
import Thirdcomponent from'./components/Thirdcomponent';
import Fourthcomponent from './components/Fourthcomponent';
import Fifthcomponent from './components/Fifthcomponent';
import Sixthcomponent from './components/Sixthcomponent';




function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to learning reactjs
        </h1>
        <h2>React is fun</h2>
      </header>
      {/*below we render it*/}
      <Firstcomponent />
      <Secondcomponent />
      <Thirdcomponent />
      <Fourthcomponent />
      <Fifthcomponent />
      <Sixthcomponent />

    </div>
  );
}

export default App;


//jsx - javascript html css coder
//create two other components i,e contact us and help component and style the with ur own content and render em on App.js component



