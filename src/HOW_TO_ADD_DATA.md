# 📊 How to Add Your Own Data

This guide shows you **exactly how to replace the sample data with your real projects, OKRs, and risks**.

---

## 🎯 Quick Overview

Currently, the app uses **mock (fake) data**. Here's where to find and edit it:

| What You Want to Change | File to Edit | What's Inside |
|------------------------|--------------|---------------|
| Projects & OKRs | `/data/mockData.ts` | All projects, team members, OKRs |
| Risks & Issues | `/data/riskData.ts` | All risks and blockers |

---

## 📋 How to Add/Edit Projects

### Step 1: Open `/data/mockData.ts`

### Step 2: Find the `mockProjects` array (starts at line 3)

### Step 3: Add your project using this template:

```typescript
{
  id: '7',  // ⚠️ Must be unique! Increment from last project
  name: 'Your Project Name',  // 📝 The project title
  description: 'What this project is about',  // 📝 Brief description
  department: 'Product',  // ⚠️ Must be: 'Product', 'Ops', 'HR', or 'Marketing'
  status: 'On Track',  // ⚠️ Must be: 'On Track', 'At Risk', or 'Blocked'
  progress: 50,  // 📊 Number from 0-100 (percentage)
  dueDate: 'Feb 15, 2026',  // 📅 Any date format you like
  team: ['John', 'Jane', 'Bob'],  // 👥 Array of team member names
  tasks: [  // ✅ Optional task list
    { name: 'First task', completed: true },
    { name: 'Second task', completed: false },
  ],
},
```

### Step 4: Example - Add a Real Project

Here's a complete example adding a new project:

**Before (current sample data):**
```typescript
export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Mobile App Launch',
    // ... rest of sample data
  },
  // ... more sample projects
];
```

**After (with your project added):**
```typescript
export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Mobile App Launch',
    // ... keep existing if you want, or delete all and start fresh
  },
  // Add your new project:
  {
    id: '7',
    name: 'Website Redesign',
    description: 'Complete overhaul of company website',
    department: 'Marketing',
    status: 'On Track',
    progress: 30,
    dueDate: 'March 1, 2026',
    team: ['Alice', 'Bob', 'Charlie'],
    tasks: [
      { name: 'Design mockups', completed: true },
      { name: 'Develop homepage', completed: false },
      { name: 'User testing', completed: false },
    ],
  },
];
```

---

## 🎯 How to Add/Edit OKRs

### In the same file (`/data/mockData.ts`), scroll to `mockOKRs` (around line 100)

### Template for Adding OKR:

```typescript
{
  id: '5',  // ⚠️ Must be unique!
  objective: 'Your Main Objective',  // 📝 What you want to achieve
  department: 'Product',  // ⚠️ Must be: 'Product', 'Ops', 'HR', or 'Marketing'
  keyResults: [  // 📊 3-5 measurable results
    { name: 'First key result', progress: 75 },  // progress: 0-100
    { name: 'Second key result', progress: 50 },
    { name: 'Third key result', progress: 25 },
  ],
},
```

### Example - Add Real OKR:

```typescript
export const mockOKRs: OKR[] = [
  // ... existing OKRs
  {
    id: '5',
    objective: 'Improve Customer Satisfaction',
    department: 'Product',
    keyResults: [
      { name: 'NPS score above 50', progress: 60 },
      { name: 'Response time under 2 hours', progress: 85 },
      { name: '95% customer retention', progress: 70 },
    ],
  },
];
```

---

## ⚠️ How to Add/Edit Risks

### Step 1: Open `/data/riskData.ts`

### Step 2: Add risk using this template:

```typescript
{
  id: '7',  // ⚠️ Must be unique!
  title: 'Risk Title',  // 📝 Short risk name
  description: 'Detailed description of the risk',  // 📝 Full explanation
  severity: 'High',  // ⚠️ Must be: 'Critical', 'High', 'Medium', or 'Low'
  department: 'Product',  // ⚠️ Must be: 'Product', 'Ops', 'HR', or 'Marketing'
  project: 'Project Name',  // 📝 Which project this affects
  identifiedDate: 'Jan 13, 2026',  // 📅 When you found this risk
  mitigation: 'How you plan to fix it',  // 📝 Optional mitigation strategy
},
```

### Example - Add Real Risk:

```typescript
export const mockRisks: Risk[] = [
  // ... existing risks
  {
    id: '7',
    title: 'Budget Overrun Risk',
    description: 'Project costs exceeding budget by 20% due to scope creep',
    severity: 'High',
    department: 'Product',
    project: 'Website Redesign',
    identifiedDate: 'Jan 10, 2026',
    mitigation: 'Freeze new features. Review and reprioritize remaining work.',
  },
];
```

---

