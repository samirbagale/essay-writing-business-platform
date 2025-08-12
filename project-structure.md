# Essay Writing Business - Project Structure

## Root Directory Structure

```
C:\Users\ASUS\Downloads\prolead-web-main\prolead-web-main\
├── 📄 Configuration Files
│   ├── .env.staging
│   ├── .eslintrc.json
│   ├── .firebaserc
│   ├── .gitignore
│   ├── firebase.json
│   ├── jsconfig.json
│   ├── next-env.d.ts
│   ├── next.config.js
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.js
│   ├── prettier.config.js
│   ├── README.md
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── 🏗️ Build & Development (.next/)
│   ├── app-build-manifest.json
│   ├── build-manifest.json
│   ├── cache/
│   ├── server/
│   ├── static/
│   └── types/
│
├── 🏪 Redux Store & API (app/)
│   ├── store.js
│   ├── endpoints/
│   │   ├── index.js
│   │   └── auth/index.js
│   └── slices/
│       ├── activePageSlice.js
│       ├── activeSubMenuSlice.js
│       ├── authSlice.js
│       ├── backNavigationSlice.js
│       └── globalSlice.js
│
├── 🧩 Components (components/)
│   ├── font-loader.jsx
│   ├── HeaderNavigation.jsx
│   ├── PageHeader.js
│   ├── accordian/
│   ├── add-user-drawer/
│   ├── assignments/
│   │   └── AssignmentsTable.jsx
│   ├── document-viewer/
│   ├── drawer/
│   ├── exams/
│   │   └── ExamsTable.jsx
│   ├── forms/
│   │   ├── form-generator/
│   │   ├── sign-in/
│   │   │   ├── form-provider.jsx
│   │   │   └── login-form.jsx
│   │   └── sign-up/
│   │       ├── account-details-form.jsx
│   │       ├── button-handlers.jsx
│   │       ├── form-provider.jsx
│   │       ├── highlight-bar.jsx
│   │       ├── otp-form.jsx
│   │       ├── registration-step.jsx
│   │       ├── type-selection-form.jsx
│   │       └── user-type-card.jsx
│   ├── infobar/
│   │   ├── bread-crumb.jsx
│   │   └── index.jsx
│   ├── loader/
│   ├── modal/
│   ├── navbar/
│   ├── otp/
│   ├── page-head/
│   ├── page-title/
│   ├── portal/
│   ├── progress/
│   ├── role-based-access/
│   ├── role-based-route/
│   ├── section-label/
│   ├── settings/
│   │   ├── change-password.jsx
│   │   └── dark-mode.jsx
│   ├── sheet/
│   ├── sidebar/
│   │   ├── index.jsx
│   │   ├── maximized-menu.jsx
│   │   ├── menu-item.jsx
│   │   └── minimized-menu.jsx
│   ├── spinner/
│   ├── stats-overview/
│   ├── students/
│   │   └── StudentsTable.jsx
│   ├── table/
│   ├── tabs/
│   ├── themes-placeholder/
│   │   ├── darkmode.jsx
│   │   ├── lightmode.jsx
│   │   └── systemmode.jsx
│   ├── ui/ (ShadCN UI Components)
│   │   ├── accordion.jsx
│   │   ├── action-dropdown.jsx
│   │   ├── alert-dialog.jsx
│   │   ├── alert.jsx
│   │   ├── avatar.jsx
│   │   ├── badge.jsx
│   │   ├── breadcrumb.jsx
│   │   ├── button.jsx
│   │   ├── calendar.jsx
│   │   ├── card.jsx
│   │   ├── checkbox.jsx
│   │   ├── dialog.jsx
│   │   ├── dropdown-menu.jsx
│   │   ├── form.jsx
│   │   ├── input.jsx
│   │   ├── label.jsx
│   │   ├── pagination.jsx
│   │   ├── popover.jsx
│   │   ├── searchable-select.jsx
│   │   ├── select.jsx
│   │   ├── sheet.jsx
│   │   ├── table.jsx
│   │   ├── tabs.jsx
│   │   ├── textarea.jsx
│   │   ├── toast.jsx
│   │   └── [30+ more UI components]
│   └── upload-button/
│
├── 📊 Constants & Data (constants/)
│   ├── currencies.js
│   ├── forms.js
│   ├── menu.jsx
│   ├── mock-data.js
│   └── page-titles.js
│
├── 🌐 Context Providers (context/)
│   ├── them-provider.jsx
│   ├── use-auth-context.jsx
│   ├── use-sidebar.jsx
│   └── user-context.jsx
│
├── 🪝 Custom Hooks (hooks/)
│   ├── use-debounce.js
│   ├── use-role.js
│   ├── use-window-screen-size.js
│   ├── sign-in/
│   │   └── use-sign-in.js
│   └── sign-up/
│       └── use-sign-up.js
│
├── 🎨 Icons & Assets (icons/)
│   ├── 🖼️ Images
│   │   ├── Chat.png
│   │   └── logo.png
│   └── 🎯 Icon Components
│       ├── active-icon.jsx
│       ├── animated-active-icon.jsx
│       ├── bot-icon.jsx
│       ├── cal-icon.jsx
│       ├── chat-icon.jsx
│       ├── copy-icon.jsx
│       ├── dashboard-icon.jsx
│       ├── devices-icon.jsx
│       ├── documents-icon.jsx
│       ├── email-icon.jsx
│       ├── help-desk-icon.jsx
│       ├── integrations-icon.jsx
│       ├── menu-logo.jsx
│       ├── money-icon.jsx
│       ├── PcvIcon.jsx
│       ├── PdfIcon.jsx
│       ├── person-icon.jsx
│       ├── PptIcon.jsx
│       ├── premium-badge.jsx
│       ├── settings-icon.jsx
│       ├── star-icon.jsx
│       ├── timer-icon.jsx
│       ├── transactions-icon.jsx
│       ├── urgent-icon.jsx
│       ├── WordIcon.jsx
│       └── ZipIcon.jsx
│
├── 🛠️ Utilities & Domain Logic (lib/)
│   ├── utils.js
│   └── domain/
│       ├── authenticator.js
│       ├── axiosBaseQuery.js
│       ├── config.js
│       ├── networkDomain.js
│       └── persistor.js
│
├── 📦 Dependencies (node_modules/)
│   └── [All npm packages and dependencies]
│
├── 📄 Next.js Pages (pages/)
│   ├── index.js
│   ├── _app.js
│   ├── _document.js
│   ├── 404.js
│   ├── auth/
│   │   ├── sign-in.js
│   │   └── sign-up.js
│   ├── student/
│   │   └── dashboard.js
│   └── tutor/
│       ├── assignments.js
│       ├── courses.js
│       ├── dashboard.js
│       ├── exams.js
│       └── students.js
│
├── 🌐 Static Assets (public/)
│   ├── favicon.ico
│   ├── images/
│   └── [Other static files]
│
├── 🎨 Styles (styles/)
│   ├── globals.css
│   └── [Component styles]
│
└── 🔧 Helper Functions (utils/)
    └── helper.js
```

