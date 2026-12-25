# HelpDesk – Customer Support Ticket System

A responsive and interactive customer support dashboard developed using **React.js**. HelpDesk provides a centralized platform to create, track, manage, and resolve customer support requests efficiently.


## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/image.png)

### All Tickets
![All Tickets](screenshots/image-1.png)

### Create Ticket
![Create Ticket](screenshots/image-2.png)

### Ticket Details
![Ticket Details](screenshots/image-3.png)


## ✨ Features

- **Dashboard Overview:** Displays total tickets, open tickets, in-progress tickets, and resolved tickets.
- **Create Tickets:** Create new customer support requests with relevant information.
- **View Tickets:** Display all submitted support tickets in an organized table.
- **Edit Tickets:** Update existing ticket information.
- **Delete Tickets:** Remove unwanted support tickets.
- **Ticket Details:** View complete information about individual tickets.
- **Search Functionality:** Search tickets using customer names, ticket subjects, or ticket IDs.
- **Filters:** Filter tickets based on status, priority, and category.
- **Status Management:** Update ticket statuses such as Open, In Progress, and Resolved.
- **Priority Management:** Assign and update ticket priorities.
- **Local Storage:** Save ticket information in the browser using LocalStorage.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application functionality |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tool |
| LocalStorage | Client-side data persistence |

## 📂 Project Structure

```text
Task-4-Customer-Support/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── TicketTable.jsx
│   │
│   ├── pages/
│   │   ├── AllTickets.jsx
│   │   ├── CreateTicket.jsx
│   │   ├── Dashboard.jsx
│   │   └── TicketDetails.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/harshini-yuvaraj01/JRM_Intern.git
```

**2. Navigate to the project directory**

```bash
cd JRM_Intern/Task-4-Customer-Support
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the localhost URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 💾 Data Storage

The application uses browser LocalStorage to maintain ticket information.

- Ticket data remains available after refreshing the browser.
- Changes are stored locally in the user's browser.
- No external database or backend server is configured.

## 📱 Responsive Design

The application is designed to work across different screen sizes:

- Desktop computers
- Tablets
- Mobile phones

## 🎯 Project Objective

The objective of this project is to develop a functional and responsive customer support ticket management dashboard using React.js, demonstrating frontend development, component-based architecture, state management, CRUD operations, and responsive UI design.

## 👩‍💻 Developed By

**Harshini Yuvaraj**

**Internship:** JRM Infotech Internship  
**Task 4:** Customer Support Ticket System

---

⭐ Developed as part of the JRM Infotech Internship program.