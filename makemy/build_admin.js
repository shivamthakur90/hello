const fs = require('fs');

const cssStyles = `
        :root {
            --primary: #008cff;
            --secondary: #eb2026;
            --bg: #f4f6fa;
            --sidebar: #0b1528;
            --sidebar-hover: #1e2e4f;
            --text-dark: #141823;
            --text-light: #666;
            --white: #ffffff;
            --border: #eef2f6;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Inter', sans-serif;
        }

        body {
            background-color: var(--bg);
            color: var(--text-dark);
            display: flex;
            min-height: 100vh;
        }

        /* Sidebar */
        .sidebar {
            width: 260px;
            background-color: var(--sidebar);
            color: var(--white);
            display: flex;
            flex-direction: column;
            flex-shrink: 0;
            position: sticky;
            top: 0;
            height: 100vh;
        }

        .logo-container {
            padding: 24px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .logo-text {
            font-size: 20px;
            font-weight: 800;
            color: var(--primary);
            letter-spacing: -0.5px;
        }

        .nav-menu {
            padding: 24px 0;
            flex: 1;
            overflow-y: auto;
        }

        .nav-item {
            padding: 14px 24px;
            display: flex;
            align-items: center;
            gap: 16px;
            color: rgba(255,255,255,0.7);
            text-decoration: none;
            transition: all 0.3s;
            font-size: 14px;
            font-weight: 500;
        }

        .nav-item i {
            font-size: 18px;
            width: 20px;
        }

        .nav-item:hover, .nav-item.active {
            background-color: var(--sidebar-hover);
            color: var(--white);
            border-left: 4px solid var(--primary);
        }

        /* Main Content */
        .main-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow-x: hidden;
        }

        /* Topbar */
        .topbar {
            height: 70px;
            background-color: var(--white);
            padding: 0 32px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            box-shadow: 0 2px 10px rgba(0,0,0,0.02);
            position: sticky;
            top: 0;
            z-index: 10;
        }

        .search-bar {
            background: var(--bg);
            border-radius: 8px;
            padding: 8px 16px;
            display: flex;
            align-items: center;
            gap: 12px;
            width: 300px;
        }

        .search-bar input {
            border: none;
            background: transparent;
            outline: none;
            width: 100%;
            font-size: 14px;
        }

        .topbar-right {
            display: flex;
            align-items: center;
            gap: 24px;
        }

        .profile-btn {
            display: flex;
            align-items: center;
            gap: 12px;
            cursor: pointer;
        }

        .avatar {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: var(--primary);
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: 700;
            font-size: 14px;
        }

        /* Dashboard Container */
        .dashboard-container {
            padding: 32px;
        }

        .page-header {
            margin-bottom: 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .page-title {
            font-size: 24px;
            font-weight: 700;
            color: var(--text-dark);
        }

        .btn-primary {
            background: var(--primary);
            color: var(--white);
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 14px;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 140, 255, 0.3);
        }

        .table-card {
            background: var(--white);
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.03);
            margin-bottom: 24px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        th, td {
            text-align: left;
            padding: 14px 8px;
            border-bottom: 1px solid var(--border);
        }

        th {
            font-size: 12px;
            text-transform: uppercase;
            color: var(--text-light);
            font-weight: 600;
        }

        td {
            font-size: 14px;
            font-weight: 500;
        }

        .status {
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 700;
        }

        .status.confirmed { background: rgba(46, 204, 113, 0.15); color: #2ecc71; }
        .status.pending { background: rgba(241, 196, 15, 0.15); color: #f39c12; }
        .status.cancelled { background: rgba(235, 32, 38, 0.15); color: var(--secondary); }

        .filters {
            display: flex;
            gap: 16px;
            margin-bottom: 20px;
        }
        .filter-select {
            padding: 10px 16px;
            border: 1px solid var(--border);
            border-radius: 6px;
            outline: none;
            color: var(--text-light);
        }

        /* Settings CSS */
        .form-group { margin-bottom: 20px; }
        .form-label { display: block; font-size: 13px; font-weight: 600; color: var(--text-light); margin-bottom: 8px; }
        .form-input { width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; outline: none; }
        .form-input:focus { border-color: var(--primary); }
`;

