# System Architecture & Data Flow

## 📐 Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                        │
│                         (React App)                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      /App.tsx (Router)                       │
│  Controls which view to show based on sidebar navigation     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ↓
        ┌─────────────────────┴─────────────────────┐
        │                                           │
   [Header]                                    [Sidebar]
   - Company name                              - Navigation
   - Add Project button                        - 8 view options
        │                                           │
        └─────────────────┬─────────────────────────┘
                          │
        ┌─────────────────┴─────────────────┐
        │       Main Content Area           │
        │   (Changes based on sidebar)      │
        └───────────────────────────────────┘
                          │
        ┌─────────────────┴──────────────────────────┐
        │                                            │
        ↓                                            ↓
┌────────────────┐                          ┌────────────────┐
│  8 VIEW LAYERS │                          │   DATA LAYER   │
└────────────────┘                          └────────────────┘
```

---

## 🗂️ File Structure

```
/
├── App.tsx                          # Main app & router
├── styles/
│   └── globals.css                  # Design tokens & typography
├── types/
│   └── index.ts                     # TypeScript interfaces
├── data/
│   ├── mockData.ts                  # Projects & OKRs (REPLACE THIS)
│   └── riskData.ts                  # Risk/issue data
├── components/
│   ├── Header.tsx                   # Top navigation bar
│   ├── Sidebar.tsx                  # Left navigation menu
│   ├── AddProjectModal.tsx          # Create new project form
│   │
│   ├── ProjectDashboard.tsx         # VIEW 1: Main dashboard
│   ├── ProjectCard.tsx              # Individual project cards
│   ├── DepartmentFilter.tsx         # Filter buttons
│   │
│   ├── KanbanBoard.tsx              # VIEW 2: Drag-drop board
│   ├── TimelineView.tsx             # VIEW 3: Gantt chart
│   ├── OKRTracker.tsx               # VIEW 4: Goals dashboard
│   ├── OKRPanel.tsx                 # OKR component
│   ├── RiskDashboard.tsx            # VIEW 5: Risk management
│   ├── WeeklySummary.tsx            # VIEW 6: Auto reports
│   ├── StakeholderUpdates.tsx       # VIEW 7: Update templates
│   └── TeamCommunication.tsx        # VIEW 8: Team messaging
│
└── components/ui/                   # 40+ reusable UI components
    ├── button.tsx
    ├── card.tsx
    ├── dialog.tsx
    └── ... (Tailwind UI library)
```

---

## 🔄 Data Flow Diagram

### Current State (Beta - Local Storage)

```
┌─────────────────────────────────────────────────────────┐
│                     Browser Memory                       │
│                                                          │
│  ┌────────────────┐         ┌────────────────┐         │
│  │  mockData.ts   │────────▶│  React State   │         │
│  │  (hardcoded)   │         │  (useState)    │         │
│  └────────────────┘         └────────────────┘         │
│                                     │                   │
│                                     ↓                   │
│                            ┌────────────────┐          │
│                            │   UI Updates   │          │
│                            └────────────────┘          │
│                                                          │
│  ⚠️  Data lost on page refresh                         │
└─────────────────────────────────────────────────────────┘
```

### Future State (Production - Database)

```
┌──────────────────────────────────────────────────────────────┐
│                         Frontend (React)                      │
│                                                               │
│  ┌─────────────┐    fetch()     ┌──────────────┐           │
│  │  Component  │────────────────▶│  API Calls   │           │
│  └─────────────┘                 └──────────────┘           │
└───────────────────────────────────────│──────────────────────┘
                                        │
                                        ↓ HTTPS
┌──────────────────────────────────────────────────────────────┐
│                      Backend / Database                       │
│                       (e.g., Supabase)                        │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Projects    │  │     OKRs     │  │    Risks     │      │
│  │   Table      │  │    Table     │  │    Table     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Users     │  │  Messages    │  │   Updates    │      │
│  │   Table      │  │    Table     │  │    Table     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ✅ Data persists, syncs across devices                     │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧩 Component Relationships

