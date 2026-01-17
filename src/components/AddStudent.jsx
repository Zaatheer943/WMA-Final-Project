import { useState, useRef } from "react";

function AddStudent({ setStudents, setActive, addNotification }) {
  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const fileInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setPhotoFile(file);
        const reader = new FileReader();
        reader.onload = (e) => {
          setPhotoPreview(e.target.result);
        };
        reader.readAsDataURL(file);
        addNotification('Photo selected successfully', 'success');
      } else {
        addNotification('Please select a valid image file', 'error');
      }
    }
  };

  const addStudent = () => {
    if (!studentId.trim() || !studentName.trim() || !roomNumber.trim()) {
      addNotification('Please fill in all required fields', 'warning');
      return;
    }

    // Check if student ID already exists
    const existingStudents = JSON.parse(localStorage.getItem("students") || "[]");
    if (existingStudents.some(s => s.id === studentId.trim())) {
      addNotification('Student ID already exists', 'error');
      return;
    }

    const newStudent = {
      id: studentId.trim(),
      name: studentName.trim(),
      room: roomNumber.trim(),
      photo: photoPreview || null,
      status: "IN",
      inTime: new Date().toLocaleTimeString(),
      outTime: "-",
      addedDate: new Date().toISOString()
    };

    setStudents(prev => [...prev, newStudent]);
    
    // Reset form
    setStudentId("");
    setStudentName("");
    setRoomNumber("");
    setPhotoPreview(null);
    setPhotoFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    addNotification(`Student ${newStudent.name} added successfully!`, 'success');
    setActive("dashboard");
  };

  const cancelAdd = () => {
    setStudentId("");
    setStudentName("");
    setRoomNumber("");
    setPhotoPreview(null);
    setPhotoFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    addNotification('Student addition cancelled', 'info');
    setActive("dashboard");
  };

  return (
    <div className="add-student-page">
      <div className="add-student-container">
        <h2>Add New Student</h2>
        
        <div className="form-section">
          <div className="photo-section">
            <div className="photo-upload">
              {photoPreview ? (
                <img src={photoPreview} alt="Student photo" className="photo-preview" />
              ) : (
                <div className="photo-placeholder">
                  <div className="placeholder-icon">📷</div>
                  <p>No photo selected</p>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="photo-input"
              id="photo-input"
            />
            <label htmlFor="photo-input" className="photo-label">
              Choose Photo
            </label>
          </div>

          <div className="input-section">
            <div className="form-group">
              <label htmlFor="student-id">Student ID / Ref No *</label>
              <input
                id="student-id"
                type="text"
                placeholder="Enter student ID or reference number"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="student-name">Student Name *</label>
              <input
                id="student-name"
                type="text"
                placeholder="Enter student name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="room-number">Room Number *</label>
              <input
                id="room-number"
                type="text"
                placeholder="Enter room number"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-actions">
              <button onClick={addStudent} className="btn-submit">
                Add Student
              </button>
              <button onClick={cancelAdd} className="btn-cancel">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddStudent;