const sidebarLinks = [
    { file: 'admin.html', icon: 'fa-gauge-high', label: 'Dashboard' },
    { file: 'admin_bookings.html', icon: 'fa-ticket', label: 'All Bookings' },
    { file: 'admin_hotels.html', icon: 'fa-building', label: 'Hotels Inventory' },
    { file: 'admin_flights.html', icon: 'fa-plane', label: 'Flights Inventory' },
    { file: 'admin_users.html', icon: 'fa-users', label: 'Users & MyBiz' },
    { file: 'admin_finance.html', icon: 'fa-chart-line', label: 'Sales & Finance' },
    { file: 'admin_settings.html', icon: 'fa-gear', label: 'System Settings' }
];

const renderSidebar = (currentFile) => `
    <aside class="sidebar">
        <div class="logo-container">
            <i class="fa-solid fa-plane-departure" style="font-size: 24px; color: var(--secondary);"></i>
            <span class="logo-text">MMT Admin</span>
        </div>
        <nav class="nav-menu">
            ${sidebarLinks.map(link => `<a href="${link.file}" class="nav-item ${link.file === currentFile ? 'active' : ''}"><i class="fa-solid ${link.icon}"></i> ${link.label}</a>`).join('\n            ')}
        </nav>
    </aside>
`;

const template = (file, contentHtml) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MakeMyTrip Admin Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>${cssStyles}</style>
</head>
<body>
    ${renderSidebar(file)}
    <main class="main-content">
        <header class="topbar">
            <div class="search-bar">
                <i class="fa-solid fa-magnifying-glass" style="color: #999;"></i>
                <input type="text" placeholder="Search booking ID or user...">
            </div>
            <div class="topbar-right">
                <i class="fa-regular fa-bell" style="font-size: 20px; color: #666; cursor: pointer;"></i>
                <div class="profile-btn">
                    <div class="avatar">AD</div>
                    <div>
                        <div style="font-size: 13px; font-weight: 700;">Admin User</div>
                        <div style="font-size: 11px; color: #666;">Superadmin</div>
                    </div>
                    <i class="fa-solid fa-chevron-down" style="font-size: 12px; color: #666;"></i>
                </div>
            </div>
        </header>

        <section class="dashboard-container">
            ${contentHtml}
        </section>
    </main>
