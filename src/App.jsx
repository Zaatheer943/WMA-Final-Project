import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import initialStudents from "./data/initialStudents";

function App() {
  const [students, setStudents] = useState([]);
  const [active, setActive] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });
  const [notifications, setNotifications] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pageVisibility, setPageVisibility] = useState(true);
  const notificationTimeoutRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Online/offline detection
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      addNotification('Connection restored', 'success');
    };
    const handleOffline = () => {
      setIsOnline(false);
      addNotification('Connection lost', 'error');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Page visibility API
  useEffect(() => {
    const handleVisibilityChange = () => {
      setPageVisibility(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Dark mode effect
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Students data effect
  useEffect(() => {
    const stored = localStorage.getItem("students");
    if (stored) {
      setStudents(JSON.parse(stored));
    } else {
      setStudents(initialStudents);
    }
  }, []);

  // Save students effect
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Notification system
  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    const notification = { id, message, type };
    
    setNotifications(prev => [...prev, notification]);
    
    // Clear existing timeout
    if (notificationTimeoutRef.current) {
      clearTimeout(notificationTimeoutRef.current);
    }
    
    // Auto remove notification after 3 seconds
    notificationTimeoutRef.current = setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (notificationTimeoutRef.current) {
        clearTimeout(notificationTimeoutRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl/Cmd + D for dark mode toggle
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        setDarkMode(prev => !prev);
      }
      // Ctrl/Cmd + 1 for dashboard
      if ((e.ctrlKey || e.metaKey) && e.key === '1') {
        e.preventDefault();
        setActive('dashboard');
      }
      // Ctrl/Cmd + 2 for add student
      if ((e.ctrlKey || e.metaKey) && e.key === '2') {
        e.preventDefault();
        setActive('add');
      }
      // Ctrl/Cmd + 3 for student list
      if ((e.ctrlKey || e.metaKey) && e.key === '3') {
        e.preventDefault();
        setActive('list');
      }
      // Ctrl/Cmd + K for quick search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        addNotification('Quick search activated', 'info');
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [darkMode]);

  // Enhanced student management with notifications
  const handleStudentAction = (action, data) => {
    switch (action) {
      case 'add':
        setStudents(prev => [...prev, data]);
        addNotification(`Student ${data.name} added successfully!`, 'success');
        break;
      case 'update':
        setStudents(prev => prev.map(s => s.id === data.id ? data : s));
        addNotification(`Student ${data.name} updated successfully!`, 'success');
        break;
      case 'delete':
        setStudents(prev => prev.filter(s => s.id !== data.id));
        addNotification(`Student ${data.name} removed!`, 'warning');
        break;
      default:
        break;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      {/* Interactive cursor effect */}
      <div 
        className="cursor-effect"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      />
      
      {/* Connection status indicator */}
      <div className={`connection-indicator ${isOnline ? 'online' : 'offline'}`}>
        <span className="status-dot"></span>
        {isOnline ? 'Online' : 'Offline'}
      </div>

      <Navbar 
        setActive={setActive} 
        active={active}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        addNotification={addNotification}
      />

      <div className="container">
        {active === "dashboard" && 
          <Dashboard 
            students={students} 
            setStudents={setStudents}
            handleStudentAction={handleStudentAction}
            addNotification={addNotification}
            mousePosition={mousePosition}
          />}
        {active === "add" && 
          <AddStudent 
            setStudents={setStudents} 
            setActive={setActive}
            addNotification={addNotification}
          />}
        {active === "list" && 
          <StudentList 
            students={students} 
            setStudents={setStudents}
            handleStudentAction={handleStudentAction}
            addNotification={addNotification}
          />}
      </div>

      {/* Notification Container */}
      <div className="notification-container">
        {notifications.map(notification => (
          <div
            key={notification.id}
            className={`notification notification-${notification.type} animate-slide-in`}
          >
            <span className="notification-message">{notification.message}</span>
            <button
              className="notification-close"
              onClick={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Page visibility indicator */}
      {!pageVisibility && (
        <div className="visibility-indicator">
          ⚠️ Application hidden
        </div>
      )}
    </div>
  );
}

export default App;