### Dashboard View Flow

```
ProjectDashboard.tsx
    │
    ├──▶ DepartmentFilter.tsx
    │       └──▶ Filter buttons (All, Product, Ops, HR, Marketing)
    │
    └──▶ ProjectCard.tsx (mapped for each project)
            │
            ├──▶ Badge (status color)
            ├──▶ Progress bar
            ├──▶ Avatar stack (team members)
            └──▶ Collapsible tasks
                    └──▶ Checkbox (task completion)
```

### Kanban View Flow

```
KanbanBoard.tsx
    │
    ├──▶ DepartmentFilter.tsx
    │
    └──▶ Three columns:
            │
            ├──▶ Not Started
            │       └──▶ ProjectCard (draggable)
            │
            ├──▶ In Progress
            │       └──▶ ProjectCard (draggable)
            │
            └──▶ Completed
                    └──▶ ProjectCard (draggable)

Uses: react-dnd library for drag-and-drop
```

### OKR Tracker Flow

```
OKRTracker.tsx
    │
    ├──▶ Department tabs (Product, Ops, HR, Marketing)
    │
    └──▶ OKRPanel.tsx (for each department)
            │
            └──▶ For each OKR:
                    │
                    ├──▶ Objective title
                    ├──▶ Overall progress circle
                    └──▶ Key Results list
                            └──▶ Progress bar per key result
```

---

## 📊 Data Model

### Project Interface

```typescript
interface Project {
  id: string;              // Unique identifier
  name: string;            // "Mobile App Launch"
  description: string;     // What the project does
  department: Department;  // Product | Ops | HR | Marketing
  status: Status;          // On Track | At Risk | Blocked
  progress: number;        // 0-100 percentage
  dueDate: string;         // "Dec 20, 2025"
  team: string[];          // ["Sarah", "Mike", "Alex"]
  tasks?: Task[];          // Optional task list
}

interface Task {
  name: string;            // Task description
  completed: boolean;      // true/false
}
```

### OKR Interface

```typescript
interface OKR {
  id: string;              // Unique identifier
  objective: string;       // "Increase Product Adoption"
  department: Department;  // Which team owns it
  keyResults: KeyResult[]; // 2-5 measurable goals
}

interface KeyResult {
  name: string;            // "Reach 10k active users"
  progress: number;        // 0-100 percentage
}
```

### Risk Interface

```typescript
interface Risk {
  id: string;
  title: string;           // "Server migration delayed"
  description: string;     // Details
  severity: Severity;      // Critical | High | Medium | Low
  department: Department;
  affectedProject: string; // Project ID
  status: Status;          // Open | In Progress | Resolved
  mitigation: string;      // Action plan
  reportedDate: string;
}
```

---

## 🎨 UI Component Library

Your app uses **40+ pre-built UI components** from Shadcn UI:

### Form Components
- `Button` - Primary, secondary, ghost, danger variants
- `Input` - Text fields
- `Textarea` - Multi-line text
- `Select` - Dropdowns
- `Checkbox` - Task completion
- `Switch` - Toggle settings
- `Calendar` - Date picker

### Display Components
- `Card` - Project cards, containers
- `Badge` - Status labels (green/yellow/red)
- `Progress` - Progress bars
- `Avatar` - Team member icons
- `Separator` - Visual dividers
- `Alert` - Warning messages

### Layout Components
- `Dialog` - Modal popups (Add Project)
- `Sheet` - Sliding panels
- `Tabs` - Department tabs
- `Accordion` - Expandable sections
- `Collapsible` - Task lists

### Interactive Components
- `Tooltip` - Hover information
- `Popover` - Click for details
- `DropdownMenu` - Context menus
- `Command` - Search/command palette

All styled with **Tailwind CSS** for consistent design.

---

## 🔌 Integration Points

### Where to Add Real APIs

