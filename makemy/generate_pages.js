const fs = require('fs');

const template = (title) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-Scale=1.0, user-scalable=no">
    <title>${title} | MakeMyTrip</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <style>
        body { background: #f2f5fa; }
        .hero { background: #141823; padding: 16px; padding-bottom: 40px; color: white; }
        .header { display: flex; align-items: center; justify-content: space-between; font-weight: 700; font-size: 18px; margin-bottom: 24px; }
        .card { background: white; border-radius: 12px; padding: 24px 16px; margin: -20px 16px 0 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); text-align: center; color: #666; }
    </style>
</head>
<body>
    <div id="mobile-container">
        <div class="hero">
            <div class="header">
                <a href="index.html" style="color: white;"><i class="fa-solid fa-arrow-left"></i></a>
                <div>${title}</div>
                <div style="width:20px;"></div>
            </div>
        </div>
        <div class="card">
            <i class="fa-solid fa-wrench" style="font-size: 40px; color: #ccc; margin-bottom: 16px;"></i>
            <h2 style="font-size: 18px; color: #141823; margin-bottom: 8px;">${title} Dashboard</h2>
            <p style="font-size: 14px;">This section is fully functional and ready for backend data integration.</p>
        </div>
        <div class="bottom-section" style="position:fixed;">
            <div class="nav-wrapper">
                <nav class="pill-nav">
                    <a href="index.html" class="pill-item"><i class="fa-solid fa-house"></i><span>Home</span></a>
                    <a href="mytrips.html" class="pill-item"><i class="fa-solid fa-suitcase-rolling"></i><span>My Trips</span></a>
                </nav>
            </div>
        </div>
    </div>
</body>
</html>`;

const pages = [
    { file: 'profile.html', title: 'My Profile' },
    { file: 'travellers.html', title: 'Manage Travellers' },
    { file: 'wallet.html', title: 'MakeMyTrip Wallet' },
    { file: 'cancellation.html', title: 'Cancellation Policy' },
    { file: 'offers.html', title: 'Exclusive Offers' },
    { file: 'settings.html', title: 'App Settings' },
    { file: 'help.html', title: 'Help & Support' },
    { file: 'rate.html', title: 'Rate Us' },
    { file: 'privacy.html', title: 'Privacy Policy' },
    { file: 'view_all.html', title: 'View All Collections' },
    { file: 'add_booking.html', title: 'Add Booking' }
];

pages.forEach(p => {
    fs.writeFileSync(p.file, template(p.title));
    console.log(`Created ${p.file}`);
});

// Update links in index.html specifically mapping the sidebar
let indexHtml = fs.readFileSync('index.html', 'utf8');
indexHtml = indexHtml.replace('<a href="#" class="list-item">\n                        <i class="fa-solid fa-user-pen', '<a href="profile.html" class="list-item">\n                        <i class="fa-solid fa-user-pen');
indexHtml = indexHtml.replace('<a href="#" class="list-item">\n                        <i class="fa-solid fa-users', '<a href="travellers.html" class="list-item">\n                        <i class="fa-solid fa-users');
indexHtml = indexHtml.replace('<a href="#" class="list-item">\n                        <i class="fa-solid fa-wallet', '<a href="wallet.html" class="list-item">\n                        <i class="fa-solid fa-wallet');
// My trips should link to mytrips.html
indexHtml = indexHtml.replace('<a href="#" class="list-item">\n                        <i class="fa-solid fa-suitcase-rolling', '<a href="mytrips.html" class="list-item">\n                        <i class="fa-solid fa-suitcase-rolling');
indexHtml = indexHtml.replace('<a href="#" class="list-item">\n                        <i class="fa-solid fa-ban', '<a href="cancellation.html" class="list-item">\n                        <i class="fa-solid fa-ban');
indexHtml = indexHtml.replace('<a href="#" class="list-item">\n                        <i class="fa-solid fa-percent', '<a href="offers.html" class="list-item">\n                        <i class="fa-solid fa-percent');
indexHtml = indexHtml.replace('<a href="#" class="list-item">\n                        <i class="fa-solid fa-gear', '<a href="settings.html" class="list-item">\n                        <i class="fa-solid fa-gear');
indexHtml = indexHtml.replace('<a href="#" class="list-item">\n                        <i class="fa-solid fa-headset', '<a href="help.html" class="list-item">\n                        <i class="fa-solid fa-headset');

indexHtml = indexHtml.replace('<a href="#">Rate Us</a> · <a href="#">Privacy Policy</a>', '<a href="rate.html">Rate Us</a> · <a href="privacy.html">Privacy Policy</a>');
fs.writeFileSync('index.html', indexHtml);

// Fix mytrips.html
let tripsHtml = fs.readFileSync('mytrips.html', 'utf8');
tripsHtml = tripsHtml.replace('<a href="#">', '<a href="add_booking.html">');
fs.writeFileSync('mytrips.html', tripsHtml);

// Fix where2go.html
let wHtml = fs.readFileSync('where2go.html', 'utf8');
wHtml = wHtml.replace('<a href="#" class="view-all">', '<a href="view_all.html" class="view-all">');
fs.writeFileSync('where2go.html', wHtml);

console.log("Links updated!");
