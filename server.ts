import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- Mock Database ---
  let users = [
    { id: 1, name: 'Yash Chauhan', email: 'yash@m2n.com', role: 'Admin', avatar: 'YC' },
    { id: 2, name: 'Amit Sharma', email: 'amit@m2n.com', role: 'Project Manager', avatar: 'AS' },
    { id: 3, name: 'Rahul Kumar', email: 'rahul@m2n.com', role: 'Labourer', avatar: 'RK' },
  ];

  let projects = [
    { id: 1, name: 'Skyline Residency', location: 'Mumbai', progress: 75, status: 'On Track', budget: '₹120M', dependencies: [] },
    { id: 2, name: 'Ocean View Apartments', location: 'Goa', progress: 40, status: 'Delayed', budget: '₹85M', dependencies: [1] },
    { id: 3, name: 'Green Valley Villas', location: 'Pune', progress: 90, status: 'Almost Done', budget: '₹45M', dependencies: [1, 2] },
    { id: 4, name: 'Metro Plaza', location: 'Delhi', progress: 15, status: 'Starting', budget: '₹210M', dependencies: [] },
  ];

  let labour = [
    { id: 1, name: 'Rahul Kumar', role: 'Mason', site: 'Skyline Residency', status: 'Present', dailyWage: 800 },
    { id: 2, name: 'Sanjay Singh', role: 'Electrician', site: 'Skyline Residency', status: 'Present', dailyWage: 950 },
    { id: 3, name: 'Manoj Yadav', role: 'Helper', site: 'Ocean View', status: 'Absent', dailyWage: 500 },
    { id: 4, name: 'Deepak Verma', role: 'Plumber', site: 'Green Valley', status: 'Present', dailyWage: 850 },
  ];

  let activities = [
    { id: 1, user: 'Amit Sharma', action: 'approved RA Bill #42', time: '2h ago', color: 'bg-green-500', type: 'bill' },
    { id: 2, user: 'Suresh Kumar', action: 'updated inventory for Site A', time: '4h ago', color: 'bg-blue-500', type: 'material' },
    { id: 3, user: 'Rajesh Singh', action: 'reported delay at Skyline', time: '1d ago', color: 'bg-orange-500', type: 'project' },
    { id: 4, user: 'System', action: 'generated monthly report', time: '2d ago', color: 'bg-slate-500', type: 'system' },
    { id: 5, user: 'Yash Chauhan', action: 'added 5 new labour records', time: '3d ago', color: 'bg-purple-500', type: 'labour' },
  ];

  // --- API Routes ---
  app.get("/api/users", (req, res) => {
    res.json(users);
  });

  app.get("/api/projects", (req, res) => {
    res.json(projects);
  });

  app.post("/api/projects/:id/dependencies", (req, res) => {
    const id = parseInt(req.params.id);
    const { dependencies } = req.body;
    
    const projectIndex = projects.findIndex(p => p.id === id);
    if (projectIndex !== -1) {
      projects[projectIndex].dependencies = dependencies;
      res.json(projects[projectIndex]);
    } else {
      res.status(404).json({ error: "Project not found" });
    }
  });

  app.get("/api/labour", (req, res) => {
    res.json(labour);
  });

  app.get("/api/activities", (req, res) => {
    res.json(activities);
  });

  app.get("/api/stats", (req, res) => {
    const activeProjects = projects.filter(p => p.status !== 'Completed').length;
    const totalLabour = labour.length * 12; // Simulating a larger workforce
    const pendingBills = 12;
    const monthlySpend = "₹4.2M";

    const spendingHistory = [
      { month: 'Oct', amount: 3.2 },
      { month: 'Nov', amount: 3.8 },
      { month: 'Dec', amount: 4.5 },
      { month: 'Jan', amount: 4.1 },
      { month: 'Feb', amount: 3.9 },
      { month: 'Mar', amount: 4.2 },
    ];

    res.json({
      activeProjects,
      totalLabour,
      monthlySpend,
      pendingBills,
      spendingHistory
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