#### 1. Database Connection (Supabase Example)

**File:** Create `/lib/supabase.ts`
```typescript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
)

// Replace mockData with:
export async function getProjects() {
  const { data } = await supabase
    .from('projects')
    .select('*')
  return data
}

export async function updateProject(id, updates) {
  await supabase
    .from('projects')
    .update(updates)
    .eq('id', id)
}
```

**Update components:**
```typescript
// ProjectDashboard.tsx - Replace mock data
const [projects, setProjects] = useState([])

useEffect(() => {
  getProjects().then(setProjects)
}, [])
```

---

#### 2. Email Service (Resend Example)

**File:** Create `/lib/email.ts`
```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWeeklySummary(to: string[], summary: string) {
  await resend.emails.send({
    from: 'updates@yourcompany.com',
    to: to,
    subject: 'Weekly Project Summary',
    html: `<div>${summary}</div>`
  });
}
```

**Update WeeklySummary.tsx:**
```typescript
// Replace console.log with:
await sendWeeklySummary(recipientEmails, summaryHtml)
toast.success('Weekly summary sent!')
```

---

#### 3. Authentication (Supabase Auth Example)

**File:** Create `/lib/auth.ts`
```typescript
export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  return { user: data.user, error }
}

export async function logout() {
  await supabase.auth.signOut()
}
```

**Add to App.tsx:**
```typescript
const [user, setUser] = useState(null)

if (!user) {
  return <LoginPage onLogin={setUser} />
}

return <Dashboard />
```

---

## 🌊 State Management

### Current Approach: Local State

```typescript
// App.tsx
const [currentView, setCurrentView] = useState('dashboard')

// ProjectDashboard.tsx
const [projects, setProjects] = useState(mockProjects)
const [selectedDept, setSelectedDept] = useState('All')
```

**Pros:** Simple, no dependencies  
**Cons:** Doesn't persist, can't share across tabs

---

### Future Approach: Context API (Medium Apps)

```typescript
// ProjectContext.tsx
const ProjectContext = createContext()

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([])
  
  // All CRUD operations here
  const addProject = (project) => {...}
  const updateProject = (id, updates) => {...}
  const deleteProject = (id) => {...}
  
  return (
    <ProjectContext.Provider value={{
      projects, addProject, updateProject, deleteProject
    }}>
      {children}
    </ProjectContext.Provider>
  )
}

// Use in components:
const { projects, addProject } = useContext(ProjectContext)
```

**Pros:** Share state across components  
**Cons:** Can get complex for large apps

---

### Enterprise Approach: Redux/Zustand (Large Apps)

Not needed for beta, but consider if:
- 10+ people editing simultaneously
- Complex state logic (undo/redo)
- Need time-travel debugging

---

## 🔒 Security Considerations

### Current State (Beta):
- ⚠️ No authentication (anyone with link can access)
- ⚠️ No data encryption (local browser storage)
- ⚠️ No rate limiting
- ⚠️ No audit logs

**Safe for:** Internal team testing, non-sensitive data

---

### Production Requirements:

1. **Authentication**
   - Email/password login
   - OAuth (Google, Microsoft)
   - Session management

2. **Authorization**
   - Role-based access (Admin, Manager, Member)
   - Department-based permissions
   - Read-only stakeholder views

3. **Data Protection**
   - HTTPS only (Vercel provides this)
   - Encrypted database connections
   - Regular backups
   - GDPR compliance for EU users

4. **Monitoring**
   - Error tracking (Sentry)
   - Usage analytics (PostHog)
   - Uptime monitoring (UptimeRobot)

---

## 📈 Scalability Path

### Phase 1: Beta (Current)
- **Users:** 5-20 people
- **Data:** 10-50 projects
- **Storage:** Browser memory
- **Cost:** Free
- **Hosting:** Vercel free tier

---

