import { useState, useEffect } from "react";

function Dashboard({ students, setStudents, handleStudentAction, addNotification, mousePosition }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchInput, setSearchInput] = useState("");
  const [particles, setParticles] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });
  const total = students.length;
  const inside = students.filter(s => s.status === "IN").length;
  const outside = students.filter(s => s.status === "OUT").length;

  // Particle generation
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 4 + 2,
          duration: Math.random() * 3 + 2,
          delay: Math.random() * 2
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleInOut = (status) => {
    if (!searchInput.trim()) {
      addNotification('Please enter student ID or name', 'warning');
      return;
    }

    const studentIndex = students.findIndex(
      student => 
        student.id.toString() === searchInput ||
        student.name.toLowerCase() === searchInput.toLowerCase()
    );

    if (studentIndex === -1) {
      addNotification('Student not found', 'error');
      return;
    }

    const updatedStudents = [...students];
    const timeString = new Date().toLocaleTimeString();
    const student = updatedStudents[studentIndex];
    updatedStudents[studentIndex] = {
      ...student,
      status: status,
      lastUpdated: new Date().toISOString(),
      ...(status === "IN" ? { inTime: timeString } : { outTime: timeString })
    };

    setStudents(updatedStudents);
    setSearchInput('');
    addNotification(`${student.name} marked ${status} successfully!`, 'success');
    
    // Trigger animation
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const markStudentInOut = (id, status) => {
    const timeString = new Date().toLocaleTimeString();
    const student = students.find(s => s.id === id);
    
    setStudents(students.map(s =>
      s.id === id
        ? { ...s, status, lastUpdated: new Date().toISOString(), ...(status === "IN" ? { inTime: timeString } : { outTime: timeString }) }
        : s
    ));
    
    if (student) {
      addNotification(`${student.name} marked ${status} successfully!`, 'success');
    }
  };

  const calculateCardRotation = (cardIndex) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const cardX = (cardIndex * 250) + 125;
    const cardY = 300;
    
    const angleX = (mousePosition.y - centerY) / 50;
    const angleY = (centerX - mousePosition.x) / 50;
    
    return `rotateX(${angleX}deg) rotateY(${angleY}deg)`;
  };

  return (
    <div className="dashboard">
      {/* Particle Background */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: `radial-gradient(circle, ${darkMode ? '#60a5fa' : '#3b82f6'} 0%, transparent 70%)`,
            animation: `float ${particle.duration}s ease-in-out ${particle.delay}s infinite`
          }}
        />
      ))}
      
      <video 
        className="dashboard-video"
        autoPlay 
        muted 
        loop 
        playsInline
      >
        <source src="/videos/bg video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      <div className="dashboard-content">
        <div className={`digital-clock ${isAnimating ? 'animate-pulse' : ''}`}>
          <div className="time neon-glow">{formatTime(currentTime)}</div>
          <div className="date">{formatDate(currentTime)}</div>
        </div>
        
        <div className="dashboard-cards">
          <div 
            className={`card ${isAnimating ? 'animate-bounce' : ''}`}
            style={{
              transform: calculateCardRotation(0),
              transition: 'transform 0.1s ease-out'
            }}
          >
            <h3>Total Students</h3>
            <p className="magnetic-button">{total}</p>
          </div>
          <div 
            className={`card ${isAnimating ? 'animate-bounce' : ''}`}
            style={{
              transform: calculateCardRotation(1),
              transition: 'transform 0.1s ease-out'
            }}
          >
            <h3>Inside Hostel</h3>
            <p className="magnetic-button">{inside}</p>
          </div>
          <div 
            className={`card ${isAnimating ? 'animate-bounce' : ''}`}
            style={{
              transform: calculateCardRotation(2),
              transition: 'transform 0.1s ease-out'
            }}
          >
            <h3>Outside Hostel</h3>
            <p className="magnetic-button">{outside}</p>
          </div>
        </div>
        
        <div className="in-out-options">
          <h3 className={darkMode ? 'glitch' : ''}>Quick In/Out</h3>
          <div className="in-out-buttons">
            <input 
              type="text" 
              placeholder="Enter student ID or name" 
              className="student-search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleInOut("IN");
                }
              }}
            />
            <button className="btn-in magnetic-button" onClick={() => handleInOut("IN")}>
              Mark IN
            </button>
            <button className="btn-out magnetic-button" onClick={() => handleInOut("OUT")}>
              Mark OUT
            </button>
          </div>
        </div>
        
        <div className="student-list-section">
          <h3>All Students</h3>
          <div className="student-list">
            {students.map((s, index) => (
              <div 
                key={s.id} 
                className="student-item"
                style={{
                  animation: `slideInLeft 0.5s ease-out ${index * 0.1}s`,
                  transform: `translateX(${mousePosition.x / 50}px)`
                }}
              >
                <div className="student-info">
                  <span className="student-name">{s.name}</span>
                  <span className="student-room">Room: {s.room}</span>
                  <span className={`student-status status-${s.status.toLowerCase()}`}>
                    {s.status} {s.status === "IN" ? s.inTime : s.outTime}
                  </span>
                </div>
                {s.status === "IN" ? (
                  <button className="btn-out magnetic-button" onClick={() => markStudentInOut(s.id, "OUT")}>
                    OUT
                  </button>
                ) : (
                  <button className="btn-in magnetic-button" onClick={() => markStudentInOut(s.id, "IN")}>
                    IN
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
