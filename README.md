# Essay Writing Business Platform

A comprehensive white-label essay writing business platform built with Next.js, React, and ShadCN UI components. This platform enables businesses to provide automated assignment fulfillment services with integrated quality assurance and payment processing.

## 🚀 Features

### Core Business Services

- **Brand Customer Portal**: Students interact seamlessly with your brand, unaware of our backend engine
- **Automated Assignment Fulfillment**: From requirement processing to automated generation of written assignments (High School to Master's level)
- **Integrated Quality Assurance**: Dedicated Quality Team reviews generated assignments and Turnitin reports
- **Centralized Payment Processing**: Secure payment collection via Stripe and PayPal
- **Comprehensive Training & Support**: Access to training materials and Partner Success Manager support
- **No Technical Overhead**: Full platform maintenance and operational management

### Three-Role System

#### 👨‍🎓 User (Student) Role

- **Assignment Submission**: Submit assignments with detailed requirements
- **Order Tracking**: Real-time status updates and progress tracking
- **File Management**: Upload reference materials and download completed work
- **Payment Integration**: Secure payment processing with multiple options
- **Dashboard**: Comprehensive view of all submitted assignments

#### 🧑‍💻 Fulfiller Role

- **Order Management**: View and manage assigned orders
- **Work Submission**: Upload completed assignments and Turnitin reports
- **Performance Tracking**: Monitor completion rates and quality scores
- **File Upload**: Integrated file management system
- **Quality Assurance**: Built-in QA workflow integration

#### 🧑‍💼 Admin Role

- **User Management**: Comprehensive user administration
- **Order Overview**: Complete visibility into all platform orders
- **QA Metrics**: Detailed quality assurance analytics
- **Performance Analytics**: Business intelligence and reporting
- **Platform Settings**: Configuration and customization options

## 🛠️ Technology Stack

- **Framework**: Next.js 15.2.3
- **UI Components**: ShadCN UI with Radix UI
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Date Handling**: Moment.js
- **Form Handling**: Formik with Yup validation
- **Icons**: Lucide React
- **File Upload**: Multi-file upload support

## 📁 Project Structure

```
essay-writing-portal/
├── components/
│   ├── essay-business/
│   │   ├── StatusBadge.jsx
│   │   ├── AssignmentCard.jsx
│   │   └── DataTableWithCounters.jsx
│   ├── sidebar/
│   ├── ui/
│   └── ...
├── pages/
│   ├── dashboard/
│   ├── user/
│   ├── fulfiller/
│   ├── admin/
│   └── ...
├── types/
│   └── essay-business.js
├── constants/
│   └── menu.jsx
└── ...
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd essay-writing-portal
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Set up environment variables**

```bash
cp .env.example .env.local
```

4. **Run the development server**

```bash
npm run dev
# or
yarn dev
```

5. **Open your browser**
   Navigate to `http://localhost:8888`

## 🎨 UI Components

### Reusable Components

#### StatusBadge

```jsx
import { StatusBadge } from '@/components/essay-business';

<StatusBadge status={AssignmentStatus.IN_PROGRESS} />;
```

#### AssignmentCard

```jsx
import { AssignmentCard } from '@/components/essay-business';

<AssignmentCard
  title="Essay Title"
  subject={Subject.ENGLISH}
  level={AcademicLevel.UNDERGRADUATE}
  deadline={new Date()}
  status={AssignmentStatus.PENDING}
  actions={[{ label: 'View', onClick: () => {}, icon: <Eye /> }]}
/>;
```

#### DataTableWithCounters

```jsx
import { DataTableWithCounters } from '@/components/essay-business';

<DataTableWithCounters
  title="Orders"
  headers={['Title', 'Status', 'Actions']}
  counters={[{ label: 'Pending', count: 5, variant: 'secondary' }]}
  totalCount={10}>
  {/* Table rows */}
</DataTableWithCounters>;
```

## 🎨 Configuration

### Dynamic Role-Based Sidebar

The sidebar now dynamically renders based on the user's role, which is determined from the URL path and user context. This provides a clean, role-specific navigation experience.

#### How It Works

1. **Role Detection**: The system detects the user's role from:

   - URL path segments (e.g., `/admin/*`, `/fulfiller/*`, `/user/*`)
   - Redux user state as fallback
   - Defaults to 'user' role if neither is available

2. **Dynamic Menu Selection**: Based on the detected role, the appropriate menu configuration is loaded:

   - **Admin**: Dashboard + Admin Portal (Assignments, Business Clients, Fulfillers)
   - **Fulfiller**: Dashboard + Fulfiller Portal (My Assignments, Available Assignments)
   - **User**: Dashboard + User Portal (Assignment History, Student Management)

3. **Role Indicator**: The maximized sidebar displays the current role context (e.g., "Administrator Portal")

#### Implementation

```jsx
// Role detection from URL
const currentRole = getRoleFromPath(pathname, userRole);

// Dynamic menu selection
const sidebarMenu = getSidebarMenuFromPath(pathname, userRole);

// Usage in component
<SideBar isLoading={false} />;
```

#### Menu Configuration

Role-specific menus are configured in `constants/menu.jsx`:

```jsx
export const ADMIN_SIDEBAR_MENU = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: 'dashboard' },
  {
    label: 'Admin Portal',
    icon: <SettingsIcon />,
    path: 'admin',
    subMenu: [...]
  }
];
```

#### Benefits

- **Clean UX**: Users only see relevant navigation options
- **Automatic**: No manual configuration needed - works based on URL
- **Flexible**: Easy to add new roles or modify existing ones
- **Fallback Support**: Works with or without user context from Redux

### Automatic Submenu Redirect

When users visit parent menu URLs directly, they are automatically redirected to the first submenu page for better UX:

#### Redirect Behavior

- **`/admin`** → **`/admin/assignments`**
- **`/fulfiller`** → **`/fulfiller/my-assignments`**
- **`/user`** → **`/user/assignment-history`**

#### Implementation

The redirect logic is implemented using a custom hook:

```jsx
import { useAutoRedirectToSubmenu } from '@/hooks/use-role';

const AdminDashboard = () => {
  const { isRedirecting } = useAutoRedirectToSubmenu('admin');

  if (isRedirecting) {
    return <LoadingSpinner message="Redirecting to assignments..." />;
  }

  // Component content...
};
```

#### Features

- **Smart Detection**: Only redirects on exact parent paths (not subpaths)
- **Loading State**: Shows loading indicator during redirect
- **No History Pollution**: Uses `router.replace()` to avoid back button issues
- **Role Awareness**: Redirects to appropriate submenu based on user role
- **Query Parameter Safe**: Preserves URL structure and doesn't interfere with query params

### Menu Configuration

The sidebar menu is configured in `constants/menu.jsx`:

```jsx
export const SIDE_BAR_MENU = [
  {
    label: 'Dashboard',
    icon: <DashboardIcon />,
    path: 'dashboard',
  },
  // ... more menu items
];
```

### Assignment Status Types

Assignment statuses are defined in `types/essay-business.js`:

```javascript
export const AssignmentStatus = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  UNDER_QA: 'under_qa',
  REVISION_REQUIRED: 'revision_required',
  COMPLETED: 'completed',
  REJECTED: 'rejected',
};
```

## 📊 Business Process Flow

1. **Student Submission**: Students submit assignments through the User Portal
2. **Order Processing**: Assignments are processed and assigned to available fulfillers
3. **Fulfillment**: Fulfillers complete assignments and upload work with Turnitin reports
4. **Quality Assurance**: QA team reviews submissions for quality standards
5. **Delivery**: Approved assignments are delivered to students
6. **Payment Processing**: Secure payment collection and processing

## 🎯 Key Features

### Dashboard Analytics

- Real-time business metrics
- Performance tracking
- Revenue analytics
- User engagement statistics

### Assignment Management

- Comprehensive assignment lifecycle
- Status tracking and updates
- File management system
- Deadline monitoring

### Quality Assurance

- Automated quality checks
- Turnitin integration
- Revision workflows
- Performance metrics

### User Management

- Role-based access control
- User activity tracking
- Status management
- Performance analytics

## 🔒 Security Features

- Role-based access control
- Secure file upload handling
- Data validation and sanitization
- User authentication system

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables

```env
# Add your environment variables
NEXT_PUBLIC_API_URL=your_api_url
STRIPE_SECRET_KEY=your_stripe_key
PAYPAL_CLIENT_ID=your_paypal_id
```

## 📞 Support

For technical support and questions:

- Email: devzshah.ds@gmail.com
- GitHub: @iamdevsah

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

**Built with ❤️ by Dev Shah**
