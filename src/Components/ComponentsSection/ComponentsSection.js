import React, { useState } from 'react';

// Question 1: Welcome and Date components
const WelcomeMessage = () => <h3>Welcome to React Assignment!</h3>;

const CurrentDate = () => {
  const [date] = useState(new Date());
  return <p>Current Date: {date.toLocaleDateString()}</p>;
};

// Question 2: Parent and Child components for hobbies
const HobbiesList = ({ hobbies }) => {
  return (
    <div>
      <h4>My Hobbies:</h4>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
};

const ParentHobbyComponent = () => {
  const hobbies = ['Reading', 'Coding', 'Gaming', 'Music', 'Sports'];
  return <HobbiesList hobbies={hobbies} />;
};

// Question 3: Reusable Button component
const CustomButton = ({ text, color, onClick }) => {
  return (
    <button 
      onClick={onClick}
      style={{
        backgroundColor: color,
        color: 'white',
        padding: '0.5rem 1rem',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        margin: '0.5rem'
      }}
    >
      {text}
    </button>
  );
};

// Question 4: Profile Card component
const ProfileCard = ({ name, age, email }) => {
  return (
    <div className="demo-component">
      <h3>Profile Card</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
};

// Question 5: List with .map()
const ItemList = ({ items }) => {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
};

const ComponentsSection = () => {
  const [showDemo, setShowDemo] = useState({});
  const items = ['Apple', 'Banana', 'Orange', 'Grapes', 'Mango'];

  const toggleDemo = (questionId) => {
    setShowDemo(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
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
      <h2>1. Components</h2>
      
      <Question
        number={1}
        title="Welcome Message and Current Date"
        description="Create a functional component that displays a welcome message and another component that displays the current date."
        code={`// Welcome Component
const WelcomeMessage = () => <h3>Welcome to React Assignment!</h3>;

// Current Date Component
const CurrentDate = () => {
  const [date] = useState(new Date());
  return <p>Current Date: {date.toLocaleDateString()}</p>;
};`}
      >
        <div className="demo-component">
          <WelcomeMessage />
          <CurrentDate />
        </div>
      </Question>

      <Question
        number={2}
        title="Parent-Child Hobbies List"
        description="Build a parent component with a list of hobbies and a child component that displays each hobby."
        code={`// Child Component
const HobbiesList = ({ hobbies }) => {
  return (
    <div>
      <h4>My Hobbies:</h4>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
};

// Parent Component
const ParentHobbyComponent = () => {
  const hobbies = ['Reading', 'Coding', 'Gaming', 'Music', 'Sports'];
  return <HobbiesList hobbies={hobbies} />;
};`}
      >
        <div className="demo-component">
          <ParentHobbyComponent />
        </div>
      </Question>

      <Question
        number={3}
        title="Reusable Custom Button"
        description="Create a reusable button component with customizable text and color props."
        code={`const CustomButton = ({ text, color, onClick }) => {
  return (
    <button 
      onClick={onClick}
      style={{
        backgroundColor: color,
        color: 'white',
        padding: '0.5rem 1rem',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        margin: '0.5rem'
      }}
    >
      {text}
    </button>
  );
};

// Usage
<CustomButton text="Click Me" color="#007acc" onClick={() => alert('Button clicked!')} />
<CustomButton text="Delete" color="#dc3545" onClick={() => alert('Delete action!')} />`}
      >
        <div className="demo-component">
          <CustomButton 
            text="Click Me" 
            color="#007acc" 
            onClick={() => alert('Button clicked!')} 
          />
          <CustomButton 
            text="Delete" 
            color="#dc3545" 
            onClick={() => alert('Delete action!')} 
          />
          <CustomButton 
            text="Success" 
            color="#28a745" 
            onClick={() => alert('Success!')} 
          />
        </div>
      </Question>

      <Question
        number={4}
        title="Profile Card Component"
        description="Design a profile card component that accepts name, age, and email as props."
        code={`const ProfileCard = ({ name, age, email }) => {
  return (
    <div className="profile-card">
      <h3>Profile Card</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
};

// Usage
<ProfileCard name="John Doe" age={28} email="john@example.com" />`}
      >
        <div className="demo-component">
          <ProfileCard name="John Doe" age={28} email="john@example.com" />
          <ProfileCard name="Jane Smith" age={32} email="jane@example.com" />
        </div>
      </Question>

      <Question
        number={5}
        title="List with .map() Function"
        description="Build a component to display a list of items using the .map() function."
        code={`const ItemList = ({ items }) => {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
};

// Usage
const items = ['Apple', 'Banana', 'Orange', 'Grapes', 'Mango'];
<ItemList items={items} />`}
      >
        <div className="demo-component">
          <h4>Fruit List:</h4>
          <ItemList items={items} />
        </div>
      </Question>

      <div className="explanation">
        <h4>Key Concepts Explained:</h4>
        <p><strong>Functional Components:</strong> Modern React uses function components with hooks instead of class components.</p>
        <p><strong>Props:</strong> Data passed from parent to child components. They are read-only.</p>
        <p><strong>JSX:</strong> JavaScript XML syntax that lets you write HTML-like code in JavaScript.</p>
        <p><strong>map() Function:</strong> Used to iterate over arrays and render lists of components.</p>
        <p><strong>Component Reusability:</strong> Creating components that can be reused with different props.</p>
      </div>
    </div>
  );
};

export default ComponentsSection;