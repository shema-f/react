import React, { useState } from 'react';
import { Routes, Route, Link, useParams, Outlet } from 'react-router-dom';

// Product Details Component for Question 17
const ProductDetails = () => {
  const { id } = useParams();
  
  const products = {
    1: { name: 'Laptop', price: '$999', description: 'High-performance laptop' },
    2: { name: 'Phone', price: '$699', description: 'Latest smartphone' },
    3: { name: 'Tablet', price: '$399', description: 'Portable tablet' }
  };
  
  const product = products[id];

  return (
    <div className="demo-component">
      {product ? (
        <div>
          <h3>Product Details</h3>
          <p><strong>ID:</strong> {id}</p>
          <p><strong>Name:</strong> {product.name}</p>
          <p><strong>Price:</strong> {product.price}</p>
          <p><strong>Description:</strong> {product.description}</p>
        </div>
      ) : (
        <p>Product not found</p>
      )}
      <Link to="/routing-demo/products" style={{ color: '#007acc' }}>← Back to Products</Link>
    </div>
  );
};

// Blog Components for Question 20
const BlogMain = () => {
  const posts = [
    { id: 1, title: 'Getting Started with React', excerpt: 'Learn the basics of React...' },
    { id: 2, title: 'React Hooks Guide', excerpt: 'Master React Hooks...' },
    { id: 3, title: 'React Router Tutorial', excerpt: 'Learn client-side routing...' }
  ];

  return (
    <div>
      <h3>Blog Posts</h3>
      <ul>
        {posts.map(post => (
          <li key={post.id} style={{ marginBottom: '1rem' }}>
            <Link 
              to={`/routing-demo/blog/${post.id}`}
              style={{ color: '#007acc', textDecoration: 'none' }}
            >
              <strong>{post.title}</strong>
            </Link>
            <p style={{ margin: '0.25rem 0', color: '#d4d4d4' }}>{post.excerpt}</p>
          </li>
        ))}
      </ul>
      <Outlet />
    </div>
  );
};

const BlogPost = () => {
  const { postId } = useParams();
  
  const posts = {
    1: { title: 'Getting Started with React', content: 'This is the full content of post 1. React is a powerful JavaScript library for building user interfaces. It allows you to create reusable UI components.' },
    2: { title: 'React Hooks Guide', content: 'This is the full content of post 2. Hooks are functions that let you use state and other React features without writing a class. They were introduced in React 16.8.' },
    3: { title: 'React Router Tutorial', content: 'This is the full content of post 3. React Router is a standard library for routing in React. It enables navigation between views of different components.' }
  };
  
  const post = posts[postId];

  return (
    <div className="demo-component">
      {post ? (
        <div>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <Link to="/routing-demo/blog" style={{ color: '#007acc' }}>← Back to Blog</Link>
        </div>
      ) : (
        <p>Post not found</p>
      )}
    </div>
  );
};

// Main Routing Demo Component - REMOVED BrowserRouter wrapper
const RoutingDemo = () => {
  return (
    <div>
      {/* Navigation Bar for Question 18 */}
      <nav style={{ 
        backgroundColor: '#252526', 
        padding: '1rem',
        marginBottom: '1rem',
        borderBottom: '1px solid #3e3e42'
      }}>
        <Link to="/routing-demo" style={{ marginRight: '1rem', color: '#007acc', textDecoration: 'none' }}>Home</Link>
        <Link to="/routing-demo/about" style={{ marginRight: '1rem', color: '#007acc', textDecoration: 'none' }}>About</Link>
        <Link to="/routing-demo/contact" style={{ marginRight: '1rem', color: '#007acc', textDecoration: 'none' }}>Contact</Link>
        <Link to="/routing-demo/products" style={{ marginRight: '1rem', color: '#007acc', textDecoration: 'none' }}>Products</Link>
        <Link to="/routing-demo/blog" style={{ color: '#007acc', textDecoration: 'none' }}>Blog</Link>
      </nav>

      <Routes>
        <Route path="/routing-demo" element={
          <div className="demo-component">
            <h3>Home Page</h3>
            <p>Welcome to the routing demonstration!</p>
            <p>Navigate using the links above to see different pages and React Router features in action.</p>
          </div>
        } />
        <Route path="/routing-demo/about" element={
          <div className="demo-component">
            <h3>About Page</h3>
            <p>This is the about page demonstrating React Router functionality.</p>
            <p>You can see how different routes render different components without page reloads.</p>
          </div>
        } />
        <Route path="/routing-demo/contact" element={
          <div className="demo-component">
            <h3>Contact Page</h3>
            <p>Get in touch with us through this contact page.</p>
            <p>This demonstrates another route in our React Router setup.</p>
          </div>
        } />
        <Route path="/routing-demo/products" element={
          <div className="demo-component">
            <h3>Products Page</h3>
            <p>Select a product to view details:</p>
            <ul>
              <li><Link to="/routing-demo/products/1" style={{ color: '#007acc' }}>Laptop - $999</Link></li>
              <li><Link to="/routing-demo/products/2" style={{ color: '#007acc' }}>Phone - $699</Link></li>
              <li><Link to="/routing-demo/products/3" style={{ color: '#007acc' }}>Tablet - $399</Link></li>
            </ul>
          </div>
        } />
        <Route path="/routing-demo/products/:id" element={<ProductDetails />} />
        <Route path="/routing-demo/blog" element={<BlogMain />}>
          <Route path=":postId" element={<BlogPost />} />
        </Route>
        {/* Not Found Route for Question 19 */}
        <Route path="/routing-demo/*" element={
          <div className="demo-component">
            <h3>404 - Page Not Found</h3>
            <p>The page you're looking for doesn't exist in this routing demo.</p>
            <Link to="/routing-demo" style={{ color: '#007acc' }}>Go to Routing Demo Home</Link>
          </div>
        } />
      </Routes>
    </div>
  );
};