## 🔄 Complete Example: Replace All Data

Want to **start fresh** with only your data? Here's how:

### 1. Open `/data/mockData.ts`

### 2. Replace everything with this:

```typescript
import { Project, OKR } from '../types';

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'YOUR FIRST PROJECT',
    description: 'Description here',
    department: 'Product',
    status: 'On Track',
    progress: 50,
    dueDate: 'Feb 1, 2026',
    team: ['Your Name', 'Teammate'],
    tasks: [
      { name: 'Task 1', completed: true },
      { name: 'Task 2', completed: false },
    ],
  },
  // Add more projects here...
];

export const mockOKRs: OKR[] = [
  {
    id: '1',
    objective: 'YOUR FIRST OBJECTIVE',
    department: 'Product',
    keyResults: [
      { name: 'Key Result 1', progress: 75 },
      { name: 'Key Result 2', progress: 50 },
    ],
  },
  // Add more OKRs here...
];
```

### 3. Save the file

### 4. The app will automatically update!

---

## 📝 Important Rules

### ✅ DO:
- Use **unique IDs** for each item (1, 2, 3, etc.)
- Use **exact values** for department: `'Product'`, `'Ops'`, `'HR'`, or `'Marketing'`
- Use **exact values** for status: `'On Track'`, `'At Risk'`, or `'Blocked'`
- Use **numbers 0-100** for progress
- Keep the **same structure** as examples

### ❌ DON'T:
- Don't use duplicate IDs
- Don't use departments like "Engineering" or "Sales" (only the 4 listed above)
- Don't use status values like "Pending" or "Complete" (only the 3 listed above)
- Don't forget commas between items

---

## 🧪 Test Your Changes

After editing:

1. **Save the file**
2. **Refresh your browser** (if needed)
3. **Check the Dashboard** - your projects should appear
4. **Check OKR Tracker** - your OKRs should appear
5. **Check Risks Dashboard** - your risks should appear

---

## 🚀 Real-World Workflow

### For a Startup Team:

1. **Week 1**: Use sample data to learn the app
2. **Week 2**: Add 1-2 real projects to test
3. **Week 3**: Add all your projects
4. **Week 4**: Add OKRs and risks
5. **Week 5**: Deploy and share with team!

---

## 💡 Pro Tips

### Tip 1: Start Small
Don't try to add everything at once. Start with 2-3 projects.

### Tip 2: Copy & Paste
Copy an existing project, then modify the values.

### Tip 3: Use Comments
Add notes to yourself:
```typescript
{
  id: '1',
  name: 'Project X',  // NOTE: This is high priority
  // ...
}
```

### Tip 4: Keep Sample Data
Keep the original `mockData.ts` in a separate file as reference.

---

## 🔧 Advanced: Add New Departments

Want to add departments beyond Product/Ops/HR/Marketing?

### You'll need to edit these files:

1. `/types/index.ts` - Update the `Department` type
2. `/data/mockData.ts` - Add your new department
3. `/components/DepartmentFilter.tsx` - Add filter button
4. Update color coding in various components

**This is more advanced** - only do this if you're comfortable with TypeScript!

---

## ❓ Common Questions

### Q: Will my data be saved?
**A:** Currently, data is **hardcoded** in the files. When you refresh, it stays. But if someone else visits your deployed site, they see the same data.

### Q: Can I add data through the UI?
**A:** The "Add Project" button is just a demo. To truly add data, you must edit the files.

### Q: How do I get real database functionality?
**A:** You'd need to connect to Supabase or another database. This is more advanced and requires backend setup.

### Q: Can I import data from Excel?
**A:** Not directly. You'd need to manually convert Excel rows into the TypeScript format shown above.

---

## 🎯 Quick Reference

### Valid Departments:
- `'Product'`
- `'Ops'`
- `'HR'`
- `'Marketing'`

### Valid Status Values:
- `'On Track'`
- `'At Risk'`
- `'Blocked'`

### Valid Severity Values (for risks):
- `'Critical'`
- `'High'`
- `'Medium'`
- `'Low'`

---

## ✅ Checklist: Adding Your First Project

- [ ] Open `/data/mockData.ts`
- [ ] Find the `mockProjects` array
- [ ] Copy an existing project as template
- [ ] Change the `id` to a unique number
- [ ] Update `name` with your project name
- [ ] Update `description`
- [ ] Set `department` (Product/Ops/HR/Marketing)
- [ ] Set `status` (On Track/At Risk/Blocked)
- [ ] Set `progress` (0-100)
- [ ] Set `dueDate`
- [ ] Update `team` array with your team member names
- [ ] Update `tasks` (optional)
- [ ] Save the file
- [ ] Check the app - your project appears!

---

**You're ready to add your own data! Start with just one project and see it appear in the app.** 🎉
