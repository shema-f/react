import React, { useState, useMemo, memo, useCallback, useEffect } from 'react';

const MemoSection = () => {
  const [showDemo, setShowDemo] = useState({});

  const toggleDemo = (questionId) => {
    setShowDemo(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  // Question 21: Basic React.memo usage
  const RegularChild = ({ value }) => {
    console.log('🔁 RegularChild rendered');
    return (
      <div style={{ 
        padding: '1rem', 
        background: 'var(--bg-tertiary)', 
        borderRadius: '8px',
        border: '2px solid var(--danger)',
        margin: '0.5rem 0'
      }}>
        <strong>Regular Child:</strong> {value}
        <div style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '0.5rem' }}>
          🔄 Re-renders when parent re-renders
        </div>
      </div>
    );
  };

  const MemoizedChild = memo(({ value }) => {
    console.log('✅ MemoizedChild rendered');
    return (
      <div style={{ 
        padding: '1rem', 
        background: 'var(--bg-tertiary)', 
        borderRadius: '8px',
        border: '2px solid var(--success)',
        margin: '0.5rem 0'
      }}>
        <strong>Memoized Child:</strong> {value}
        <div style={{ fontSize: '0.8rem', color: 'var(--success)', marginTop: '0.5rem' }}>
          💾 Only re-renders when props change
        </div>
      </div>
    );
  });

  const ParentWithMemo = () => {
    const [count, setCount] = useState(0);
    const [value, setValue] = useState('Hello Memo!');

    return (
      <div className="demo-component">
        <h4>Parent Component</h4>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <div>
            <p><strong>Count:</strong> {count}</p>
            <button 
              onClick={() => setCount(count + 1)}
              style={{ marginRight: '0.5rem' }}
            >
              Increment Count
            </button>
          </div>
          <div>
            <p><strong>Value:</strong> {value}</p>
            <button onClick={() => setValue(value + '!')}>
              Change Value
            </button>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <div>
            <h5 style={{ color: 'var(--danger)' }}>Regular Child</h5>
            <RegularChild value={value} />
          </div>
          <div>
            <h5 style={{ color: 'var(--success)' }}>Memoized Child</h5>
            <MemoizedChild value={value} />
          </div>
        </div>
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'var(--bg-secondary)',
          borderRadius: '8px',
          fontSize: '0.9rem'
        }}>
          <strong>💡 Observation:</strong> Check the browser console to see when each component re-renders.
          The memoized child only re-renders when the "Change Value" button is clicked, not when "Increment Count" is clicked.
        </div>
      </div>
    );
  };

  // Question 22: Memoized Counter List
  const ExpensiveListItem = memo(({ item, index }) => {
    // Simulate expensive computation
    const startTime = performance.now();
    while (performance.now() - startTime < 5) {
      // Artificial delay to simulate heavy computation (5ms)
    }

    return (
      <div style={{ 
        padding: '0.75rem', 
        border: '1px solid var(--border-primary)', 
        margin: '0.25rem 0',
        background: 'var(--bg-tertiary)',
        borderRadius: '6px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span>{item}</span>
        <span style={{ 
          fontSize: '0.8rem', 
          color: 'var(--text-muted)',
          background: 'var(--primary)',
          padding: '0.2rem 0.5rem',
          borderRadius: '4px'
        }}>
          Index: {index}
        </span>
      </div>
    );
  });

  const CounterWithMemoList = () => {
    const [count, setCount] = useState(0);
    const [items] = useState([
      'React Components',
      'Event Handling', 
      'Forms & Validation',
      'React Router',
      'Performance Optimization',
      'Custom Hooks',
      'Context API',
      'State Management'
    ]);

    return (
      <div className="demo-component">
        <h4>Counter with Memoized List</h4>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <p style={{ margin: 0 }}><strong>Counter:</strong> {count}</p>
          <button onClick={() => setCount(count + 1)}>
            Increment Counter
          </button>
          <button onClick={() => setCount(0)} style={{ background: 'var(--bg-tertiary)' }}>
            Reset
          </button>
        </div>
        
        <div style={{ marginTop: '1rem' }}>
          <h5>Memoized List (expensive rendering):</h5>
          <div style={{ maxHeight: '300px', overflowY: 'auto', marginTop: '1rem' }}>
            {items.map((item, index) => (
              <ExpensiveListItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'var(--bg-secondary)',
          borderRadius: '8px',
          fontSize: '0.9rem'
        }}>
          <strong>🎯 Performance:</strong> Each list item has an artificial 5ms delay to simulate expensive rendering.
          Thanks to React.memo, the list items don't re-render when the counter changes, maintaining smooth performance.
        </div>
      </div>
    );
  };

  // Question 23: Heavy Calculation with useMemo
  const HeavyCalculationComponent = () => {
    const [number, setNumber] = useState(10);
    const [random, setRandom] = useState(0);
    const [calculations, setCalculations] = useState({ withMemo: 0, withoutMemo: 0 });

    // Expensive calculation - without memoization
    const expensiveCalculationWithoutMemo = (num) => {
      console.log('🔴 Calculating WITHOUT memo...');
      setCalculations(prev => ({ ...prev, withoutMemo: prev.withoutMemo + 1 }));
      
      let result = 0;
      // Simulate heavy calculation
      for (let i = 0; i < 1000000; i++) {
        result += num * Math.sqrt(i) * Math.sin(i);
      }
      return result.toFixed(2);
    };

    // Expensive calculation - with memoization
    const memoizedResult = useMemo(() => {
      console.log('🟢 Calculating WITH memo...');
      setCalculations(prev => ({ ...prev, withMemo: prev.withMemo + 1 }));
      
      let result = 0;
      // Simulate heavy calculation
      for (let i = 0; i < 1000000; i++) {
        result += number * Math.sqrt(i) * Math.sin(i);
      }
      return result.toFixed(2);
    }, [number]);

    return (
      <div className="demo-component">
        <h4>Heavy Calculation with useMemo</h4>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>
            <strong>Enter a number for calculation: </strong>
          </label>
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(parseInt(e.target.value) || 1)}
            style={{
              padding: '0.5rem',
              border: '1px solid var(--border-primary)',
              borderRadius: '4px',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              width: '150px'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <button onClick={() => setRandom(Math.random())}>
            Force Re-render (random: {random.toFixed(4)})
          </button>
          <button onClick={() => setCalculations({ withMemo: 0, withoutMemo: 0 })}>
            Reset Counters
          </button>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ 
            padding: '1rem', 
            background: 'var(--bg-tertiary)', 
            borderRadius: '8px',
            border: '2px solid var(--danger)'
          }}>
            <h5 style={{ color: 'var(--danger)' }}>Without useMemo</h5>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
              {expensiveCalculationWithoutMemo(number)}
            </p>
            <div style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>
              Calculations: {calculations.withoutMemo}
            </div>
            <small>Recalculates on every render</small>
          </div>

          <div style={{ 
            padding: '1rem', 
            background: 'var(--bg-tertiary)', 
            borderRadius: '8px',
            border: '2px solid var(--success)'
          }}>
            <h5 style={{ color: 'var(--success)' }}>With useMemo</h5>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
              {memoizedResult}
            </p>
            <div style={{ fontSize: '0.8rem', color: 'var(--success)' }}>
              Calculations: {calculations.withMemo}
            </div>
            <small>Only recalculates when number changes</small>
          </div>
        </div>

        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'var(--bg-secondary)',
          borderRadius: '8px',
          fontSize: '0.9rem'
        }}>
          <strong>⚡ Performance Insight:</strong> Click "Force Re-render" multiple times and observe the calculation counters.
          The memoized version only recalculates when the input number changes, while the non-memoized version recalculates on every render.
        </div>
      </div>
    );
  };

  // Question 24: Memoized Todo List
  const TodoItem = memo(({ todo, onToggle, onDelete }) => {
    console.log(`📝 TodoItem "${todo.text}" rendered`);
    return (
      <li style={{ 
        padding: '1rem', 
        margin: '0.5rem 0', 
        border: '2px solid var(--border-primary)',
        backgroundColor: todo.completed ? 'var(--success)' : 'var(--bg-tertiary)',
        borderRadius: '8px',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.3s ease'
      }} 
      onClick={() => onToggle(todo.id)}
      >
        <span style={{ 
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? 'white' : 'var(--text-primary)',
          flex: 1
        }}>
          {todo.text}
        </span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span style={{ 
            fontSize: '0.8rem', 
            background: todo.completed ? 'white' : 'var(--primary)',
            color: todo.completed ? 'var(--success)' : 'white',
            padding: '0.2rem 0.5rem',
            borderRadius: '4px'
          }}>
            {todo.completed ? '✅ Done' : '⏳ Pending'}
          </span>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDelete(todo.id);
            }}
            style={{
              background: 'var(--danger)',
              color: 'white',
              border: 'none',
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.8rem'
            }}
          >
            Delete
          </button>
        </div>
      </li>
    );
  });

  const MemoizedTodoList = () => {
    const [todos, setTodos] = useState([
      { id: 1, text: 'Learn React.memo', completed: true },
      { id: 2, text: 'Build a todo app', completed: false },
      { id: 3, text: 'Master useCallback', completed: false },
      { id: 4, text: 'Optimize performance', completed: false }
    ]);
    const [input, setInput] = useState('');
    const [renderCount, setRenderCount] = useState(0);

    // Force re-render counter
    useEffect(() => {
      setRenderCount(prev => prev + 1);
    }, []);

    const addTodo = () => {
      if (input.trim()) {
        setTodos([...todos, { 
          id: Date.now(), 
          text: input, 
          completed: false 
        }]);
        setInput('');
      }
    };

    const toggleTodo = (id) => {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ));
    };

    const deleteTodo = (id) => {
      setTodos(todos.filter(todo => todo.id !== id));
    };

    // Memoize the functions to prevent unnecessary re-renders
    const memoizedToggleTodo = useCallback(toggleTodo, [todos]);
    const memoizedDeleteTodo = useCallback(deleteTodo, [todos]);

    return (
      <div className="demo-component">
        <h4>Memoized Todo List</h4>
        
        <div style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          marginBottom: '1rem',
          flexWrap: 'wrap' 
        }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Add a new todo..."
            style={{
              padding: '0.75rem',
              border: '1px solid var(--border-primary)',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              flex: 1,
              minWidth: '200px'
            }}
          />
          <button onClick={addTodo}>
            Add Todo
          </button>
          <button 
            onClick={() => setInput('')}
            style={{ background: 'var(--bg-tertiary)' }}
          >
            Clear
          </button>
        </div>

        <div style={{ 
          marginBottom: '1rem', 
          padding: '0.5rem',
          background: 'var(--bg-secondary)',
          borderRadius: '4px',
          fontSize: '0.9rem'
        }}>
          <strong>Parent re-render count:</strong> {renderCount}
        </div>
        
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {todos.map(todo => (
            <TodoItem 
              key={todo.id} 
              todo={todo} 
              onToggle={memoizedToggleTodo}
              onDelete={memoizedDeleteTodo}
            />
          ))}
        </ul>

        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'var(--bg-secondary)',
          borderRadius: '8px',
          fontSize: '0.9rem'
        }}>
          <strong>🔍 Check the console</strong> to see when todo items re-render. 
          With proper memoization and useCallback, items only re-render when their own state changes, 
          not when other todos change or when adding new todos.
        </div>
      </div>
    );
  };

  // Question 25: Live Time Updates with Memo
  const StaticUI = memo(() => {
    console.log('📊 StaticUI rendered');
    return (
      <div style={{ 
        padding: '1.5rem', 
        backgroundColor: 'var(--bg-tertiary)', 
        margin: '1rem 0',
        border: '2px solid var(--success)',
        borderRadius: '12px'
      }}>
        <h5 style={{ color: 'var(--success)', marginBottom: '1rem' }}>Static Content (Memoized)</h5>
        <p>This component is wrapped with React.memo and doesn't depend on any changing props.</p>
        <p>It should only render once and never re-render unnecessarily.</p>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ textAlign: 'center', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem' }}>⚛️</div>
            <strong>React</strong>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem' }}>🚀</div>
            <strong>Fast</strong>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem' }}>💾</div>
            <strong>Memoized</strong>
          </div>
        </div>
      </div>
    );
  });

  const LiveTimeWithMemo = () => {
    const [time, setTime] = useState(new Date());
    const [renderCount, setRenderCount] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setTime(new Date());
      }, 1000);

      return () => clearInterval(interval);
    }, []);

    // Count parent re-renders
    useEffect(() => {
      setRenderCount(prev => prev + 1);
    }, []);

    return (
      <div className="demo-component">
        <h4>Live Time with Memoized Static Parts</h4>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <div style={{ 
            padding: '1rem', 
            backgroundColor: 'var(--primary)', 
            color: 'white',
            textAlign: 'center',
            borderRadius: '12px',
            flex: 1,
            minWidth: '200px'
          }}>
            <h3 style={{ margin: 0 }}>Live Time</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
              {time.toLocaleTimeString()}
            </div>
          </div>
          
          <div style={{ 
            padding: '1rem', 
            backgroundColor: 'var(--bg-tertiary)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Parent Re-renders</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
              {renderCount}
            </div>
          </div>
        </div>
        
        <StaticUI />
        
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'var(--bg-secondary)',
          borderRadius: '8px',
          fontSize: '0.9rem'
        }}>
          <strong>🎯 Optimization:</strong> The time updates every second, causing the parent component to re-render.
          However, the <code>StaticUI</code> component is memoized and doesn't re-render because its props don't change.
          Check the console to see that StaticUI only renders once!
        </div>
      </div>
    );
  };

  const Question = ({ number, title, description, children, code }) => (
    <div className="question">
      <div className="question-header">
        <h3 className="question-title">{title}</h3>
        <span className="question-number">Q{number}</span>
      </div>
      <p className="question-description">{description}</p>
      
      <div className="code-container">
        <div className="code-header">
          <span className="code-title">Solution Code</span>
          <button 
            className="demo-toggle"
            onClick={() => toggleDemo(number)}
          >
            {showDemo[number] ? 'Hide Demo' : 'Show Demo'}
          </button>
        </div>
        <div className="code-content">
          <pre className="code-editor">{code}</pre>
          {showDemo[number] && (
            <div className="live-demo">
              <div className="demo-title">Live Demo</div>
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <h2>5. React.memo & Performance Optimization</h2>
      
      <Question
        number={21}
        title="Basic React.memo Usage"
        description="Create a parent component that passes a property to a child component. Use React.memo to prevent the child component from re-rendering unnecessarily."
        code={`import { memo } from 'react';

// Regular child component (re-renders with parent)
const RegularChild = ({ value }) => {
  console.log('RegularChild rendered');
  return <div>Regular Child: {value}</div>;
};

// Memoized child component (only re-renders when props change)
const MemoizedChild = memo(({ value }) => {
  console.log('MemoizedChild rendered');
  return <div>Memoized Child: {value}</div>;
});

// Parent component
const ParentComponent = () => {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState('Hello');

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <button onClick={() => setValue(value + '!')}>Change Value</button>
      <RegularChild value={value} />
      <MemoizedChild value={value} />
    </div>
  );
};`}
      >
        <ParentWithMemo />
      </Question>

      <Question
        number={22}
        title="Memoized Counter with List"
        description="Build a component that displays a counter. Use React.memo to optimize a list of unrelated items from re-rendering."
        code={`const ExpensiveListItem = memo(({ item, index }) => {
  // Simulate expensive rendering
  const startTime = performance.now();
  while (performance.now() - startTime < 5) {
    // Artificial delay
  }
  
  return (
    <div style={{ padding: '0.5rem', border: '1px solid #ccc' }}>
      {item} (Index: {index})
    </div>
  );
});

const CounterWithMemoList = () => {
  const [count, setCount] = useState(0);
  const [items] = useState(['Item 1', 'Item 2', 'Item 3']);

  return (
    <div>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      
      {items.map((item, index) => (
        <ExpensiveListItem key={index} item={item} index={index} />
      ))}
    </div>
  );
};`}
      >
        <CounterWithMemoList />
      </Question>

      <Question
        number={23}
        title="Heavy Calculation with useMemo"
        description="Create a 'heavy calculation' component that uses useMemo to optimize performance by caching expensive computations."
        code={`const HeavyCalculationComponent = () => {
  const [number, setNumber] = useState(1);
  const [random, setRandom] = useState(0);

  // Memoized expensive calculation
  const memoizedResult = useMemo(() => {
    console.log('Calculating with memo...');
    let result = 0;
    
    // Simulate heavy computation
    for (let i = 0; i < 1000000; i++) {
      result += number * Math.sqrt(i);
    }
    
    return result.toFixed(2);
  }, [number]); // Only recalculate when number changes

  return (
    <div>
      <input 
        value={number} 
        onChange={(e) => setNumber(e.target.value)} 
      />
      <button onClick={() => setRandom(Math.random())}>
        Force Re-render
      </button>
      
      <div>
        <h4>With useMemo: {memoizedResult}</h4>
        <h4>Without useMemo: {expensiveCalculation(number)}</h4>
      </div>
    </div>
  );
};`}
      >
        <HeavyCalculationComponent />
      </Question>

      <Question
        number={24}
        title="Memoized Todo List"
        description="Build a todo list app where the list component is memoized to prevent re-renders when the input changes, using both React.memo and useCallback."
        code={`const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  console.log(\`TodoItem "\${todo.text}" rendered\`);
  
  return (
    <li onClick={() => onToggle(todo.id)}>
      <span style={{ 
        textDecoration: todo.completed ? 'line-through' : 'none' 
      }}>
        {todo.text}
      </span>
      <button onClick={(e) => {
        e.stopPropagation();
        onDelete(todo.id);
      }}>
        Delete
      </button>
    </li>
  );
});

const MemoizedTodoList = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  // Memoize callback functions with useCallback
  const memoizedToggleTodo = useCallback((id) => {
    setTodos(todos => todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  const memoizedDeleteTodo = useCallback((id) => {
    setTodos(todos => todos.filter(todo => todo.id !== id));
  }, []);

  return (
    <div>
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
      />
      
      {todos.map(todo => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onToggle={memoizedToggleTodo}
          onDelete={memoizedDeleteTodo}
        />
      ))}
    </div>
  );
};`}
      >
        <MemoizedTodoList />
      </Question>

      <Question
        number={25}
        title="Live Time with Static Memoization"
        description="Implement a component that shows live time updates but prevents unnecessary re-renders of static UI parts using React.memo."
        code={`const StaticUI = memo(() => {
  console.log('StaticUI rendered');
  
  return (
    <div>
      <h5>Static Content</h5>
      <p>This component is memoized and won't re-render unnecessarily.</p>
      <p>It only depends on static props.</p>
    </div>
  );
});

const LiveTimeWithMemo = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h3>Live Time: {time.toLocaleTimeString()}</h3>
      <StaticUI />
    </div>
  );
};`}
      >
        <LiveTimeWithMemo />
      </Question>

      <div className="explanation">
        <h4>🎯 React Performance Optimization Guide</h4>
        
        <p><strong>React.memo:</strong> Higher-order component that memoizes functional components to prevent unnecessary re-renders when props don't change.</p>
        
        <p><strong>useMemo:</strong> Hook that memoizes expensive calculations and only recalculates when dependencies change. Perfect for:</p>
        <ul style={{ marginLeft: '1.5rem', marginBottom: '1rem' }}>
          <li>Heavy computations and transformations</li>
          <li>Complex object/array creations</li>
          <li>API response processing</li>
        </ul>
        
        <p><strong>useCallback:</strong> Hook that memoizes functions to prevent unnecessary re-renders of child components. Essential when:</p>
        <ul style={{ marginLeft: '1.5rem', marginBottom: '1rem' }}>
          <li>Passing functions as props to memoized children</li>
          <li>Functions are dependencies of other hooks</li>
          <li>Optimizing context providers</li>
        </ul>
        
        <p><strong>When to use memoization:</strong></p>
        <ul style={{ marginLeft: '1.5rem', marginBottom: '1rem' }}>
          <li>Large lists or tables</li>
          <li>Expensive components with heavy rendering</li>
          <li>Components that re-render frequently with same props</li>
          <li>Pure functional components</li>
        </ul>
        
        <p><strong>When NOT to use memoization:</strong></p>
        <ul style={{ marginLeft: '1.5rem' }}>
          <li>Simple components where memoization overhead outweighs benefits</li>
          <li>Components that always receive new props</li>
          <li>Components with frequently changing state</li>
          <li>Small components with minimal rendering cost</li>
        </ul>
        
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'rgba(99, 102, 241, 0.1)',
          borderLeft: '4px solid var(--primary)',
          borderRadius: '4px'
        }}>
          <strong>💡 Pro Tip:</strong> Always measure performance before and after optimization. Use React DevTools Profiler to identify actual bottlenecks rather than prematurely optimizing everything.
        </div>
      </div>
    </div>
  );
};

export default MemoSection;