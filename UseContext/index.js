import { createContext, useContext } from "react";

const Context1 = createContext()
const Context2 = createContext()

const Child = () => {
  return (
    <div>
      <Child2/>
    </div>
  );
};

const Child2 = () => {
  return (
    <div>
      <Child3/>
    </div>
  );
};

const Child3 = () => {
  const Cont1 = useContext(Context1)
  const Cont2 = useContext(Context2)
  return (
    <div>
      <h1>Child3 : {Cont1.name}</h1>
      <h1>Child3 : {Cont2.name}</h1>
    </div>
  );
};

const App = () => {
  const data = {
    name : 'suchit',
    age : 22
  }
  const data2 = {
    name : 'gote',
    age : 23
  }

  return (
    <div>
      <Context1.Provider value={data} >
        <Context2.Provider value={data2} >
            <Child />
        </Context2.Provider>
      </Context1.Provider>
    </div>
  );
};

export default App;