</body>
</html>`;

const pages = [
    {
        file: 'admin_bookings.html',
        html: `
        <div class="page-header">
            <h1 class="page-title">All Bookings Master List</h1>
            <button class="btn-primary"><i class="fa-solid fa-plus"></i> Manual Booking</button>
        </div>
        <div class="table-card">
            <div class="filters">
                <select class="filter-select"><option>All Classes</option><option>Flights</option><option>Hotels</option><option>Cab</option></select>
                <select class="filter-select"><option>All Status</option><option>Confirmed</option><option>Pending</option><option>Cancelled</option></select>
                <input type="date" class="filter-select">
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Booking ID</th>
                        <th>Client Name</th>
                        <th>Type</th>
                        <th>Date & Time</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>#MMT-8921</td><td>Rahul Sharma</td><td><i class="fa-solid fa-plane"></i> Flight</td><td>Apr 14, 2026</td><td>₹8,450</td><td><span class="status confirmed">Confirmed</span></td><td style="color:#008cff; cursor:pointer;">Edit</td></tr>
                    <tr><td>#MMT-8933</td><td>Sita Verma</td><td><i class="fa-solid fa-building"></i> Hotel</td><td>Apr 15, 2026</td><td>₹4,200</td><td><span class="status cancelled">Cancelled</span></td><td style="color:#008cff; cursor:pointer;">Edit</td></tr>
                    <tr><td>#MMT-8923</td><td>TechCorp India</td><td><i class="fa-solid fa-briefcase"></i> MyBiz</td><td>Apr 16, 2026</td><td>₹42,000</td><td><span class="status pending">Pending</span></td><td style="color:#008cff; cursor:pointer;">Edit</td></tr>
                    <tr><td>#MMT-8924</td><td>Shivam Thakur</td><td><i class="fa-solid fa-taxi"></i> Cab</td><td>Apr 12, 2026</td><td>₹1,200</td><td><span class="status confirmed">Confirmed</span></td><td style="color:#008cff; cursor:pointer;">Edit</td></tr>
                    <tr><td>#MMT-8951</td><td>Rajesh Kumar</td><td><i class="fa-solid fa-umbrella-beach"></i> Holiday</td><td>Apr 18, 2026</td><td>₹64,000</td><td><span class="status pending">Pending</span></td><td style="color:#008cff; cursor:pointer;">Edit</td></tr>
                </tbody>
            </table>
        </div>
    `
    },
    {
        file: 'admin_hotels.html',
        html: `
        <div class="page-header">
            <h1 class="page-title">Hotels & Properties Inventory</h1>
            <button class="btn-primary"><i class="fa-solid fa-plus"></i> Add Property</button>
        </div>
        <div class="table-card">
            <table>
                <thead>
                    <tr><th>Thumb</th><th>Property Name</th><th>Location</th><th>Rooms Available</th><th>Base Price</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                    <tr><td><img src="https://images.unsplash.com/photo-1593693397690-362cb9666cb3?w=50" style="border-radius:4px;"></td><td>Coorg Wilderness Resort</td><td>Coorg, Karnataka</td><td>12</td><td>₹14,500</td><td><span class="status confirmed">Active</span></td><td style="color:#008cff; cursor:pointer;">Manage</td></tr>
                    <tr><td><img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=50" style="border-radius:4px;"></td><td>Taj Mahal Tower</td><td>Mumbai</td><td>4</td><td>₹8,200</td><td><span class="status confirmed">Active</span></td><td style="color:#008cff; cursor:pointer;">Manage</td></tr>
                    <tr><td><img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=50" style="border-radius:4px;"></td><td>Neemrana Hill Fort</td><td>Alwar</td><td>0</td><td>₹11,000</td><td><span class="status cancelled">Sold Out</span></td><td style="color:#008cff; cursor:pointer;">Manage</td></tr>
                </tbody>
            </table>
        </div>
    `
    },
    {
        file: 'admin_flights.html',
        html: `
        <div class="page-header">
            <h1 class="page-title">Flight Schedules & Routes</h1>
            <button class="btn-primary"><i class="fa-solid fa-plus"></i> Add Route</button>
        </div>
        <div class="table-card">
            <table>
                <thead>
                    <tr><th>Airline</th><th>Flight Number</th><th>Route (From - To)</th><th>Departure</th><th>Seats</th><th>Price</th></tr>
                </thead>
                <tbody>
                    <tr><td>Indigo</td><td>6E-2414</td><td>DEL (Delhi) ➔ BOM (Mumbai)</td><td>08:30 AM</td><td>45/180</td><td>₹4,500</td></tr>
                    <tr><td>Air India</td><td>AI-112</td><td>BOM (Mumbai) ➔ GOI (Goa)</td><td>11:15 AM</td><td>12/120</td><td>₹3,200</td></tr>
                    <tr><td>SpiceJet</td><td>SG-884</td><td>DEL (Delhi) ➔ BLR (Bangalore)</td><td>14:45 PM</td><td>88/200</td><td>₹5,100</td></tr>
                </tbody>
            </table>
        </div>
    `
    },
    {
        file: 'admin_users.html',
        html: `
        <div class="page-header">
            <h1 class="page-title">User Accounts & MyBiz Partners</h1>
        </div>
        <div class="table-card">
            <div class="filters">
                <select class="filter-select"><option>All Users</option><option>Standard User</option><option>MyBiz Corporate</option></select>
            </div>
            <table>
                <thead>
                    <tr><th>User</th><th>Email / Contact</th><th>Account Type</th><th>Registered Date</th><th>Total Spend</th><th>Status</th></tr>
                </thead>
                <tbody>
                    <tr><td><b>Shivam Thakur</b></td><td>shivam@example.com <br><span style="font-size:11px;color:#aaa;">8882817757</span></td><td><span class="status confirmed">Standard</span></td><td>Nov 12, 2025</td><td>₹4,550</td><td><span class="status confirmed">Active</span></td></tr>
                    <tr><td><b>TechCorp India</b></td><td>admin@techcorp.in <br><span style="font-size:11px;color:#aaa;">GST: 07AAACT...</span></td><td><span class="status pending">MyBiz</span></td><td>Jan 04, 2026</td><td>₹420,000</td><td><span class="status confirmed">Verified</span></td></tr>
                    <tr><td><b>Rahul Sharma</b></td><td>rahul@test.com <br><span style="font-size:11px;color:#aaa;">9876543210</span></td><td><span class="status confirmed">Standard</span></td><td>Mar 22, 2026</td><td>₹12,400</td><td><span class="status confirmed">Active</span></td></tr>
                </tbody>
            </table>
        </div>
    `
    },
    {
        file: 'admin_finance.html',
        html: `
        <div class="page-header">
            <h1 class="page-title">Sales, Finance & Settlement</h1>
            <button class="btn-primary" style="background:var(--secondary);"><i class="fa-solid fa-file-export"></i> Export Financial Report</button>
        </div>
        <div style="display:flex; gap:24px; margin-bottom: 24px;">
            <div class="table-card" style="flex:1;">
                <h3 style="margin-bottom: 12px;">Monthly Revenue</h3>
                <!-- CSS Bar Chart Mock -->
                <div style="display:flex; align-items:flex-end; gap:8px; height: 150px; border-bottom: 2px solid #ccc;">
                    <div style="width:10%; height:40%; background:var(--primary); border-radius:4px 4px 0 0;"></div>
                    <div style="width:10%; height:60%; background:var(--primary); border-radius:4px 4px 0 0;"></div>
                    <div style="width:10%; height:30%; background:var(--primary); border-radius:4px 4px 0 0;"></div>
                    <div style="width:10%; height:80%; background:var(--primary); border-radius:4px 4px 0 0;"></div>
                    <div style="width:10%; height:100%; background:#2ecc71; border-radius:4px 4px 0 0;"></div>
                </div>
            </div>
            <div class="table-card" style="flex:1;">
                <h3 style="margin-bottom: 12px;">PG Settlement Status</h3>
                <div style="font-size: 32px; font-weight:800; color:var(--text-dark); margin-bottom:8px;">₹2,450,000</div>
                <div style="color:var(--text-light); font-weight:600; font-size:13px;"><span style="color:#2ecc71;">+14%</span> vs last week. (Settled via Razorpay).</div>
            </div>
        </div>
    `
    },
    {
        file: 'admin_settings.html',
        html: `
        <div class="page-header">
            <h1 class="page-title">System Settings & Parameters</h1>
            <button class="btn-primary"><i class="fa-solid fa-floppy-disk"></i> Save Configuration</button>
        </div>
        <div class="table-card" style="max-width: 600px;">
            <div class="form-group">
                <label class="form-label">Platform Name</label>
                <input type="text" class="form-input" value="MakeMyTrip Clone">
            </div>
            <div class="form-group">
                <label class="form-label">Support Email Address</label>
                <input type="email" class="form-input" value="support@mmtclone.com">
            </div>
            <div class="form-group">
                <label class="form-label">Razorpay Webhook Secret</label>
                <input type="password" class="form-input" value="***************">
            </div>
            <div class="form-group">
                <label class="form-label">Flight GDS API Endpoint</label>
                <input type="text" class="form-input" value="https://api.amadeus.com/v1/">
            </div>
            <div style="background: rgba(46, 204, 113, 0.1); padding: 12px; border-radius: 8px; color: #27ae60; font-weight:700; font-size:13px;">
                <i class="fa-solid fa-circle-check"></i> System Services Online
            </div>
        </div>
    `
    }
];

// Write the child pages!
pages.forEach(p => {
    fs.writeFileSync(p.file, template(p.file, p.html));
    console.log("Created", p.file);
});

// Update the master admin.html to use the valid sidebar links instead of "#"
let adminHTML = fs.readFileSync('admin.html', 'utf8');
// Target the exact <aside> block and replace it using Regex to inject the new valid sidebar HTML.
const asideRegex = /<aside class="sidebar">[\s\S]*?<\/aside>/;
adminHTML = adminHTML.replace(asideRegex, renderSidebar('admin.html'));
fs.writeFileSync('admin.html', adminHTML);
console.log("Updated admin.html sidebar to functional links.");