### Phase 2: Production Launch
- **Users:** 20-100 people
- **Data:** 50-200 projects
- **Storage:** Supabase free tier (500 MB)
- **Cost:** Free - $25/month
- **Features:** + Database, auth, email

---

### Phase 3: Growing Company
- **Users:** 100-500 people
- **Data:** 200-1000 projects
- **Storage:** Supabase Pro ($25/month)
- **Cost:** $100-300/month
- **Features:** + Real-time sync, advanced analytics

---

### Phase 4: Enterprise
- **Users:** 500+ people
- **Data:** 1000+ projects
- **Storage:** Dedicated database
- **Cost:** $500-2000/month
- **Features:** + SSO, custom integrations, SLA

---

## 🛠️ Customization Guide

### Easy Changes (No Coding Required)

**1. Change Colors**
Edit `/styles/globals.css`:
```css
--color-primary: #3b82f6;    /* Blue → Your brand color */
--color-success: #22c55e;    /* Green */
--color-warning: #f59e0b;    /* Yellow */
--color-danger: #ef4444;     /* Red */
```

**2. Change Text**
Edit `/components/Header.tsx`:
```typescript
<h1>YourCompany Project Tracker</h1>
```

**3. Add Projects**
Edit `/data/mockData.ts` - see examples in file

---

### Medium Changes (Basic Coding)

**1. Add Department**
Edit `/types/index.ts`:
```typescript
department: 'Product' | 'Ops' | 'HR' | 'Marketing' | 'Sales'
```

Update colors in `/components/DepartmentFilter.tsx`

**2. Add Status Type**
Edit `/types/index.ts`:
```typescript
status: 'On Track' | 'At Risk' | 'Blocked' | 'Paused'
```

Update badge colors in `/components/ProjectCard.tsx`

**3. Customize OKRs**
Add more key results per objective in `/data/mockData.ts`

---

### Advanced Changes (Development Required)

**1. Add New View**
- Create `/components/YourView.tsx`
- Add to `/App.tsx` router
- Add to `/components/Sidebar.tsx` navigation

**2. Custom Integrations**
- Slack notifications
- Google Calendar sync
- Jira import
- Zapier webhooks

**3. Advanced Features**
- File attachments
- Comments/discussion threads
- Time tracking
- Budget management
- Gantt dependencies

---

## 🐛 Debugging Guide

### Common Issues & Solutions

**Issue:** "Data disappeared after refresh"
```
Cause: Using browser memory only
Solution: Add database (see Integration Points)
Workaround: Don't refresh page, keep tab open
```

**Issue:** "Drag-and-drop not working"
```
Cause: react-dnd library issue
Solution: Check browser console for errors
Fix: npm install react-dnd react-dnd-html5-backend
```

**Issue:** "Emails not sending"
```
Cause: Mock implementation in beta
Solution: Integrate email service (see Integration Points)
Workaround: Copy text and email manually
```

**Issue:** "Slow performance with 100+ projects"
```
Cause: Re-rendering entire list
Solution: 
  - Add pagination (show 20 at a time)
  - Use React.memo() on ProjectCard
  - Virtualize long lists (react-window)
```

---

## 📱 Mobile Responsiveness

### Breakpoints

```css
/* Mobile: 0-640px */
- Sidebar collapses to hamburger menu
- Cards stack vertically
- Font sizes reduce

/* Tablet: 641-1024px */
- Sidebar stays visible
- 2-column card grid
- Normal font sizes

/* Desktop: 1025px+ */
- Full sidebar
- 3-4 column grid
- Large displays
```

### Mobile-Specific Features

**Touch Gestures:**
- Swipe to open sidebar
- Pull to refresh (future)
- Long-press for context menu (future)

**Responsive Components:**
- Timeline view becomes scrollable
- Kanban board horizontal scroll
- OKR cards stack on mobile

---

## 🎓 Learning Resources

### Technologies Used

