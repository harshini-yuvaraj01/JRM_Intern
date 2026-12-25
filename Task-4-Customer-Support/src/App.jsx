
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams
} from "react-router-dom";
import {
  LayoutDashboard, Ticket, Plus, Search, Bell, Menu,
  Users, Clock, CheckCircle, AlertCircle, Trash2,
  Edit, Eye, ArrowUpRight, Headphones, X, Filter,
  ChevronDown, MessageSquare, LogOut
} from "lucide-react";

const initialTickets = [
  {
    id: "TKT-1001",
    customer: "Sarah Johnson",
    email: "sarah@gmail.com",
    title: "Unable to login to my account",
    description: "I have been trying to log in to my account but keep receiving an invalid credentials error.",
    category: "Technical",
    priority: "High",
    status: "Open",
    date: "2026-12-23"
  },
  {
    id: "TKT-1002",
    customer: "Michael Brown",
    email: "michael@gmail.com",
    title: "Payment not processed",
    description: "My payment was deducted but the order is not showing in my account.",
    category: "Billing",
    priority: "High",
    status: "In Progress",
    date: "2026-12-23"
  },
  {
    id: "TKT-1003",
    customer: "Emily Davis",
    email: "emily@gmail.com",
    title: "Need to update profile details",
    description: "I would like to change my registered contact information.",
    category: "Account",
    priority: "Medium",
    status: "Resolved",
    date: "2026-12-22"
  },
  {
    id: "TKT-1004",
    customer: "James Wilson",
    email: "james@gmail.com",
    title: "Website loading slowly",
    description: "The website takes a long time to load whenever I open it.",
    category: "Technical",
    priority: "Low",
    status: "Open",
    date: "2026-12-22"
  },
  {
    id: "TKT-1005",
    customer: "Olivia Martin",
    email: "olivia@gmail.com",
    title: "Refund request",
    description: "I would like to request a refund for my recent purchase.",
    category: "Billing",
    priority: "Medium",
    status: "In Progress",
    date: "2026-12-21"
  }
];

function getSavedTickets() {
  try {
    const saved = localStorage.getItem("supportTickets");
    return saved ? JSON.parse(saved) : initialTickets;
  } catch {
    return initialTickets;
  }
}

function StatusBadge({ status }) {
  return <span className={`badge status-${status.toLowerCase().replace(" ", "-")}`}>{status}</span>;
}

