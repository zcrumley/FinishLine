```
=====================================================================
███████╗██╗███╗   ██╗██╗███████╗██╗  ██╗██╗     ██╗███╗   ██╗███████╗
██╔════╝██║████╗  ██║██║██╔════╝██║  ██║██║     ██║████╗  ██║██╔════╝
█████╗  ██║██╔██╗ ██║██║███████╗███████║██║     ██║██╔██╗ ██║█████╗  
██╔══╝  ██║██║╚██╗██║██║╚════██║██╔══██║██║     ██║██║╚██╗██║██╔══╝  
██║     ██║██║ ╚████║██║███████║██║  ██║███████╗██║██║ ╚████║███████╗
╚═╝     ╚═╝╚═╝  ╚═══╝╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚═╝╚═╝  ╚═══╝╚══════╝
=====================================================================
```

# 🌟 FinishLine
A multi-list, persistent React to-do manager with sorting, filtering, and web-based friendly navigation

---

### 🏷️ Badges
<p align="left"> <img src="https://img.shields.io/badge/React-18.0-blue?logo=react&logoColor=white" /> <img src="https://img.shields.io/badge/Vite-Build-orange?logo=vite&logoColor=white" /> <img src="https://img.shields.io/badge/UI-Bootstrap-purple?logo=bootstrap&logoColor=white" /> <img src="https://img.shields.io/badge/State-React%20Hooks-61DAFB?logo=react" /> </p>

---

# 🔥 Project Overview

FinishLine is a React-based task management application designed to help users easily organize their daily workflow through customizable task lists. Every user can create multiple lists, add tasks with due dates and priorities, sort or filter tasks, and view them through a simplified, web-based friendly sidebar navigation.

All data is stored automatically in username-scoped localStorage, ensuring persistence even after closing the browser.

## ✨ This project was created collaboratively by:

### Nuchari Phillips • Zachary Crumley • Raymond Rowland


![FinishLine Screenshot](./src/assets/finishline-demo.png)


---

# 🔥 Getting Started
### For Users
1. Download the Project

    GitHub → Code → Download ZIP

2. Install Node.js

    <https://nodejs.org>

3. Install Dependencies

    ``` npm install ```

4. Run the App

    ``` npm run dev ```

5. Login Using One of the Mock Accounts

| Username | Password |
| -------- | -------- |
| nuchari  | password |
| zachary  | password |
| raymond  | password |

---

# 🔥 Project Structure

```
TODO-TEAM2-REACT-APP/
│
├── node_modules/                
├── public/                      
│
├── src/                         
│   │
│   ├── assets/                  
│   │   └── finishline-demo.png
│   │
│   ├── components/              
│   │   ├── CreateTaskList.css
│   │   ├── CreateTaskList.jsx
│   │   ├── FinishLineLogo.jsx
│   │   ├── Login.css
│   │   ├── Login.jsx
│   │   ├── Logout.jsx
│   │   ├── SideBar.css
│   │   ├── SideBar.jsx
│   │   ├── SiteFooter.jsx
│   │   ├── TaskItem.jsx
│   │   ├── TaskList.css
│   │   └── TaskList.jsx
│   │
│   ├── pages/                   
│   │   ├── AllListsPage.jsx
│   │   ├── HomePage.jsx
│   │   └── TaskListPage.jsx
│   │
│   ├── App.css                  
│   ├── App.jsx                  
│   ├── index.css                
│   └── main.jsx                 
│
├── .gitignore                   
├── eslint.config.js             
├── index.html                   
├── package-lock.json
├── package.json                 
└── README.md                    

```

# 🌟 Features
### ✔ Multi-List System

- Create multiple task lists

- Edit title & date

- Delete lists safely

### ✔ Task Management

- Add tasks with due dates & priority

- Edit tasks inline

- Delete tasks

- Mark tasks completed

- Overdue highlighting

### ✔ Sorting & Filtering

- Sort tasks (priority or due date)

- Filter tasks (priority or past/today/upcoming)

### ✔ Responsive Sidebar Navigation

- Hamburger menu

- Slide-out navigation

- Quick access to lists

- Logout button

### ✔ Persistent Storage

- Data stored using ``` localStorage ```

- Username-scoped: ``` finishline_v1_<username>```

---

# 🔥 Contributing

We welcome improvements!

Contribution Guidelines

- Use React functional components + hooks

- Write readable, clean code

- Follow existing folder structure

- Match dark theme/UI style

- Test features before submitting PR

- Use descriptive PR titles

- Discuss major changes in Issues first

### Code of Conduct

Participate respectfully, provide constructive feedback, and collaborate in good faith.

---

# 🔥 Acknowledgments

Special thanks to:

Our instructor Professor Kevin Paterson and course guidance

React, Bootstrap, and Vite documentation

Open-source community for inspiration

Team FinishLine for collaboration and perseverance

#
# 🎉 Thank You for Using FinishLine!