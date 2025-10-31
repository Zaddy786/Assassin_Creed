import React from 'react';
import { useState } from 'react';
import { Sun, Moon, RotateCcw } from 'lucide-react';

import './App.css';

function App() {
  const [currentExpression, setCurrentExpression] = useState('');
  const [currentExpressionValue, setCurrentExpressionValue] = useState('');
  const [currentTheme, setCurrentTheme] = useState('dark');
  return (
    <div className={`container ${currentTheme}`}>
      <Theme />
      <Expressions />
      <Numpad />
    </div>
  );
}
function Numpad() {
  return (
    <div className="numpad">
      <button>AC</button>
      <button>+/-</button>
      <button>%</button>
      <button>@</button>
      <button>7</button>
      <button>8</button>
      <button>9</button>
      <button>x</button>
      <button>4</button>
      <button>5</button>
      <button>6</button>
      <button>-</button>
      <button>1</button>
      <button>2</button>
      <button>3</button>
      <button>+</button>
      <button>
        <RotateCcw />
      </button>
      <button>0</button>
      <button>.</button>
      <button>=</button>
    </div>
  );
}
function Expressions() {
  return (
    <div className="expressions">
      <div className="currentExpression">0</div>
      <div className="currentValue">0</div>
    </div>
  );
}
function Theme() {
  return (
    <div className="app-theme">
      <button className="light">
        <Sun />
      </button>
      <button className="dark">
        <Moon />
      </button>
    </div>
  );
}
export default App;