function PriorityBadge({ priority }) {
  return <span className={`badge priority-${priority.toLowerCase()}`}>{priority}</span>;
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><Headphones size={23}/></div>
        <div>
          <h2>HelpDesk</h2>
          <span>Support Center</span>
        </div>
      </div>

      <p className="nav-label">WORKSPACE</p>
      <nav>
        <NavLink to="/" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <LayoutDashboard size={19}/> Dashboard
        </NavLink>
        <NavLink to="/tickets" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Ticket size={19}/> All Tickets
        </NavLink>
        <NavLink to="/create" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Plus size={19}/> Create Ticket
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon"><MessageSquare size={20}/></div>
          <h4>Need assistance?</h4>
          <p>Your support workspace is ready.</p>
        </div>
        <div className="profile">
          <div className="avatar">A</div>
          <div className="profile-info">
            <strong>Admin User</strong>
            <span>Support Representative</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Header({ title, subtitle }) {
  return (
    <header className="topbar">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <div className="top-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={19}/>
          <span className="notification-dot"></span>
        </button>
        <div className="avatar">A</div>
      </div>
    </header>
  );
}

function StatCard({ title, value, icon: Icon, color, note }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${color}`}><Icon size={21}/></div>
        <span className="stat-note">{note}</span>
      </div>
      <h2>{value}</h2>
      <p>{title}</p>
    </div>
  );
}

function TicketTable({ tickets, onDelete, onStatusChange, onPriorityChange }) {
  const navigate = useNavigate();

  if (!tickets.length) {
    return (
      <div className="empty-state">
        <Ticket size={38}/>
        <h3>No tickets found</h3>
        <p>Try changing your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>TICKET</th>
            <th>CUSTOMER</th>
            <th>SUBJECT</th>
            <th>PRIORITY</th>
            <th>STATUS</th>
            <th>DATE</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map(ticket => (
            <tr key={ticket.id}>
              <td><strong className="ticket-id">{ticket.id}</strong></td>
              <td>
                <div className="customer-cell">
                  <div className="customer-avatar">{ticket.customer.charAt(0)}</div>
                  <div>
                    <strong>{ticket.customer}</strong>
                    <small>{ticket.email}</small>
                  </div>
                </div>
              </td>
              <td>
                <span className="subject">{ticket.title}</span>
                <small className="category">{ticket.category}</small>
              </td>
              <td>
                <select className="table-select" value={ticket.priority}
                  onChange={e => onPriorityChange(ticket.id, e.target.value)}>
                  {["Low","Medium","High"].map(p => <option key={p}>{p}</option>)}
                </select>
                <PriorityBadge priority={ticket.priority}/>
              </td>
              <td>
                <select className="table-select" value={ticket.status}
                  onChange={e => onStatusChange(ticket.id, e.target.value)}>
                  {["Open","In Progress","Resolved"].map(s => <option key={s}>{s}</option>)}
                </select>
                <StatusBadge status={ticket.status}/>
              </td>
              <td className="date-cell">{ticket.date}</td>
              <td>
                <div className="action-buttons">
                  <button title="View" onClick={() => navigate(`/tickets/${ticket.id}`)}><Eye size={16}/></button>
                  <button title="Edit" onClick={() => navigate(`/edit/${ticket.id}`)}><Edit size={16}/></button>
                  <button title="Delete" className="delete-btn" onClick={() => onDelete(ticket.id)}><Trash2 size={16}/></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Dashboard({ tickets, onDelete, onStatusChange, onPriorityChange }) {
  const navigate = useNavigate();
  const recent = [...tickets].sort((a,b) => b.date.localeCompare(a.date)).slice(0,5);

  return (
    <>
      <Header title="Dashboard" subtitle="Welcome back! Here's your support overview."/>

      <div className="welcome-banner">
        <div>
          <span className="welcome-tag">SUPPORT OVERVIEW</span>
          <h1>Manage customer support with ease.</h1>
          <p>Track, organize and resolve customer requests from one place.</p>
          <button className="primary-btn banner-btn" onClick={() => navigate("/create")}>
            <Plus size={18}/> Create New Ticket
          </button>
        </div>
        <div className="banner-art"><Headphones size={100}/></div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Tickets" value={tickets.length} icon={Ticket} color="purple" note="All requests"/>
        <StatCard title="Open Tickets" value={tickets.filter(t=>t.status==="Open").length} icon={AlertCircle} color="orange" note="Awaiting action"/>
        <StatCard title="In Progress" value={tickets.filter(t=>t.status==="In Progress").length} icon={Clock} color="blue" note="Being handled"/>
        <StatCard title="Resolved" value={tickets.filter(t=>t.status==="Resolved").length} icon={CheckCircle} color="green" note="Completed"/>
      </div>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h3>Recent Tickets</h3>
            <p>Latest customer support requests</p>
          </div>
          <button className="text-btn" onClick={() => navigate("/tickets")}>View all <ArrowUpRight size={16}/></button>
        </div>
        <TicketTable tickets={recent} onDelete={onDelete} onStatusChange={onStatusChange} onPriorityChange={onPriorityChange}/>
      </section>
    </>
  );
}

function AllTickets({ tickets, onDelete, onStatusChange, onPriorityChange }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = tickets.filter(t => {
    const term = search.toLowerCase();
    return (
      (t.customer.toLowerCase().includes(term) || t.title.toLowerCase().includes(term) || t.id.toLowerCase().includes(term)) &&
      (status === "All" || t.status === status) &&
      (priority === "All" || t.priority === priority) &&
      (category === "All" || t.category === category)
    );
  });

  return (
    <>
      <Header title="All Tickets" subtitle="View and manage all customer support tickets."/>
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h3>Support Requests</h3>
            <p>{filtered.length} tickets found</p>
          </div>
          <NavLink to="/create" className="primary-btn"><Plus size={17}/> New Ticket</NavLink>
        </div>

        <div className="filter-bar">
          <div className="search-box">
            <Search size={18}/>
            <input placeholder="Search customer, ticket or ID..." value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <select value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="All">All Status</option>
            <option>Open</option><option>In Progress</option><option>Resolved</option>
          </select>
          <select value={priority} onChange={e=>setPriority(e.target.value)}>
            <option value="All">All Priority</option>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
          <select value={category} onChange={e=>setCategory(e.target.value)}>
            <option value="All">All Categories</option>
            <option>Technical</option><option>Billing</option><option>Account</option><option>Other</option>
          </select>
        </div>

        <TicketTable tickets={filtered} onDelete={onDelete} onStatusChange={onStatusChange} onPriorityChange={onPriorityChange}/>
      </section>
    </>
  );
}

function TicketForm({ tickets, onSave, editMode = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = tickets.find(t => t.id === id);

  const [form, setForm] = useState(existing || {
    customer: "", email: "", title: "", description: "",
    category: "Technical", priority: "Medium", status: "Open"
  });

  useEffect(() => {
    if (existing) setForm(existing);
  }, [id]);

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.customer.trim() || !form.email.trim() || !form.title.trim() || !form.description.trim()) {
      alert("Please fill in all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Please enter a valid email address.");
      return;
    }
    onSave(form, editMode ? id : null);
    navigate("/tickets");
  };

  if (editMode && !existing) return <div className="empty-state">Ticket not found.</div>;

  return (
    <>
      <Header title={editMode ? "Edit Ticket" : "Create Ticket"} subtitle={editMode ? "Update customer support information." : "Add a new customer support request."}/>
      <section className="form-card">
        <div className="form-title">
          <div className="form-icon"><Ticket size={22}/></div>
          <div><h3>{editMode ? "Update Ticket Details" : "New Support Request"}</h3><p>Enter the customer and issue information below.</p></div>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>Customer Name *
              <input name="customer" value={form.customer} onChange={handleChange} placeholder="Enter customer name" required/>
            </label>
            <label>Customer Email *
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="customer@example.com" required/>
            </label>
            <label className="full-field">Issue Title *
              <input name="title" value={form.title} onChange={handleChange} placeholder="Briefly describe the issue" required/>
            </label>
            <label className="full-field">Issue Description *
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Provide details about the issue..." rows="5" required/>
            </label>
            <label>Category
              <select name="category" value={form.category} onChange={handleChange}>
                <option>Technical</option><option>Billing</option><option>Account</option><option>Other</option>
              </select>
            </label>
            <label>Priority
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option>Low</option><option>Medium</option><option>High</option>
              </select>
            </label>
            {editMode && <label>Status
              <select name="status" value={form.status} onChange={handleChange}>
                <option>Open</option><option>In Progress</option><option>Resolved</option>
              </select>
            </label>}
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="primary-btn"><Plus size={17}/> {editMode ? "Save Changes" : "Create Ticket"}</button>
          </div>
        </form>
      </section>
    </>
  );
}

function TicketDetails({ tickets }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const ticket = tickets.find(t => t.id === id);

  if (!ticket) return <div className="empty-state"><h3>Ticket not found</h3><button className="primary-btn" onClick={()=>navigate("/tickets")}>Back to Tickets</button></div>;

  return (
    <>
      <Header title="Ticket Details" subtitle={`Complete information for ${ticket.id}`}/>
      <section className="details-card">
        <div className="details-top">
          <div><span className="ticket-id">{ticket.id}</span><h2>{ticket.title}</h2><p>Created on {ticket.date}</p></div>
          <button className="secondary-btn" onClick={()=>navigate(`/edit/${ticket.id}`)}><Edit size={16}/> Edit Ticket</button>
        </div>
        <div className="details-badges"><StatusBadge status={ticket.status}/><PriorityBadge priority={ticket.priority}/></div>
        <div className="details-grid">
          <div><span>CUSTOMER NAME</span><strong>{ticket.customer}</strong></div>
          <div><span>EMAIL ADDRESS</span><strong>{ticket.email}</strong></div>
          <div><span>CATEGORY</span><strong>{ticket.category}</strong></div>
          <div><span>CREATED DATE</span><strong>{ticket.date}</strong></div>
        </div>
        <div className="description-box"><h3>Issue Description</h3><p>{ticket.description}</p></div>
        <button className="secondary-btn" onClick={()=>navigate("/tickets")}>Back to Tickets</button>
      </section>
    </>
  );
}

function NotFound() {
  return <div className="empty-state"><h2>Page not found</h2><NavLink to="/" className="primary-btn">Go to Dashboard</NavLink></div>;
}

function AppLayout() {
  const [tickets, setTickets] = useState(getSavedTickets);

  useEffect(() => {
    localStorage.setItem("supportTickets", JSON.stringify(tickets));
  }, [tickets]);

  const saveTicket = (form, editId) => {
    if (editId) {
      setTickets(old => old.map(t => t.id === editId ? {...form, id: editId} : t));
    } else {
      const newTicket = {
        ...form,
        id: `TKT-${Date.now().toString().slice(-6)}`,
        date: new Date().toISOString().slice(0,10)
      };
      setTickets(old => [newTicket, ...old]);
    }
  };

  const deleteTicket = id => {
    if (window.confirm(`Are you sure you want to delete ticket ${id}?`)) {
      setTickets(old => old.filter(t => t.id !== id));
    }
  };

  const updateField = (id, field, value) => {
    setTickets(old => old.map(t => t.id === id ? {...t, [field]: value} : t));
  };

  return (
    <div className="app-layout">
      <Sidebar/>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard tickets={tickets} onDelete={deleteTicket} onStatusChange={(id,v)=>updateField(id,"status",v)} onPriorityChange={(id,v)=>updateField(id,"priority",v)}/>}/>
          <Route path="/tickets" element={<AllTickets tickets={tickets} onDelete={deleteTicket} onStatusChange={(id,v)=>updateField(id,"status",v)} onPriorityChange={(id,v)=>updateField(id,"priority",v)}/>}/>
          <Route path="/create" element={<TicketForm tickets={tickets} onSave={saveTicket}/>}/>
          <Route path="/tickets/:id" element={<TicketDetails tickets={tickets}/>}/>
          <Route path="/edit/:id" element={<TicketForm tickets={tickets} onSave={saveTicket} editMode/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
        <footer className="footer">© 2026 HelpDesk. Customer Support Ticket System.</footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout/>
    </BrowserRouter>
  );
}
