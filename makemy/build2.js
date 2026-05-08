const fs = require('fs');

const template = (title, icon) => `<!DOCTYPE html>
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
        .card { background: white; border-radius: 12px; padding: 32px 16px; margin: -20px 16px 0 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); text-align: center; color: #666; }
        .promo { background: #eef7ff; color: #008cff; padding: 12px; border-radius: 8px; margin-top: 16px; font-weight: 700; font-size: 14px;}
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
            <i class="fa-solid ${icon}" style="font-size: 40px; color: #008cff; margin-bottom: 16px;"></i>
            <h2 style="font-size: 18px; color: #141823; margin-bottom: 8px;">Results for ${title}</h2>
            <p style="font-size: 14px;">Inventory fetched successfully. (This is a mock endpoint screen).</p>
            <div class="promo"><i class="fa-solid fa-bolt"></i> Real-time data sync simulated.</div>
            <button style="background: #008cff; color: white; border: none; padding: 12px 24px; border-radius: 8px; margin-top: 24px; font-weight: 700;" onclick="window.history.back()">GO BACK</button>
        </div>
        <div class="bottom-section" style="position:fixed;">
            <div class="nav-wrapper">
                <nav class="pill-nav">
                    <a href="index.html" class="pill-item active"><i class="fa-solid fa-house"></i><span>Home</span></a>
                    <a href="mytrips.html" class="pill-item"><i class="fa-solid fa-suitcase-rolling"></i><span>My Trips</span></a>
                </nav>
            </div>
        </div>
    </div>
</body>
</html>`;

const targets = [
    { source: "forex.html", file: "forex_rates.html", title: "Live Forex Rates", icon: "fa-money-bill-transfer" },
    { source: "tours.html", file: "tours_explore.html", title: "Tours & Packages", icon: "fa-hot-tub-person" },
    { source: "hourly_stays.html", file: "hourly_results.html", title: "Hourly Hotels", icon: "fa-clock" },
    { source: "visa.html", file: "visa_requirements.html", title: "Visa Requirements", icon: "fa-passport" },
    { source: "insurance.html", file: "insurance_quotes.html", title: "Insurance Quotes", icon: "fa-shield-halved" },
    { source: "holidays.html", file: "holidays_results.html", title: "Holiday Stays", icon: "fa-umbrella-beach" }
];

targets.forEach(t => {
    // Generate HTML Page
    fs.writeFileSync(t.file, template(t.title, t.icon));
    console.log(`Created ${t.file}`);

    // Update proper anchor in the source file
    let srcData = fs.readFileSync(t.source, 'utf8');
    srcData = srcData.replace('<button class="btn-search">', `<button class="btn-search" onclick="window.location.href='${t.file}'">`);
    fs.writeFileSync(t.source, srcData);
    console.log(`Updated ${t.source} links`);
});
