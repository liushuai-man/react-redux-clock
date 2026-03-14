import Clock from './components/clock';
import { useDispatch } from 'react-redux';
import { decrement, increment, reset } from './store/modules/counter';
import { useSelector } from 'react-redux';
import type { RootState } from './store/index';



function App() {
    const count = useSelector((state: RootState) => state.counter.value);
    const dispatch = useDispatch();
    return (
  <div className="App">
      <h1>Counter Clock</h1>
      <Clock />
      <div className="counter">
        <button onClick={() => dispatch(decrement())}>-</button>
        <span>{count}</span>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
 )
}

export default App
