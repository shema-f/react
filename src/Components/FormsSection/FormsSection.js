import React, { useState } from 'react';

const FormsSection = () => {
  const [showDemo, setShowDemo] = useState({});

  const toggleDemo = (questionId) => {
    setShowDemo(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  // Question 11: Simple Login Form
  const LoginForm = () => {
    const [formData, setFormData] = useState({
      username: '',
      password: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Login attempt:', formData);
      alert(`Login attempted with:\nUsername: ${formData.username}\nPassword: ${formData.password}`);
    };

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    return (
      <form onSubmit={handleSubmit} style={{ maxWidth: '300px' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #3e3e42',
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #3e3e42',
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
        </div>
        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#007acc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Login
        </button>
      </form>
    );
  };

  // Question 12: Controlled Form with Display
  const ControlledForm = () => {
    const [inputValue, setInputValue] = useState('');

    return (
      <div>
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type something..."
            style={{
              padding: '0.5rem',
              border: '1px solid #3e3e42',
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4',
              width: '200px'
            }}
          />
        </form>
        <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#2d2d30', borderRadius: '4px' }}>
          <strong>Entered Value:</strong> {inputValue || 'Nothing yet...'}
        </div>
      </div>
    );
  };

  // Question 13: Form with Validation
  const ValidationForm = () => {
    const [formData, setFormData] = useState({
      email: '',
      password: ''
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
      const newErrors = {};
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
      
      // Password validation
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validateForm();
      
      if (Object.keys(newErrors).length === 0) {
        console.log('Form submitted:', formData);
        alert('Form submitted successfully!');
        setFormData({ email: '', password: '' });
        setErrors({});
      } else {
        setErrors(newErrors);
      }
    };

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
      // Clear error when user starts typing
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: ''
        });
      }
    };

    return (
      <form onSubmit={handleSubmit} style={{ maxWidth: '300px' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.email ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.email && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.email}</span>}
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.password ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.password && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.password}</span>}
        </div>
        
        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#007acc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Submit
        </button>
      </form>
    );
  };

  // Question 14: Multi-step Form
  const MultiStepForm = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
      name: '',
      address: '',
      payment: ''
    });

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Form submitted:', formData);
      alert('Registration Complete!\n' + JSON.stringify(formData, null, 2));
      setStep(1);
      setFormData({ name: '', address: '', payment: '' });
    };

    return (
      <div style={{ maxWidth: '400px' }}>
        <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: step === 1 ? 'bold' : 'normal', color: step === 1 ? '#007acc' : '#d4d4d4' }}>Step 1: Name</span>
          <span style={{ fontWeight: step === 2 ? 'bold' : 'normal', color: step === 2 ? '#007acc' : '#d4d4d4' }}>Step 2: Address</span>
          <span style={{ fontWeight: step === 3 ? 'bold' : 'normal', color: step === 3 ? '#007acc' : '#d4d4d4' }}>Step 3: Payment</span>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div>
              <h4>Personal Information</h4>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #3e3e42',
                    borderRadius: '4px',
                    backgroundColor: '#1e1e1e',
                    color: '#d4d4d4'
                  }}
                />
              </div>
              <button 
                type="button"
                onClick={nextStep}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#007acc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Next
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h4>Address Information</h4>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Address:</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #3e3e42',
                    borderRadius: '4px',
                    backgroundColor: '#1e1e1e',
                    color: '#d4d4d4',
                    resize: 'vertical'
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  type="button"
                  onClick={prevStep}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Back
                </button>
                <button 
                  type="button"
                  onClick={nextStep}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#007acc',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h4>Payment Information</h4>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Payment Method:</label>
                <select
                  name="payment"
                  value={formData.payment}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #3e3e42',
                    borderRadius: '4px',
                    backgroundColor: '#1e1e1e',
                    color: '#d4d4d4'
                  }}
                >
                  <option value="">Select Payment</option>
                  <option value="credit">Credit Card</option>
                  <option value="debit">Debit Card</option>
                  <option value="paypal">PayPal</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  type="button"
                  onClick={prevStep}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Back
                </button>
                <button 
                  type="submit"
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Submit
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    );
  };

  // Question 15: Checkbox Form
  const CheckboxForm = () => {
    const [selectedOptions, setSelectedOptions] = useState([]);
    
    const options = [
      'JavaScript',
      'React',
      'Node.js',
      'Python',
      'Java',
      'CSS'
    ];

    const handleCheckboxChange = (option) => {
      setSelectedOptions(prev =>
        prev.includes(option)
          ? prev.filter(item => item !== option)
          : [...prev, option]
      );
    };

    return (
      <div>
        <h4>Select your skills:</h4>
        <form style={{ marginBottom: '1rem' }}>
          {options.map((option, index) => (
            <div key={index} style={{ marginBottom: '0.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={selectedOptions.includes(option)}
                  onChange={() => handleCheckboxChange(option)}
                  style={{ marginRight: '0.5rem' }}
                />
                {option}
              </label>
            </div>
          ))}
        </form>
        
        <div style={{ padding: '1rem', backgroundColor: '#2d2d30', borderRadius: '4px' }}>
          <strong>Selected Options:</strong>
          {selectedOptions.length > 0 ? (
            <ul style={{ margin: '0.5rem 0 0 1rem' }}>
              {selectedOptions.map((option, index) => (
                <li key={index}>{option}</li>
              ))}
            </ul>
          ) : (
            <p style={{ margin: '0.5rem 0 0 0', color: '#6a9955' }}>No options selected</p>
          )}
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
      <h2>3. Forms Handling</h2>
      
      <Question
        number={11}
        title="Simple Login Form"
        description="Create a simple login form with fields for username and password."
        code={`const LoginForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
      />
      <button type="submit">Login</button>
    </form>
  );
};`}
      >
        <div className="demo-component">
          <LoginForm />
        </div>
      </Question>

      <Question
        number={12}
        title="Controlled Form with Display"
        description="Build a controlled form with a single input field and display the entered value below the form."
        code={`const ControlledForm = () => {
  const [inputValue, setInputValue] = useState('');

  return (
    <div>
      <form>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type something..."
        />
      </form>
      <div>
        <strong>Entered Value:</strong> {inputValue}
      </div>
    </div>
  );
};`}
      >
        <div className="demo-component">
          <ControlledForm />
        </div>
      </Question>

      <Question
        number={13}
        title="Form with Validation"
        description="Design a form with validation for email and password fields."
        code={`const ValidationForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      // Submit form
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields with error display */}
    </form>
  );
};`}
      >
        <div className="demo-component">
          <ValidationForm />
        </div>
      </Question>

      <Question
        number={14}
        title="Multi-step Form"
        description="Create a multi-step form where users can fill in details step-by-step (e.g., name, address, and payment information)."
        code={`const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', address: '', payment: ''
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {step === 1 && (
        <div>
          <input name="name" value={formData.name} onChange={handleChange} />
          <button type="button" onClick={nextStep}>Next</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <textarea name="address" value={formData.address} onChange={handleChange} />
          <button type="button" onClick={prevStep}>Back</button>
          <button type="button" onClick={nextStep}>Next</button>
        </div>
      )}
      {step === 3 && (
        <div>
          <select name="payment" value={formData.payment} onChange={handleChange}>
            <option value="credit">Credit Card</option>
            <option value="debit">Debit Card</option>
          </select>
          <button type="button" onClick={prevStep}>Back</button>
          <button type="submit">Submit</button>
        </div>
      )}
    </form>
  );
};`}
      >
        <div className="demo-component">
          <MultiStepForm />
        </div>
      </Question>

      <Question
        number={15}
        title="Checkbox Form"
        description="Build a form with multiple checkbox inputs and display the selected options."
        code={`const CheckboxForm = () => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const options = ['JavaScript', 'React', 'Node.js', 'Python'];

  const handleCheckboxChange = (option) => {
    setSelectedOptions(prev =>
      prev.includes(option)
        ? prev.filter(item => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div>
      <form>
        {options.map((option, index) => (
          <label key={index}>
            <input
              type="checkbox"
              checked={selectedOptions.includes(option)}
              onChange={() => handleCheckboxChange(option)}
            />
            {option}
          </label>
        ))}
      </form>
      <div>
        <strong>Selected:</strong> {selectedOptions.join(', ')}
      </div>
    </div>
  );
};`}
      >
        <div className="demo-component">
          <CheckboxForm />
        </div>
      </Question>

      <div className="explanation">
        <h4>Forms Handling in React:</h4>
        <p><strong>Controlled Components:</strong> Form elements whose value is controlled by React state.</p>
        <p><strong>Uncontrolled Components:</strong> Form elements that maintain their own internal state.</p>
        <p><strong>Form Validation:</strong> Checking user input for correctness before submission.</p>
        <p><strong>Multi-step Forms:</strong> Breaking complex forms into smaller, manageable steps.</p>
        <p><strong>Checkbox Handling:</strong> Managing multiple selections with array state.</p>
      </div>
    </div>
  );
};

export default FormsSection;