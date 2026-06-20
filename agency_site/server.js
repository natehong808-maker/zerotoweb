const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;
const LEADS_FILE = '/home/team/shared/leads.json';

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post('/submit-lead', (req, res) => {
    const newLead = {
        ...req.body,
        timestamp: new Date().toISOString()
    };

    fs.readFile(LEADS_FILE, 'utf8', (err, data) => {
        let leads = [];
        if (!err && data) {
            try {
                leads = JSON.parse(data);
            } catch (e) {
                leads = [];
            }
        }

        leads.push(newLead);

        fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), (err) => {
            if (err) {
                console.error('Error saving lead:', err);
                return res.status(500).json({ success: false, message: 'Internal Server Error' });
            }
            res.json({ success: true, message: 'Lead submitted successfully!' });
        });
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`ZeroToWeb Agency running at http://0.0.0.0:${PORT}`);
});