const RoutingSection = () => {
  const [showDemo, setShowDemo] = useState({});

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
      <h2>4. Routing</h2>
      
      <Question
        number={16}
        title="Basic React Router Setup"
        description="Set up a basic React Router with three pages: Home, About, and Contact."
        code={`// App.js - Main router setup
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

// Page components
const Home = () => <h1>Home Page</h1>;
const About = () => <h1>About Page</h1>;
const Contact = () => <h1>Contact Page</h1>;`}
      >
        <div className="demo-component">
          <p><strong>Note:</strong> This demo shows all routing questions in one integrated example below.</p>
          <p>Navigate using the menu above to see different pages and features.</p>
        </div>
      </Question>

      <Question
        number={17}
        title="Product Details with URL Parameters"
        description="Create a route for a product details page that accepts a product ID as a URL parameter."
        code={`// Product Details Component
const ProductDetails = () => {
  const { id } = useParams(); // Hook to access URL parameters
  
  return (
    <div>
      <h3>Product Details for ID: {id}</h3>
      {/* Display product information based on ID */}
    </div>
  );
};

// Route setup with parameter
<Route path="/products/:id" element={<ProductDetails />} />

// Navigation to product with ID
<Link to="/products/1">View Product 1</Link>`}
      >
        <div className="demo-component">
          <p>See the "Products" section in the demo above to test product details with URL parameters.</p>
          <p>Click on any product to see how the <code>useParams</code> hook extracts the ID from the URL.</p>
        </div>
      </Question>

      <Question
        number={18}
        title="Navigation Bar with React Router"
        description="Build a navigation bar with links to different routes using React Router."
        code={`import { Link } from 'react-router-dom';

const NavigationBar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/products">Products</Link>
    </nav>
  );
};`}
      >
        <div className="demo-component">
          <p>The navigation bar in the demo above shows how to create links with React Router.</p>
          <p>Notice how the navigation doesn't cause full page reloads - it's all client-side routing.</p>
        </div>
      </Question>

      <Question
        number={19}
        title="Not Found Page"
        description="Create a 'Not Found' page that displays when a user navigates to an undefined route."
        code={`// Not Found Component
const NotFound = () => {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Go Home</Link>
    </div>
  );
};

// Catch-all route (should be last)
<Route path="*" element={<NotFound />} />`}
      >
        <div className="demo-component">
          <p>Try navigating to a non-existent route in the demo above to see the 404 page.</p>
          <p>For example, try: <code>/routing-demo/non-existent-route</code></p>
        </div>
      </Question>

      <Question
        number={20}
        title="Nested Routes for Blog"
        description="Implement nested routes for a blog with a main blog page and individual post pages."
        code={`// Blog Main Component with Outlet
const BlogMain = () => {
  return (
    <div>
      <h2>Blog Posts</h2>
      {/* List of blog posts */}
      <Outlet /> {/* This renders nested routes */}
    </div>
  );
};

// Blog Post Component
const BlogPost = () => {
  const { postId } = useParams();
  return <div>Blog Post {postId}</div>;
};

// Nested Route Setup
<Route path="/blog" element={<BlogMain />}>
  <Route path=":postId" element={<BlogPost />} />
</Route>`}
      >
        <div className="demo-component">
          <p>Check the "Blog" section in the demo above to see nested routes in action.</p>
          <p>Notice how the blog layout persists while the individual post content changes.</p>
        </div>
      </Question>

      <div className="demo-component" style={{ marginTop: '2rem' }}>
        <h3>Integrated Routing Demo</h3>
        <p>This demo combines all routing concepts into one working example. All routing happens within the main app's router.</p>
        <RoutingDemo />
      </div>

      <div className="explanation">
        <h4>React Router Concepts:</h4>
        <p><strong>BrowserRouter:</strong> The main router component that uses HTML5 history API (only one per app).</p>
        <p><strong>Routes & Route:</strong> Define the mapping between URLs and components.</p>
        <p><strong>Link:</strong> Navigation component that doesn't cause page reloads.</p>
        <p><strong>useParams:</strong> Hook to access URL parameters in route components.</p>
        <p><strong>Nested Routes:</strong> Routes within routes for complex layouts with shared components.</p>
        <p><strong>Outlet:</strong> Component that renders matched child routes within parent routes.</p>
        <p><strong>Important:</strong> Never nest BrowserRouter components - use only one per application.</p>
      </div>
    </div>
  );
};

export default RoutingSection;