# Leave Management System

A modern, responsive frontend application for managing employee leave requests built with React.js, Redux Toolkit.

## Features

### Employee Module

- **User Authentication**: Select from predefined user accounts (no real authentication required)
- **Leave Application**: Apply for leave with type selection, date range, and reason
- **Leave History**: View all leave requests with status tracking
- **Real-time Updates**: See immediate updates when leave status changes

### Manager/Admin Module

- **Dashboard View**: Comprehensive overview of all leave requests
- **Filtering & Search**: Filter by employee name/ID and status
- **Approval System**: Approve or reject leave requests with comments
- **Status Management**: Track pending, approved, and rejected requests

## Technology Stack

- **Frontend Framework**: React.js 19.1.1
- **State Management**: Redux Toolkit with React Redux
- **Routing**: React Router DOM v7.8.0
- **Date Handling**: date-fns v4.1.0
- **HTTP Client**: Axios v1.11.0
- **Styling**: Tailwind CSS v4.1.11
- **Build Tool**: Create React App

## Project Structure

```
src/
├── app/
│   └── store.js                 # Redux store configuration
├── components/                   # React components
│   ├── Login.js                 # User authentication component
│   ├── Header.js                # Navigation header
│   ├── EmployeeDashboard.js     # Employee main dashboard
│   ├── LeaveApplication.js      # Leave application form
│   ├── LeaveHistory.js          # Leave history table
│   └── ManagerDashboard.js      # Manager approval dashboard
├── features/                     # Redux slices
│   ├── leave/
│   │   └── leaveSlice.js        # Leave management state
│   └── user/
│       └── userSlice.js         # User authentication state
└── App.js                       # Main application component
```

## State Management Approach

The application uses Redux Toolkit for centralized state management with the following structure:

### Leave Slice

- Manages leave requests, user leaves, loading states, and errors
- Handles async operations for fetching, applying, and updating leaves
- Provides mock data for demonstration purposes

### User Slice

- Manages current user authentication and available users
- Handles login/logout functionality
- Stores user roles and permissions

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd leave-management-system
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## Usage

### For Employees

1. Select your user account from the login dropdown
2. Use the "Apply for Leave" form to submit leave requests
3. View your leave history and current status in the right panel

### For Managers/Admins

1. Select a manager or admin account from the login dropdown
2. View all leave requests in the dashboard
3. Use filters to find specific requests
4. Click "Approve" or "Reject" buttons to take action
5. Add comments when approving or rejecting requests

## API Integration

The application is currently configured with mock data and API calls. To integrate with a real backend:

1. Update the `API_BASE_URL` in `src/features/leave/leaveSlice.js`
2. Replace mock API calls with actual HTTP requests
3. Update the data structure to match your backend API

### Mock API Endpoints

- `GET /api/leaves` - Fetch all leave requests
- `POST /api/leaves` - Apply for new leave
- `PUT /api/leaves/:id/status` - Update leave status

## Assumptions and Limitations

### Current Implementation

- **No Real Authentication**: Uses hardcoded user selection for demonstration
- **Mock Data**: All data is stored in Redux state (not persistent)
- **Frontend Only**: No backend integration implemented
- **Basic Validation**: Form validation is minimal

### Known Issues

- Data persistence: All data is lost on page refresh
- No real-time updates: Changes are only visible to the current user
- Limited error handling: Basic error states implemented

## Future Enhancements

- **Backend Integration**: Connect to real REST API or GraphQL
- **Real Authentication**: Implement JWT or session-based auth
- **Data Persistence**: Add local storage or database integration
- **Real-time Updates**: Implement WebSocket connections
- **Advanced Filtering**: Add date range and department filters
- **Email Notifications**: Send approval/rejection emails
- **Calendar Integration**: Sync with external calendar systems
- **Mobile Responsiveness**: Optimize for mobile devices

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue in the repository or contact the development team.
