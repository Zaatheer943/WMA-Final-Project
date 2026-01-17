# ICST Hostel Management System 🏫

A cutting-edge, feature-rich hostel management system built with React that provides comprehensive student tracking, advanced search capabilities, and modern user experience with dark mode support.

## ✨ Features

### 🎯 Core Functionality
- **Real-time Dashboard**: Live statistics and student overview with 3D animations
- **Student Management**: Add, edit, and manage student records
- **In/Out Tracking**: Monitor student movements with timestamps
- **Advanced Search**: Multi-field search with filtering and export capabilities
- **Data Persistence**: LocalStorage for data retention

### 🎨 Advanced UI/UX
- **Dark Mode**: Complete dark theme with smooth transitions
- **Responsive Design**: Mobile-first approach with touch-friendly interface
- **3D Effects**: Interactive cards with mouse-tracking animations
- **Particle System**: Dynamic background effects
- **Neon Glow**: Cyberpunk-style text effects
- **Glitch Effects**: Advanced dark mode animations

### ⚡ Interactive Features
- **Keyboard Shortcuts**: 
  - `Ctrl+D` - Toggle dark mode
  - `Ctrl+1` - Navigate to Dashboard
  - `Ctrl+2` - Navigate to Add Student
  - `Ctrl+3` - Navigate to Student List
  - `Ctrl+K` - Quick search activation
- **Mouse Tracking**: Interactive cursor effects and 3D card rotations
- **Online/Offline Detection**: Real-time connection status
- **Page Visibility API**: Detects when app is hidden

### 🔍 Search & Export
- **Multi-field Search**: Search by name, room, status, ID, or time
- **Real-time Filtering**: Instant results as you type
- **Field-specific Search**: Narrow down search to specific fields
- **CSV Export**: Download filtered student data with timestamps
- **Search History**: Track and manage search results

### 📊 Data Management
- **Student Records**: Complete student information management
- **Status Tracking**: IN/OUT status with automatic timestamps
- **History Management**: Comprehensive student movement history
- **Data Export**: CSV format for external analysis

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ICST-hostel-inout-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
ICST-hostel-inout-management/
├── public/
│   ├── videos/
│   │   └── bg video.mp4          # Background video
│   └── photos/
│       └── icst-logo.jpg          # Application logo
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Navigation component
│   │   ├── Dashboard.jsx           # Main dashboard with animations
│   │   ├── AddStudent.jsx          # Student registration form
│   │   └── StudentList.jsx         # Student list with search
│   ├── data/
│   │   └── initialStudents.js      # Initial student data
│   ├── styles.css                 # Complete styling with animations
│   └── App.jsx                   # Main application component
├── package.json
└── README.md
```

## 🎮 Usage Guide

### Dashboard
- **View Statistics**: Real-time student counts (Total, Inside, Outside)
- **Quick In/Out**: Fast student status updates
- **Digital Clock**: Live time display with neon effects
- **Student List**: Quick access to all students

### Adding Students
1. Navigate to "Add Student" page
2. Upload student photo (optional)
3. Fill in student details:
   - Name
   - Room number
   - Initial status
4. Click "Add Student" to save

### Student Management
- **Search Students**: Use advanced search with multiple filters
- **Update Status**: Click IN/OUT buttons to change status
- **Export Data**: Download student history as CSV
- **View History**: Complete movement tracking

### Search Features
- **All Fields**: Search across all student data
- **Name Only**: Search specifically by student name
- **Room Only**: Search by room number
- **Status Only**: Filter by IN/OUT status
- **Clear Search**: Reset search filters instantly

## 🎨 Customization

### Dark Mode
- Toggle via navigation button
- Keyboard shortcut: `Ctrl+D`
- Persistent across sessions
- Optimized color contrast

### Animations
- **3D Cards**: Mouse-interactive dashboard cards
- **Particle Effects**: Floating background particles
- **Neon Effects**: Glowing text animations
- **Smooth Transitions**: All interactions animated

### Branding
- Replace `/public/photos/icst-logo.jpg` with your logo
- Update colors in `src/styles.css` CSS variables
- Modify video background in `/public/videos/`

## 🛠️ Available Scripts

### `npm start`
Runs the app in development mode with hot reload.
Opens [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Creates an optimized production build in the `build` folder.
Ready for deployment to any static hosting service.

### `npm run eject`
⚠️ **One-way operation** - ejects from Create React App setup.
Provides full control over build configuration.

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Android Chrome)

## 📱 Mobile Features

- **Touch Optimized**: Large touch targets
- **Responsive Layout**: Adapts to all screen sizes
- **Mobile Navigation**: Hamburger menu for small screens
- **Performance**: Optimized animations for mobile devices

## 🔧 Technical Stack

- **Frontend**: React 18 with Hooks
- **Styling**: CSS3 with animations and transitions
- **Storage**: LocalStorage for data persistence
- **Build**: Create React App with Webpack
- **Icons**: Emoji and custom images

## 🎯 Advanced Features

### Performance Optimizations
- **Lazy Loading**: Components load as needed
- **Animation Frames**: Smooth 60fps animations
- **Memory Management**: Proper cleanup and garbage collection
- **Responsive Images**: Optimized for different screen sizes

### Accessibility
- **Keyboard Navigation**: Full keyboard access
- **Screen Reader Support**: Semantic HTML structure
- **Color Contrast**: WCAG compliant color schemes
- **Focus Management**: Proper focus indicators

### Security
- **Input Validation**: Client-side data validation
- **XSS Prevention**: Safe data handling
- **Local Storage**: Secure data storage practices

## 🚀 Deployment

### Static Hosting
Deploy the `build` folder to any static hosting service:

- **Netlify**: Drag and drop the build folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Use GitHub Actions for deployment
- **AWS S3**: Upload build folder to S3 bucket

### Environment Variables
Set up environment variables for production:
```bash
REACT_APP_API_URL=your-api-url
REACT_APP_ENVIRONMENT=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit changes: `git commit -m 'Add feature'`
5. Push to branch: `git push origin feature-name`
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues
- **Video not loading**: Check video file path in `/public/videos/`
- **Logo not showing**: Verify image path in `/public/photos/`
- **Dark mode not persisting**: Check LocalStorage permissions
- **Search not working**: Ensure student data is properly formatted

### Performance Tips
- **Disable animations** on low-end devices
- **Clear browser cache** if experiencing issues
- **Update browser** for best compatibility
- **Check console** for error messages

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the documentation
- Contact the development team

---

**Built with ❤️ for ICST Hostel Management**
