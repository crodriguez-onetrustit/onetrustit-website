import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { Pool } from 'pg';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

interface InMemoryDB {
    clients: any[];
    sites: any[];
    leads: any[];
    activity: any[];
    templates: any[];
    users: any[];
}

const defaultData: InMemoryDB = {
    clients: [
        { id: 'c1', name: 'Anthony Rodriguez', company: 'Tony & A Enterprises LLC', email: 'contact@tonyandaenterprisellc.net', phone: '(908) 251-9749', address: '380 Park Avenue, Orange NJ 07050', created_at: new Date().toISOString() },
        { id: 'c2', name: 'Blue Horizon Team', company: 'Blue Horizon Landscapes LLC', email: 'info@bluehorizonlandscapes.com', phone: '(914) 755-8141', created_at: new Date().toISOString() }
    ],
    sites: [
        { id: 's1', client_id: 'c1', name: 'Tony & A Enterprises', template: 'restaurant', tier: 'professional', domain: 'tonyandaenterprisellc.net', url: 'https://tonyandaenterprisellc.net', status: 'live', color: '#c2410c', created_at: new Date().toISOString() },
        { id: 's2', client_id: 'c2', name: 'Blue Horizon Landscapes', template: 'tech', tier: 'starter', domain: 'bluehorizonlandscapes.com', url: 'https://bluehorizonlandscapes.com', status: 'live', color: '#6366f1', created_at: new Date().toISOString() }
    ],
    leads: [
        { id: 'l1', name: 'Sarah Williams', company: 'Williams Consulting', email: 'sarah@williams.com', source: 'Website', interest: 'Restaurant', status: 'new', created_at: new Date().toISOString() }
    ],
    activity: [
        { id: 'a1', text: 'Site updated for Tony & A Enterprises', time: '2h ago', icon: 'globe', color: 'green', created_at: new Date().toISOString() }
    ],
    templates: [
        { id: 'restaurant', name: 'Restaurant', slug: 'restaurant', category: 'Food & Beverage', description: 'Elegant restaurant website', icon: 'utensils', color: '#c2410c', features: JSON.stringify(['Menu', 'Reservations', 'Gallery']) },
        { id: 'legal', name: 'Legal', slug: 'legal', category: 'Professional', description: 'Professional law firm website', icon: 'gavel', color: '#1e3a5f', features: JSON.stringify(['Attorneys', 'Practice Areas']) },
        { id: 'wellness', name: 'Wellness', slug: 'wellness', category: 'Healthcare', description: 'Spa and wellness website', icon: 'spa', color: '#059669', features: JSON.stringify(['Booking', 'Treatments']) },
        { id: 'tech', name: 'Tech Startup', slug: 'tech', category: 'Technology', description: 'Modern SaaS website', icon: 'rocket', color: '#6366f1', features: JSON.stringify(['Product', 'Pricing']) },
        { id: 'realestate', name: 'Real Estate', slug: 'realestate', category: 'Property', description: 'Real estate agency website', icon: 'home', color: '#0369a1', features: JSON.stringify(['Listings', 'Agents']) },
        { id: 'fitness', name: 'Fitness', slug: 'fitness', category: 'Health', description: 'Gym and fitness website', icon: 'dumbbell', color: '#dc2626', features: JSON.stringify(['Classes', 'Membership']) },
        { id: 'homeservices', name: 'Home Services', slug: 'homeservices', category: 'Service Business', description: 'Home services website', icon: 'wrench', color: '#ca8a04', features: JSON.stringify(['Booking', 'Quotes']) },
        { id: 'medical', name: 'Medical', slug: 'medical', category: 'Healthcare', description: 'Medical practice website', icon: 'heart-pulse', color: '#0891b2', features: JSON.stringify(['Appointments', 'Patient Portal']) },
        { id: 'junk-removal', name: 'Junk Removal', slug: 'junk-removal', category: 'Service Business', description: 'Junk removal website', icon: 'trash', color: '#16a34a', features: JSON.stringify(['Residential', 'Commercial']) }
    ],
    users: [
        { id: 'u1', email: 'admin@onetrustit.com', name: 'Admin User', role: 'admin', created_at: new Date().toISOString() }
    ]
};

