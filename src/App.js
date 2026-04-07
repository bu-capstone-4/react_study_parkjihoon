

import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

//할일
// [{
//   id: String,
//   text: String,
//   completed : Boolean,
// }]

function App() {
  const [inputValue, setInputValue] = useState('')
  const [todos, setTodos] = useState([]); 

  const addTodo = (e) => {
    e.preventDefault();

    const newTodo = {  
      id: new Date().toString(),
      text:  inputValue,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodo = (id) => { //todo에서 id 가져오고 업데이트 하고 싶은 id 가 일치할 경우 새롭게 객체 추가
    setTodos(
      todos.map((todo) => 
        todo.id === id ? {...todo, completed: !todo.completed} : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(
      todos.filter(todo => todo.id !== id)
    );
  };

  console.log(inputValue);
  return (
   <div className='app'>
      <div className='todo-container'>
        <header className='header'>
          <h1>TODO LIST</h1>
          <p className='subTitle'> 일정을 체계적으로 관리</p>
        </header>
        <form className='input-form' onSubmit={(addTodo)}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="새로운 할일을 적어주세요..."
            className="todo-input"
          />
          <button type="submit" className="add-button">
            추가
          </button>

        </form>
        <div className='todo-list'>
          {
            todos.length === 0?(
              <div className='empty-state'> 아직 할 일이 없습니다.</div>
            ) : (
              todos.map((todo) => 
              <div
              key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <label className="todo-checkBox">
                    <input
                      type='checkbox'
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                </label>
                <span className='todo-text'>{todo.text}</span>
                <button
                  className="delete-button"
                  onClick={() => deleteTodo(todo.id)}
                >
                  삭제
                </button>
              </div>
            ))
          }
        </div>
      </div>
   </div>  
  )
}

export default App;
