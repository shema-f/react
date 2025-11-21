import React, { useState } from 'react';

const RegistrationForms = () => {
  const [showDemo, setShowDemo] = useState({});

  const toggleDemo = (questionId) => {
    setShowDemo(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  // Question 26: Lecturer Registration
  const LecturerRegistration = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      subject: '',
      phone: ''
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
      const newErrors = {};
      
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
      
      if (!formData.subject.trim()) {
        newErrors.subject = 'Subject is required';
      }
      
      const phoneRegex = /^\d+$/;
      if (!formData.phone) {
        newErrors.phone = 'Phone number is required';
      } else if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = 'Phone number must contain only digits';
      } else if (formData.phone.length < 10) {
        newErrors.phone = 'Phone number must be at least 10 digits';
      }
      
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validateForm();
      
      if (Object.keys(newErrors).length === 0) {
        console.log('Lecturer registration:', formData);
        alert('Lecturer registered successfully!');
        setFormData({ name: '', email: '', subject: '', phone: '' });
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
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: ''
        });
      }
    };

    return (
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <h4>Lecturer Registration</h4>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.name ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.name && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.name}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email *</label>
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
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Subject *</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.subject ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.subject && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.subject}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.phone ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.phone && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.phone}</span>}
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
          Register Lecturer
        </button>
      </form>
    );
  };

  // Question 27: Student Registration
  const StudentRegistration = () => {
    const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      studentId: '',
      dateOfBirth: ''
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
      const newErrors = {};
      
      if (!formData.firstName.trim()) {
        newErrors.firstName = 'First name is required';
      }
      
      if (!formData.lastName.trim()) {
        newErrors.lastName = 'Last name is required';
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
      
      const studentIdRegex = /^[a-zA-Z0-9]+$/;
      if (!formData.studentId) {
        newErrors.studentId = 'Student ID is required';
      } else if (!studentIdRegex.test(formData.studentId)) {
        newErrors.studentId = 'Student ID must be alphanumeric';
      }
      
      if (!formData.dateOfBirth) {
        newErrors.dateOfBirth = 'Date of birth is required';
      }
      
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validateForm();
      
      if (Object.keys(newErrors).length === 0) {
        console.log('Student registration:', formData);
        alert('Student registered successfully!');
        setFormData({ firstName: '', lastName: '', email: '', studentId: '', dateOfBirth: '' });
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
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: ''
        });
      }
    };

    return (
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <h4>Student Registration</h4>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>First Name *</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.firstName ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.firstName && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.firstName}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Last Name *</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.lastName ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.lastName && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.lastName}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email *</label>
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
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Student ID *</label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.studentId ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.studentId && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.studentId}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Date of Birth *</label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.dateOfBirth ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.dateOfBirth && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.dateOfBirth}</span>}
        </div>

        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Register Student
        </button>
      </form>
    );
  };

  // Question 28: Driver Registration
  const DriverRegistration = () => {
    const [formData, setFormData] = useState({
      name: '',
      licenseNumber: '',
      phone: '',
      vehicleType: ''
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
      const newErrors = {};
      
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      }
      
      if (!formData.licenseNumber.trim()) {
        newErrors.licenseNumber = 'License number is required';
      }
      
      const phoneRegex = /^\d+$/;
      if (!formData.phone) {
        newErrors.phone = 'Phone number is required';
      } else if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = 'Phone number must contain only digits';
      }
      
      if (!formData.vehicleType) {
        newErrors.vehicleType = 'Vehicle type is required';
      }
      
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validateForm();
      
      if (Object.keys(newErrors).length === 0) {
        console.log('Driver registration:', formData);
        alert('Driver registered successfully!');
        setFormData({ name: '', licenseNumber: '', phone: '', vehicleType: '' });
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
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: ''
        });
      }
    };

    return (
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <h4>Driver Registration</h4>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.name ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.name && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.name}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>License Number *</label>
          <input
            type="text"
            name="licenseNumber"
            value={formData.licenseNumber}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.licenseNumber ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.licenseNumber && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.licenseNumber}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.phone ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.phone && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.phone}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Vehicle Type *</label>
          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.vehicleType ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          >
            <option value="">Select Vehicle Type</option>
            <option value="car">Car</option>
            <option value="truck">Truck</option>
            <option value="motorcycle">Motorcycle</option>
            <option value="bus">Bus</option>
          </select>
          {errors.vehicleType && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.vehicleType}</span>}
        </div>

        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#ffc107',
            color: '#212529',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Register Driver
        </button>
      </form>
    );
  };

  // Question 29: Book Registration
  const BookRegistration = () => {
    const [formData, setFormData] = useState({
      bookTitle: '',
      author: '',
      isbn: '',
      publishedYear: ''
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
      const newErrors = {};
      
      if (!formData.bookTitle.trim()) {
        newErrors.bookTitle = 'Book title is required';
      }
      
      if (!formData.author.trim()) {
        newErrors.author = 'Author is required';
      }
      
      if (!formData.isbn.trim()) {
        newErrors.isbn = 'ISBN is required';
      }
      
      const yearRegex = /^\d{4}$/;
      if (!formData.publishedYear) {
        newErrors.publishedYear = 'Published year is required';
      } else if (!yearRegex.test(formData.publishedYear)) {
        newErrors.publishedYear = 'Year must be a four-digit number';
      } else {
        const year = parseInt(formData.publishedYear);
        const currentYear = new Date().getFullYear();
        if (year < 1000 || year > currentYear) {
          newErrors.publishedYear = 'Please enter a valid year';
        }
      }
      
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validateForm();
      
      if (Object.keys(newErrors).length === 0) {
        console.log('Book registration:', formData);
        alert('Book registered successfully!');
        setFormData({ bookTitle: '', author: '', isbn: '', publishedYear: '' });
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
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: ''
        });
      }
    };

    return (
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <h4>Book Registration</h4>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Book Title *</label>
          <input
            type="text"
            name="bookTitle"
            value={formData.bookTitle}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.bookTitle ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.bookTitle && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.bookTitle}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Author *</label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.author ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.author && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.author}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>ISBN *</label>
          <input
            type="text"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.isbn ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.isbn && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.isbn}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Published Year *</label>
          <input
            type="number"
            name="publishedYear"
            value={formData.publishedYear}
            onChange={handleChange}
            min="1000"
            max={new Date().getFullYear()}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.publishedYear ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.publishedYear && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.publishedYear}</span>}
        </div>

        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#6f42c1',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Register Book
        </button>
      </form>
    );
  };

  // Question 30: Module Registration
  const ModuleRegistration = () => {
    const [formData, setFormData] = useState({
      moduleName: '',
      moduleCode: '',
      description: '',
      credits: ''
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
      const newErrors = {};
      
      if (!formData.moduleName.trim()) {
        newErrors.moduleName = 'Module name is required';
      }
      
      if (!formData.moduleCode.trim()) {
        newErrors.moduleCode = 'Module code is required';
      }
      
      if (!formData.description.trim()) {
        newErrors.description = 'Description is required';
      }
      
      const creditsRegex = /^\d+$/;
      if (!formData.credits) {
        newErrors.credits = 'Credits are required';
      } else if (!creditsRegex.test(formData.credits)) {
        newErrors.credits = 'Credits must be a numeric value';
      } else if (parseInt(formData.credits) <= 0) {
        newErrors.credits = 'Credits must be greater than 0';
      }
      
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validateForm();
      
      if (Object.keys(newErrors).length === 0) {
        console.log('Module registration:', formData);
        alert('Module registered successfully!');
        setFormData({ moduleName: '', moduleCode: '', description: '', credits: '' });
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
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: ''
        });
      }
    };

    return (
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <h4>Module Registration</h4>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Module Name *</label>
          <input
            type="text"
            name="moduleName"
            value={formData.moduleName}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.moduleName ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.moduleName && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.moduleName}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Module Code *</label>
          <input
            type="text"
            name="moduleCode"
            value={formData.moduleCode}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.moduleCode ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.moduleCode && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.moduleCode}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.description ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4',
              resize: 'vertical'
            }}
          />
          {errors.description && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.description}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Credits *</label>
          <input
            type="number"
            name="credits"
            value={formData.credits}
            onChange={handleChange}
            min="1"
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${errors.credits ? '#dc3545' : '#3e3e42'}`,
              borderRadius: '4px',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
          {errors.credits && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{errors.credits}</span>}
        </div>

        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#e83e8c',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Register Module
        </button>
      </form>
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
      <h2>Registration Forms</h2>
      
      <Question
        number={26}
        title="Lecturer Registration Form"
        description="Create a registration form for lecturers with fields for Name, Email, Subject, Phone Number. Add validation for email format and phone number."
        code={`const LecturerRegistration = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', phone: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    const phoneRegex = /^\\d+$/;
    
    if (!formData.name) newErrors.name = 'Name required';
    if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.subject) newErrors.subject = 'Subject required';
    if (!phoneRegex.test(formData.phone)) newErrors.phone = 'Only digits allowed';
    
    return newErrors;
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields with validation */}
    </form>
  );
};`}
      >
        <div className="demo-component">
          <LecturerRegistration />
        </div>
      </Question>

      <Question
        number={27}
        title="Student Registration Form"
        description="Create a registration form for students with fields for First Name, Last Name, Email, Student ID, Date of Birth. Validate Student ID to ensure alphanumeric characters."
        code={`const StudentRegistration = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', 
    studentId: '', dateOfBirth: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const studentIdRegex = /^[a-zA-Z0-9]+$/;
    
    if (!formData.firstName) newErrors.firstName = 'First name required';
    if (!formData.lastName) newErrors.lastName = 'Last name required';
    if (!studentIdRegex.test(formData.studentId)) {
      newErrors.studentId = 'Must be alphanumeric';
    }
    
    return newErrors;
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Student form fields */}
    </form>
  );
};`}
      >
        <div className="demo-component">
          <StudentRegistration />
        </div>
      </Question>

      <Question
        number={28}
        title="Driver Registration Form"
        description="Create a registration form for drivers with fields for Name, License Number, Phone Number, Vehicle Type. Add dropdown for vehicle type selection."
        code={`const DriverRegistration = () => {
  const [formData, setFormData] = useState({
    name: '', licenseNumber: '', phone: '', vehicleType: ''
  });

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={formData.name} onChange={handleChange} />
      <input name="licenseNumber" value={formData.licenseNumber} onChange={handleChange} />
      <input name="phone" value={formData.phone} onChange={handleChange} />
      <select name="vehicleType" value={formData.vehicleType} onChange={handleChange}>
        <option value="">Select Vehicle</option>
        <option value="car">Car</option>
        <option value="truck">Truck</option>
        <option value="motorcycle">Motorcycle</option>
      </select>
      <button type="submit">Register Driver</button>
    </form>
  );
};`}
      >
        <div className="demo-component">
          <DriverRegistration />
        </div>
      </Question>

      <Question
        number={29}
        title="Book Registration Form"
        description="Create a registration form for books with fields for Book Title, Author, ISBN, Published Year. Validate that Published Year is a four-digit number."
        code={`const BookRegistration = () => {
  const [formData, setFormData] = useState({
    bookTitle: '', author: '', isbn: '', publishedYear: ''
  });

  const validateForm = () => {
    const newErrors = {};
    const yearRegex = /^\\d{4}$/;
    
    if (!formData.bookTitle) newErrors.bookTitle = 'Title required';
    if (!formData.author) newErrors.author = 'Author required';
    if (!yearRegex.test(formData.publishedYear)) {
      newErrors.publishedYear = 'Must be 4-digit year';
    }
    
    return newErrors;
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Book form fields */}
    </form>
  );
};`}
      >
        <div className="demo-component">
          <BookRegistration />
        </div>
      </Question>

      <Question
        number={30}
        title="Module Registration Form"
        description="Create a registration form for modules with fields for Module Name, Module Code, Description, Credits. Ensure Credits field accepts only numeric values and is required."
        code={`const ModuleRegistration = () => {
  const [formData, setFormData] = useState({
    moduleName: '', moduleCode: '', description: '', credits: ''
  });

  const validateForm = () => {
    const newErrors = {};
    const creditsRegex = /^\\d+$/;
    
    if (!formData.moduleName) newErrors.moduleName = 'Module name required';
    if (!formData.moduleCode) newErrors.moduleCode = 'Module code required';
    if (!creditsRegex.test(formData.credits)) {
      newErrors.credits = 'Must be numeric';
    }
    
    return newErrors;
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Module form fields */}
    </form>
  );
};`}
      >
        <div className="demo-component">
          <ModuleRegistration />
        </div>
      </Question>

      <div className="explanation">
        <h4>Form Best Practices:</h4>
        <p><strong>Controlled Components:</strong> All form inputs should be controlled by React state.</p>
        <p><strong>Validation:</strong> Implement both client-side and server-side validation.</p>
        <p><strong>User Feedback:</strong> Provide clear error messages and success feedback.</p>
        <p><strong>Accessibility:</strong> Use proper labels, error descriptions, and ARIA attributes.</p>
        <p><strong>Security:</strong> Sanitize inputs and use HTTPS for form submissions.</p>
      </div>
    </div>
  );
};

export default RegistrationForms;