let db: InMemoryDB;
let usePostgres = false;
let pool: Pool | null = null;

const DATA_FILE = join(__dirname, 'data.json');

async function tryPostgresConnect(): Promise<boolean> {
    const connectionString = process.env.DATABASE_URL || 'postgresql://onetrustit:onetrustit_secret@localhost:5432/one_trust_it';
    
    try {
        pool = new Pool({ connectionString, connectionTimeoutMillis: 3000 });
        const result = await pool.query('SELECT 1');
        console.log('Connected to PostgreSQL');
        usePostgres = true;
        
        await pool.query(`
            CREATE TABLE IF NOT EXISTS clients (
                id TEXT PRIMARY KEY, name TEXT NOT NULL, company TEXT,
                email TEXT NOT NULL UNIQUE, phone TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS sites (
                id TEXT PRIMARY KEY, client_id TEXT, name TEXT NOT NULL, template TEXT NOT NULL,
                tier TEXT DEFAULT 'starter', domain TEXT, url TEXT, status TEXT DEFAULT 'draft', color TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS leads (
                id TEXT PRIMARY KEY, name TEXT NOT NULL, company TEXT, email TEXT NOT NULL,
                phone TEXT, source TEXT DEFAULT 'Website', interest TEXT, status TEXT DEFAULT 'new',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS activity (
                id TEXT PRIMARY KEY, text TEXT NOT NULL, time TEXT NOT NULL, icon TEXT, color TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS templates (
                id TEXT PRIMARY KEY, name TEXT NOT NULL, slug TEXT NOT NULL UNIQUE, category TEXT,
                description TEXT, icon TEXT, color TEXT, features JSONB,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT, role TEXT DEFAULT 'admin',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        
        const templateCount = await pool.query('SELECT COUNT(*) FROM templates');
        if (parseInt(templateCount.rows[0].count) === 0) {
            await pool.query(`
                INSERT INTO templates VALUES
                ('restaurant', 'Restaurant', 'restaurant', 'Food & Beverage', 'Elegant restaurant website', 'utensils', '#c2410c', '["Menu", "Reservations", "Gallery"]'),
                ('legal', 'Legal', 'legal', 'Professional', 'Professional law firm website', 'gavel', '#1e3a5f', '["Attorneys", "Practice Areas"]'),
                ('wellness', 'Wellness', 'wellness', 'Healthcare', 'Spa and wellness website', 'spa', '#059669', '["Booking", "Treatments"]'),
                ('tech', 'Tech Startup', 'tech', 'Technology', 'Modern SaaS website', 'rocket', '#6366f1', '["Product", "Pricing"]'),
                ('realestate', 'Real Estate', 'realestate', 'Property', 'Real estate agency website', 'home', '#0369a1', '["Listings", "Agents"]'),
                ('fitness', 'Fitness', 'fitness', 'Health', 'Gym and fitness website', 'dumbbell', '#dc2626', '["Classes", "Membership"]'),
                ('homeservices', 'Home Services', 'homeservices', 'Service Business', 'Home services website', 'wrench', '#ca8a04', '["Booking", "Quotes"]'),
                ('medical', 'Medical', 'medical', 'Healthcare', 'Medical practice website', 'heart-pulse', '#0891b2', '["Appointments", "Patient Portal"]'),
                ('junk-removal', 'Junk Removal', 'junk-removal', 'Service Business', 'Junk removal website', 'trash', '#16a34a', '["Residential", "Commercial"]')
            `);
            await pool.query("INSERT INTO users (id, email, name, role) VALUES ('u1', 'admin@onetrustit.com', 'Admin User', 'admin')");
        }
        
        return true;
    } catch (error) {
        console.log('PostgreSQL not available, using file-based storage');
        if (pool) { await pool.end(); pool = null; }
        return false;
    }
}

function loadInMemoryDB() {
    if (existsSync(DATA_FILE)) {
        try {
            db = JSON.parse(readFileSync(DATA_FILE, 'utf-8'));
        } catch {
            db = { ...defaultData };
        }
    } else {
        db = { ...defaultData };
        saveInMemoryDB();
    }
}

function saveInMemoryDB() {
    writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
}

// Helper functions for both backends
async function getStats() {
    if (usePostgres && pool) {
        const liveSites = await pool.query("SELECT COUNT(*) FROM sites WHERE status = 'live'");
        const clients = await pool.query('SELECT COUNT(*) FROM clients');
        const leads = await pool.query('SELECT COUNT(*) FROM leads');
        const templates = await pool.query('SELECT COUNT(*) FROM templates');
        return {
            liveSites: parseInt(liveSites.rows[0].count),
            clients: parseInt(clients.rows[0].count),
            leads: parseInt(leads.rows[0].count),
            templates: parseInt(templates.rows[0].count)
        };
    }
    return {
        liveSites: db.sites.filter(s => s.status === 'live').length,
        clients: db.clients.length,
        leads: db.leads.length,
        templates: db.templates.length
    };
}

// API Routes
app.get('/api/stats', async (req, res) => {
    try {
        res.json(await getStats());
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

app.get('/api/clients', async (req, res) => {
    try {
        if (usePostgres && pool) {
            const result = await pool.query('SELECT c.*, s.id as site_id FROM clients c LEFT JOIN sites s ON c.id = s.client_id ORDER BY c.created_at DESC');
            res.json(result.rows);
        } else {
            res.json(db.clients);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch clients' });
    }
});

app.post('/api/clients', async (req, res) => {
    const { name, company, email, phone } = req.body;
    const id = uuidv4();
    try {
        if (usePostgres && pool) {
            await pool.query('INSERT INTO clients (id, name, company, email, phone) VALUES ($1, $2, $3, $4, $5)', [id, name, company, email, phone]);
            const result = await pool.query('SELECT * FROM clients WHERE id = $1', [id]);
            res.status(201).json(result.rows[0]);
        } else {
            if (db.clients.find(c => c.email === email)) {
                return res.status(400).json({ error: 'Email already exists' });
            }
            db.clients.push({ id, name, company, email, phone, created_at: new Date().toISOString() });
            saveInMemoryDB();
            res.status(201).json(db.clients.find(c => c.id === id));
        }
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

app.delete('/api/clients/:id', async (req, res) => {
    try {
        if (usePostgres && pool) {
            await pool.query('DELETE FROM sites WHERE client_id = $1', [req.params.id]);
            await pool.query('DELETE FROM clients WHERE id = $1', [req.params.id]);
        } else {
            db.sites = db.sites.filter(s => s.client_id !== req.params.id);
            db.clients = db.clients.filter(c => c.id !== req.params.id);
            saveInMemoryDB();
        }
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete client' });
    }
});

app.get('/api/sites', async (req, res) => {
    try {
        if (usePostgres && pool) {
            const result = await pool.query('SELECT s.*, c.name as client_name, c.company as client_company FROM sites s LEFT JOIN clients c ON s.client_id = c.id ORDER BY s.created_at DESC');
            res.json(result.rows);
        } else {
            res.json(db.sites);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch sites' });
    }
});

app.post('/api/sites', async (req, res) => {
    const { client_id, name, template, tier, domain } = req.body;
    const id = uuidv4();
    const color = '#c2410c';
    const url = `https://${domain || name.toLowerCase().replace(/\s+/g, '') + '.com'}`;
    try {
        if (usePostgres && pool) {
            await pool.query('INSERT INTO sites (id, client_id, name, template, tier, domain, url, status, color) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
                [id, client_id, name, template, tier, domain || `${name.toLowerCase().replace(/\s+/g, '')}.com`, url, 'draft', color]);
            const result = await pool.query('SELECT * FROM sites WHERE id = $1', [id]);
            res.status(201).json(result.rows[0]);
        } else {
            db.sites.push({ id, client_id, name, template, tier, domain: domain || `${name.toLowerCase().replace(/\s+/g, '')}.com`, url, status: 'draft', color, created_at: new Date().toISOString() });
            saveInMemoryDB();
            res.status(201).json(db.sites.find(s => s.id === id));
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to create site' });
    }
});

app.delete('/api/sites/:id', async (req, res) => {
    try {
        if (usePostgres && pool) {
            await pool.query('DELETE FROM sites WHERE id = $1', [req.params.id]);
        } else {
            db.sites = db.sites.filter(s => s.id !== req.params.id);
            saveInMemoryDB();
        }
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete site' });
    }
});

app.get('/api/templates', async (req, res) => {
    try {
        if (usePostgres && pool) {
            const result = await pool.query('SELECT * FROM templates ORDER BY name');
            res.json(result.rows);
        } else {
            res.json(db.templates);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch templates' });
    }
});

app.get('/api/leads', async (req, res) => {
    try {
        if (usePostgres && pool) {
            const result = await pool.query('SELECT * FROM leads ORDER BY created_at DESC');
            res.json(result.rows);
        } else {
            res.json(db.leads);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch leads' });
    }
});

app.post('/api/leads', async (req, res) => {
    const { name, company, email, phone, source, interest } = req.body;
    const id = uuidv4();
    try {
        if (usePostgres && pool) {
            await pool.query('INSERT INTO leads (id, name, company, email, phone, source, interest, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
                [id, name, company, email, phone, source || 'Website', interest || 'General', 'new']);
            const result = await pool.query('SELECT * FROM leads WHERE id = $1', [id]);
            res.status(201).json(result.rows[0]);
        } else {
            db.leads.push({ id, name, company, email, phone, source: source || 'Website', interest: interest || 'General', status: 'new', created_at: new Date().toISOString() });
            saveInMemoryDB();
            res.status(201).json(db.leads.find(l => l.id === id));
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to create lead' });
    }
});

app.put('/api/leads/:id/status', async (req, res) => {
    const { status } = req.body;
    try {
        if (usePostgres && pool) {
            await pool.query('UPDATE leads SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2', [status, req.params.id]);
            const result = await pool.query('SELECT * FROM leads WHERE id = $1', [req.params.id]);
            res.json(result.rows[0]);
        } else {
            const lead = db.leads.find(l => l.id === req.params.id);
            if (lead) { lead.status = status; saveInMemoryDB(); }
            res.json(lead);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to update lead' });
    }
});

app.delete('/api/leads/:id', async (req, res) => {
    try {
        if (usePostgres && pool) {
            await pool.query('DELETE FROM leads WHERE id = $1', [req.params.id]);
        } else {
            db.leads = db.leads.filter(l => l.id !== req.params.id);
            saveInMemoryDB();
        }
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete lead' });
    }
});

app.get('/api/leads/stats', async (req, res) => {
    try {
        if (usePostgres && pool) {
            const newLeads = await pool.query("SELECT COUNT(*) FROM leads WHERE status = 'new'");
            const qualified = await pool.query("SELECT COUNT(*) FROM leads WHERE status = 'qualified'");
            res.json({ new: parseInt(newLeads.rows[0].count), qualified: parseInt(qualified.rows[0].count) });
        } else {
            res.json({
                new: db.leads.filter(l => l.status === 'new').length,
                qualified: db.leads.filter(l => l.status === 'qualified').length
            });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch lead stats' });
    }
});

app.get('/api/activity', async (req, res) => {
    try {
        if (usePostgres && pool) {
            const result = await pool.query('SELECT * FROM activity ORDER BY created_at DESC LIMIT 10');
            res.json(result.rows);
        } else {
            res.json(db.activity.slice(0, 10));
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch activity' });
    }
});

app.get('/api/users/me', async (req, res) => {
    try {
        if (usePostgres && pool) {
            const result = await pool.query("SELECT id, email, name, role FROM users WHERE id = 'u1'");
            res.json(result.rows[0]);
        } else {
            res.json(db.users[0]);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch user' });
    }
});

app.get('/api/health', async (req, res) => {
    try {
        if (usePostgres && pool) {
            await pool.query('SELECT 1');
            res.json({ status: 'ok', database: 'postgresql', timestamp: new Date().toISOString() });
        } else {
            res.json({ status: 'ok', database: 'file', timestamp: new Date().toISOString() });
        }
    } catch (error) {
        res.json({ status: 'ok', database: 'none', timestamp: new Date().toISOString() });
    }
});

async function start() {
    const postgresAvailable = await tryPostgresConnect();
    if (!postgresAvailable) {
        loadInMemoryDB();
    }
    app.listen(PORT, () => {
        console.log(`API server running on http://localhost:${PORT} (database: ${usePostgres ? 'PostgreSQL' : 'file'})`);
    });
}

start();
