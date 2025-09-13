# Daikibo Machine Health Monitoring Dashboard

A comprehensive React-based dashboard for monitoring machine health status across Daikibo's manufacturing facilities.

## Features

### 🔐 Authentication
- Secure login with internal AD server integration simulation
- Session management with user profiles
- Role-based access control

### 📊 Real-time Monitoring
- Monitor 36 machines across 4 factories (9 machines each)
- Real-time status updates every 30 seconds
- Color-coded status indicators (Operational, Warning, Critical, Offline)

### 🏭 Factory Management
- Hierarchical view with collapsible factory sections
- Individual machine monitoring with detailed telemetry
- 24-hour status history visualization

### 📈 Analytics & Insights
- System-wide statistics and KPIs
- Machine efficiency tracking
- Temperature, vibration, and pressure monitoring
- Maintenance scheduling integration

### 🎨 Modern UI/UX
- Responsive design for desktop and tablet
- Smooth animations and transitions
- Professional enterprise-grade interface
- Dark mode ready architecture

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
1. Create the project:
```bash
npm create vite@latest daikibo-dashboard -- --template react
cd daikibo-dashboard
```

2. Install dependencies:
```bash
npm install
npm install lucide-react
```

3. Setup Tailwind CSS:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

4. Copy the project files from this template into your project directory

5. Start development server:
```bash
npm run dev
```

6. Open your browser:
Navigate to `http://localhost:3000`

### Demo Login
- Username: Any text (e.g., "admin", "operator", "maintenance")
- Password: Any text

## Project Structure
```
src/
├── components/            # React components
│   ├── Dashboard.jsx      # Main dashboard container
│   ├── Header.jsx         # Navigation header
│   ├── LoginForm.jsx      # Authentication form
│   ├── StatsOverview.jsx  # KPI statistics
│   ├── FactoryList.jsx    # Factory listing
│   ├── FactoryCard.jsx    # Individual factory card
│   └── MachineCard.jsx    # Machine detail card
├── context/               # React Context providers
│   ├── AuthContext.jsx    # Authentication state
│   └── DataContext.jsx    # Application data state
├── utils/                 # Utility functions
│   └── statusUtils.js     # Status-related helpers
├── App.jsx                # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## API Integration
The current implementation uses mock data. To integrate with real APIs:
1. Authentication: Update `AuthContext.jsx` to connect with your internal AD server
2. Telemetry Data: Modify `DataContext.jsx` to fetch real machine data
3. WebSocket Support: Add real-time data streaming for live updates

## Deployment
### Build for Production
```bash
npm run build
```

### Deploy to Intranet
1. Build the application
2. Deploy `dist/` folder to your internal web server
3. Configure authentication middleware
4. Set up API endpoints for real data integration

## Configuration
### Environment Variables
Create a `.env` file for configuration:
```
VITE_API_BASE_URL=http://your-api-server.com
VITE_AUTH_ENDPOINT=http://your-auth-server.com
VITE_REFRESH_INTERVAL=30000
```

### Customization
- Colors: Modify Tailwind config for brand colors
- Layout: Adjust component layouts in respective files
- Data Structure: Update data models in context files

## Security Considerations
- Ensure HTTPS in production
- Implement proper authentication middleware
- Validate all API inputs
- Use environment variables for sensitive configuration
- Regular security audits for dependencies

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing
1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit pull request

## License
Internal use only - Daikibo Corporation

## Support
For technical support or questions:
- Internal IT Support: it-support@daikibo.com
- Development Team: dev-team@daikibo.com

---

Built with ❤️ for Daikibo Corporation