- **React 18:** Component framework ([react.dev](https://react.dev))
- **TypeScript:** Type safety ([typescriptlang.org](https://typescriptlang.org))
- **Tailwind CSS:** Styling ([tailwindcss.com](https://tailwindcss.com))
- **Shadcn UI:** Component library ([ui.shadcn.com](https://ui.shadcn.com))
- **Vite:** Build tool ([vitejs.dev](https://vitejs.dev))
- **React DnD:** Drag and drop ([react-dnd.github.io](https://react-dnd.github.io))

### Recommended Reading

1. **React Docs** - Learn hooks, state management
2. **Tailwind Docs** - Master utility classes
3. **Supabase Tutorial** - Add database in 1 hour
4. **Vercel Deployment Guide** - Deploy like a pro

---

## ✅ Pre-Launch Checklist

### Technical
- [ ] Code deployed to Vercel/Netlify
- [ ] HTTPS enabled (automatic with Vercel)
- [ ] Mobile tested (Chrome DevTools)
- [ ] Error boundaries added (catch crashes)
- [ ] Loading states for all views
- [ ] 404 page for bad routes

### Content
- [ ] Mock data replaced with real projects
- [ ] Company name updated everywhere
- [ ] Logo added (if you have one)
- [ ] Colors match brand (optional)
- [ ] Help text added to confusing features

### Documentation
- [ ] Quick start guide shared
- [ ] Training video recorded (5 min)
- [ ] Slack channel created for feedback
- [ ] FAQ document prepared

### Team
- [ ] 3-5 beta testers identified
- [ ] Leadership team demo scheduled
- [ ] Feedback form created (Google Forms)
- [ ] Success metrics defined

---

## 🚀 Launch Day Plan

### Morning (9am):
1. Do final deployment
2. Test all 8 views yourself
3. Send announcement to beta testers

### Midday (12pm):
1. Check for any reported issues
2. Monitor Slack for questions
3. Help people who are stuck

### Afternoon (4pm):
1. Send reminder: "Have you tried it yet?"
2. Post screenshot in main Slack channel
3. Show in any scheduled meetings

### End of Day (6pm):
1. Collect initial feedback
2. Make list of quick fixes for tomorrow
3. Thank early adopters

---

## 📊 Success Metrics

### Week 1 Targets:
- ✅ 80% of beta testers logged in
- ✅ Average 5 minutes time spent
- ✅ At least 10 real projects added
- ✅ 0 critical bugs

### Month 1 Targets:
- ✅ 50% of team uses weekly
- ✅ 1 old tool replaced
- ✅ Execs mention in 3+ meetings
- ✅ 90% user satisfaction (survey)

### Quarter 1 Targets:
- ✅ Daily active users: 30%
- ✅ Projects tracked: 50+
- ✅ Time saved: 5 hours/week/team
- ✅ Decision: Keep building or switch to paid tool

---

## 💪 Why This Architecture Works

### 1. **Simplicity First**
- No over-engineering
- Easy to understand for new developers
- Quick to modify

### 2. **Scalable Foundation**
- Easy to add database later
- Component-based architecture
- TypeScript catches errors early

### 3. **Modern Stack**
- React is industry standard
- Tailwind is fast and flexible
- Vercel deployment is instant

### 4. **Cost-Effective**
- Free hosting (Vercel)
- Free database option (Supabase)
- Free email tier (Resend)
- Total: $0-50/month for beta

---

## 🎯 Next Steps

**Choose Your Path:**

### Path A: Quick Beta (This Weekend)
1. Read QUICK_START_GUIDE.md
2. Deploy to Vercel
3. Share with 5 people
4. Collect feedback

### Path B: Production-Ready (This Month)
1. Add Supabase database
2. Integrate email service
3. Add user authentication
4. Full team rollout

### Path C: Enterprise (This Quarter)
1. Hire developer or dev agency
2. Build custom integrations
3. Add advanced features
4. Scale to 100+ users

---

**You've got this! 🚀**

Any questions? Check the main guide or test the app yourself!
