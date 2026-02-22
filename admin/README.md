# One Trust IT Studio Admin

A full-stack web design studio management application with PostgreSQL backend.

## Quick Start with Docker

```bash
# Start PostgreSQL
docker-compose up -d

# Install dependencies
npm install

# Start development servers (API + Frontend)
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- API: http://localhost:3001

## Manual PostgreSQL Setup

If you already have PostgreSQL installed:

```bash
# Create database
createdb one_trust_it

# Set connection string
export DATABASE_URL=postgresql://user:password@localhost:5432/one_trust_it

# Start the app
npm run dev
```

## Project Structure

```
admin/
├── server/
│   └── index.ts         # Express API server with PostgreSQL
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Toast.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Sites.tsx
│   │   ├── Templates.tsx
│   │   ├── Clients.tsx
│   │   └── Leads.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── docker-compose.yml
├── package.json
└── .env.example
```

## Database Schema

- **clients** - Client management
- **sites** - Client websites/projects
- **leads** - Potential clients
- **templates** - Website templates
- **activity** - Audit log
- **users** - Admin users

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/stats | Dashboard statistics |
| GET | /api/clients | List all clients |
| POST | /api/clients | Create client |
| DELETE | /api/clients/:id | Delete client |
| GET | /api/sites | List all sites |
| POST | /api/sites | Create site |
| DELETE | /api/sites/:id | Delete site |
| GET | /api/templates | List all templates |
| GET | /api/leads | List all leads |
| POST | /api/leads | Create lead |
| PUT | /api/leads/:id/status | Update lead status |
| GET | /api/activity | Recent activity |
| GET | /api/health | Health check |
