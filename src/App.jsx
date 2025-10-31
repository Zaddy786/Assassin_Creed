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
  const [currentExpression, setCurrentExpression] = useState('0');
  const [currentExpressionValue, setCurrentExpressionValue] = useState('0');
  const [currentTheme, setCurrentTheme] = useState('dark-active');
  if (currentTheme === 'dark-active') {
    document.body.style.backgroundColor = '#242424';
  }
  if (currentTheme === 'light-active') {
    document.body.style.backgroundColor = 'whitesmoke';
  }

  return (
    <div className={`container ${currentTheme}`}>
      <Theme currentTheme={currentTheme} setCurrentTheme={setCurrentTheme} />
      <Expressions
        currentTheme={currentTheme}
        currentExpression={currentExpression}
        currentExpressionValue={currentExpressionValue}
      />
      <Numpad
        currentTheme={currentTheme}
        currentExpression={currentExpression}
        currentExpressionValue={currentExpressionValue}
        setCurrentExpression={setCurrentExpression}
        setCurrentExpressionValue={setCurrentExpressionValue}
      />
    </div>
  );
}
function Numpad({
  currentTheme,
  currentExpression,
  currentExpressionValue,
  setCurrentExpression,
  setCurrentExpressionValue,
}) {
  return (
    <div className={`numpad ${currentTheme}`}>
      <button
        className="pink-digit"
        onClick={() => {
          setCurrentExpression('0');
          setCurrentExpressionValue('0');
        }}
      >
        AC
      </button>
      <button className="pink-digit">+/-</button>
      <button className="pink-digit">
        <Percent />
      </button>
      <button>
        <Divide className="red-digit" />
      </button>
      <button
        onClick={() =>
          setCurrentExpression((currentExpression) => currentExpression + '7')
        }
      >
        7
      </button>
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
function Expressions({
  currentTheme,
  currentExpression,
  currentExpressionValue,
}) {
  return (
    <div className={`expressions ${currentTheme}`}>
      <div className="currentExpression">{currentExpression}</div>
      <div className="currentValue">{currentExpressionValue}</div>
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
