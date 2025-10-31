import React from 'react';
import { useState } from 'react';
import {
  Sun,
  Moon,
  RotateCcw,
  Plus,
  Minus,
  X,
  Equal,
  Divide,
  Percent,
} from 'lucide-react';

import './App.css';

function App() {
  const [currentExpression, setCurrentExpression] = useState('');
  const [currentExpressionValue, setCurrentExpressionValue] = useState('');
  const [currentTheme, setCurrentTheme] = useState('dark-active');
  return (
    <div className={`container ${currentTheme}`}>
      <Theme currentTheme={currentTheme} setCurrentTheme={setCurrentTheme} />
      <Expressions currentTheme={currentTheme} />
      <Numpad currentTheme={currentTheme} />
    </div>
  );
}
function Numpad({ currentTheme }) {
  return (
    <div className={`numpad ${currentTheme}`}>
      <button className="pink-digit">AC</button>
      <button>+/-</button>
      <button>
        <Percent />
      </button>
      <button>
        <Divide className="red-digit" />
      </button>
      <button>7</button>
      <button>8</button>
      <button>9</button>
      <button>
        <X className="red-digit" />
      </button>
      <button>4</button>
      <button>5</button>
      <button>6</button>
      <button>
        <Minus className="red-digit" />
      </button>
      <button>1</button>
      <button>2</button>
      <button>3</button>
      <button>
        <Plus className="red-digit" />
      </button>
      <button>
        <RotateCcw />
      </button>
      <button>0</button>
      <button>.</button>
      <button>
        <Equal className="red-digit" />
      </button>
    </div>
  );
}
function Expressions({ currentTheme }) {
  return (
    <div className={`expressions ${currentTheme}`}>
      <div className="currentExpression">0</div>
      <div className="currentValue">0</div>
    </div>
  );
}
function Theme({ currentTheme, setCurrentTheme }) {
  return (
    <div className={`app-theme ${currentTheme}`}>
      <button
        className="light"
        onClick={() =>
          currentTheme === 'dark-active'
            ? setCurrentTheme('light-active')
            : 'dark-active'
        }
      >
        <Sun />
      </button>
      <button
        className="dark"
        onClick={() =>
          currentTheme === 'light-active'
            ? setCurrentTheme('dark-active')
            : 'light-active'
        }
      >
        <Moon />
      </button>
    </div>
  );
}
export default App;
