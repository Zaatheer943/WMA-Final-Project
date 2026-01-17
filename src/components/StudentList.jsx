import { useState, useEffect } from "react";

function StudentList({ students, setStudents, handleStudentAction, addNotification }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredStudents, setFilteredStudents] = useState(students);
  const [searchField, setSearchField] = useState("all"); // all, name, room, status

  useEffect(() => {
    setFilteredStudents(students);
  }, [students]);

  useEffect(() => {
    const filtered = students.filter(student => {
      const searchLower = searchTerm.toLowerCase();
      
      switch (searchField) {
        case "name":
          return student.name.toLowerCase().includes(searchLower);
        case "room":
          return student.room.toLowerCase().includes(searchLower);
        case "status":
          return student.status.toLowerCase().includes(searchLower);
        case "all":
        default:
          return (
            student.name.toLowerCase().includes(searchLower) ||
            student.room.toLowerCase().includes(searchLower) ||
            student.status.toLowerCase().includes(searchLower) ||
            student.id.toString().includes(searchLower) ||
            (student.inTime && student.inTime.toLowerCase().includes(searchLower)) ||
            (student.outTime && student.outTime.toLowerCase().includes(searchLower))
          );
      }
    });
    
    setFilteredStudents(filtered);
    
    if (searchTerm && filtered.length === 0) {
      addNotification(`No students found matching "${searchTerm}"`, 'info');
    } else if (searchTerm && filtered.length > 0) {
      addNotification(`Found ${filtered.length} student(s) matching "${searchTerm}"`, 'success');
    }
  }, [searchTerm, searchField, students, addNotification]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFieldChange = (e) => {
    setSearchField(e.target.value);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSearchField("all");
    addNotification('Search cleared', 'info');
  };

  const exportStudentHistory = () => {
    const csvContent = [
      ['ID', 'Name', 'Room', 'Status', 'In Time', 'Out Time', 'Last Updated'],
      ...filteredStudents.map(student => [
        student.id,
        student.name,
        student.room,
        student.status,
        student.inTime || '-',
        student.outTime || '-',
        student.lastUpdated ? new Date(student.lastUpdated).toLocaleString() : '-'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student-history-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    addNotification(`Exported ${filteredStudents.length} student records`, 'success');
  };

  return (
    <div className="table-container">
      <h2>Student Details - History</h2>
      
      {/* Search Section */}
      <div className="search-section">
        <div className="search-controls">
          <div className="search-input-group">
            <input
              type="text"
              placeholder="Search students..."
              className="search-input"
              value={searchTerm}
              onChange={handleSearch}
            />
            {searchTerm && (
              <button className="clear-search-btn" onClick={clearSearch}>
                ✕
              </button>
            )}
          </div>
          
          <select
            className="search-field-select"
            value={searchField}
            onChange={handleFieldChange}
          >
            <option value="all">All Fields</option>
            <option value="name">Name</option>
            <option value="room">Room</option>
            <option value="status">Status</option>
          </select>
          
          <button className="export-btn" onClick={exportStudentHistory}>
            📊 Export CSV
          </button>
        </div>
        
        {searchTerm && (
          <div className="search-results-info">
            Showing {filteredStudents.length} of {students.length} students
            {searchTerm && ` for "${searchTerm}"`}
          </div>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Room</th>
            <th>Status</th>
            <th>In Time</th>
            <th>Out Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map(s => (
              <tr key={s.id} className={searchTerm ? 'highlighted-row' : ''}>
                <td>{s.id}</td>
                <td className="student-name-cell">{s.name}</td>
                <td>{s.room}</td>
                <td className={`status-cell status-${s.status.toLowerCase()}`}>
                  {s.status}
                </td>
                <td className="time-cell">{s.inTime}</td>
                <td className="time-cell">{s.outTime}</td>
                <td>
                  <button 
                    className={`action-btn ${s.status === 'IN' ? 'out-btn' : 'in-btn'}`}
                    onClick={() => {
                      const newStatus = s.status === 'IN' ? 'OUT' : 'IN';
                      setStudents(students.map(student => 
                        student.id === s.id 
                          ? { ...student, status: newStatus, lastUpdated: new Date().toISOString() }
                          : student
                      ));
                      addNotification(`${s.name} marked ${newStatus}`, 'success');
                    }}
                  >
                    {s.status === 'IN' ? 'OUT' : 'IN'}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="no-results">
                {searchTerm ? 'No students found matching your search' : 'No students available'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