## Key Architecture Features

### 🏗️ **Framework & Build**
- **Next.js 15**: React framework with SSR/SSG capabilities
- **TypeScript**: Type safety throughout the application
- **TailwindCSS**: Utility-first CSS framework

### 🏪 **State Management**
- **Redux Toolkit**: Global state management
- **RTK Query**: API calls and caching
- Custom slices for authentication, navigation, and UI state

### 🧩 **Component Architecture**
- **ShadCN UI + Radix UI**: Modern, accessible component library
- **Role-based components**: Student/Tutor specific UI elements
- **Reusable table components**: AssignmentsTable, StudentsTable, ExamsTable

### 🎨 **Styling & UI**
- **Responsive design**: Mobile-first approach
- **Dark/Light mode**: Theme switching capability
- **Custom icons**: SVG-based icon system
- **File type detection**: Visual indicators for different file types

### 🔐 **Authentication & Authorization**
- **Role-based routing**: Student/Tutor access control
- **Protected pages**: Route guards and authentication checks
- **Context-based auth**: User session management

### 📊 **Business Logic**
- **Assignment management**: Create, edit, track assignments
- **Student management**: Student profiles and academic tracking  
- **Exam system**: Exam scheduling and student assignment
- **File handling**: Document upload and type detection

### 🔧 **Development Tools**
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **Firebase**: Backend services integration
- **Environment configs**: Staging and production setups

This structure represents a modern, scalable essay writing business platform with comprehensive role-based functionality, clean architecture patterns, and professional development practices.
