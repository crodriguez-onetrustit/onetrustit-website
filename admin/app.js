import { templates, clients, sites, leads, activity, darkenColor, getClient, getSite, getTemplate } from './data.js';

const STORAGE_KEY = 'onetrustit_admin_v1';

let state = {
    clients: [...clients],
    sites: [...sites],
    leads: [...leads],
    activity: [...activity]
};

let selectedTemplate = null;

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        const p = JSON.parse(saved);
        state.clients = p.clients || state.clients;
        state.sites = p.sites || state.sites;
        state.leads = p.leads || state.leads;
        state.activity = p.activity || state.activity;
    }
}

function init() {
    loadData();
    setupNavigation();
    renderDashboard();
}

function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            if (page) navigate(page);
        });
    });
}

function navigate(page) {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.querySelector(`.nav-item[data-page="${page}"]`)?.classList.add('active');
    document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${page}`).classList.add('active');
    
    const names = { dashboard: 'Dashboard', sites: 'My Sites', templates: 'Templates', clients: 'Clients', leads: 'Leads' };
    document.getElementById('page-breadcrumb').textContent = names[page] || page;
    
    if (page === 'dashboard') renderDashboard();
    if (page === 'sites') renderSites();
    if (page === 'templates') renderTemplates();
    if (page === 'clients') renderClients();
    if (page === 'leads') renderLeads();
}

function renderDashboard() {
    document.getElementById('stat-sites').textContent = state.sites.filter(s => s.status === 'live').length;
    document.getElementById('stat-clients').textContent = state.clients.length;
    document.getElementById('stat-leads').textContent = state.leads.length;
    document.getElementById('stat-templates').textContent = templates.length;
    
    document.getElementById('live-sites').innerHTML = state.sites.filter(s => s.status === 'live').map(site => `
        <div class="site-card" style="margin-bottom: 12px;">
            <div class="site-icon" style="background: ${site.color};"><i class="fas fa-globe"></i></div>
            <div class="site-info">
                <div class="site-name">${site.name}</div>
                <div class="site-domain">${site.domain}</div>
            </div>
            <span class="site-status status live">Live</span>
        </div>
    `).join('');
    
    document.getElementById('activity-feed').innerHTML = state.activity.map(a => `
        <div class="activity-item">
            <div class="activity-icon ${a.color}"><i class="fas fa-${a.icon}"></i></div>
            <div>
                <div class="activity-text">${a.text}</div>
                <div class="activity-time">${a.time}</div>
            </div>
        </div>
    `).join('');
}

function renderSites() {
    document.getElementById('all-sites').innerHTML = state.sites.length ? state.sites.map(site => {
        const client = state.clients.find(c => c.id === site.clientId);
        return `
            <div class="site-card" style="margin-bottom: 12px;">
                <div class="site-icon" style="background: ${site.color};"><i class="fas fa-globe"></i></div>
                <div class="site-info">
                    <div class="site-name">${site.name}</div>
                    <div class="site-domain">${site.domain}</div>
                    <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                        <span style="background: var(--bg); padding: 2px 8px; border-radius: 4px;">${site.tier || 'starter'}</span>
                    </div>
                </div>
                <span class="site-status status ${site.status}">${site.status}</span>
                <div class="actions">
                    <button class="action-btn" onclick="previewSite('${site.template}')"><i class="fas fa-external-link-alt"></i></button>
                    <button class="action-btn danger" onclick="deleteSite(${site.id})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
    }).join('') : '<div style="text-align: center; color: var(--text-muted); padding: 40px;">No sites yet. Create your first site from a template!</div>';
}

function renderTemplates() {
    document.getElementById('templates-grid').innerHTML = templates.map(t => `
        <div class="template-card">
            <div class="template-preview" style="background: linear-gradient(135deg, ${t.color}, ${darkenColor(t.color, 20)});">
                <i class="fas fa-${t.icon}"></i>
                <span class="badge">${t.category}</span>
            </div>
            <div class="template-info">
                <h3 class="template-name">${t.name}</h3>
                <p class="template-category">${t.features.join(' • ')}</p>
                <div style="display: flex; gap: 8px; margin-top: 16px;">
                    <button class="btn btn-secondary" onclick="previewTemplate('${t.id}')" style="flex: 1; padding: 10px;"><i class="fas fa-eye"></i> Preview</button>
                    <button class="btn btn-primary" onclick="startSite('${t.id}')" style="flex: 1; padding: 10px;"><i class="fas fa-plus"></i> Use</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderClients() {
    document.getElementById('clients-table').innerHTML = state.clients.length ? state.clients.map(client => {
        const site = state.sites.find(s => s.id === client.siteId);
        return `
            <tr>
                <td><strong>${client.name}</strong></td>
                <td>${client.company}</td>
                <td>${client.email}</td>
                <td>${site ? `<a href="${site.url}" target="_blank" style="color: var(--primary);">${site.domain}</a>` : '-'}</td>
                <td>
                    <div class="actions">
                        <button class="action-btn" onclick="viewClient(${client.id})"><i class="fas fa-eye"></i></button>
                        <button class="action-btn" onclick="openSiteForClient(${client.id})"><i class="fas fa-globe"></i></button>
                        <button class="action-btn danger" onclick="deleteClient(${client.id})"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `;
    }).join('') : '<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 40px;">No clients yet. Add your first client!</td></tr>';
}

function renderLeads() {
    document.getElementById('lead-new').textContent = state.leads.filter(l => l.status === 'new').length;
    document.getElementById('lead-qualified').textContent = state.leads.filter(l => l.status === 'qualified').length;
    
    document.getElementById('leads-table').innerHTML = state.leads.length ? state.leads.map(lead => `
        <tr>
            <td><strong>${lead.name}</strong></td>
            <td>${lead.company}</td>
            <td>${lead.source}</td>
            <td>${lead.interest}</td>
            <td><span class="status ${lead.status}">${lead.status}</span></td>
            <td>
                <div class="actions">
                    <button class="action-btn" onclick="convertLead(${lead.id})"><i class="fas fa-check"></i></button>
                    <button class="action-btn" onclick="emailLead(${lead.id})"><i class="fas fa-envelope"></i></button>
                    <button class="action-btn danger" onclick="deleteLead(${lead.id})"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('') : '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 40px;">No leads yet. Add your first lead!</td></tr>';
}

window.previewTemplate = function(templateId) {
    const paths = { 
        restaurant: '../templates/restaurant/index.html', 
        legal: '../templates/legal/index.html', 
        wellness: '../templates/wellness/index.html', 
        tech: '../templates/tech/index.html', 
        realestate: '../templates/realestate/index.html', 
        fitness: '../templates/fitness/index.html', 
        homeservices: '../templates/homeservices/index.html',
        medical: '../templates/medical/index.html',
        'junk-removal': '../templates/junk-removal/index.html' 
    };
    if (paths[templateId]) {
        window.open(paths[templateId], '_blank');
    }
};

window.previewSite = window.previewTemplate;

window.startSite = function(templateId) {
    selectedTemplate = getTemplate(templateId);
    document.getElementById('selected-template-display').style.background = `${selectedTemplate.color}20`;
    document.getElementById('selected-template-icon').className = `fas fa-${selectedTemplate.icon}`;
    document.getElementById('selected-template-icon').style.color = selectedTemplate.color;
    document.getElementById('selected-template-name').textContent = `${selectedTemplate.name} (${selectedTemplate.category})`;
    
    const select = document.getElementById('site-client');
    select.innerHTML = state.clients.map(c => `<option value="${c.id}">${c.name} - ${c.company}</option>`).join('');
    document.getElementById('site-name').value = '';
    document.getElementById('site-domain').value = '';
    openModal('site');
};

window.createSite = function() {
    if (!selectedTemplate) { showToast('Error', 'Please select a template first', 'error'); return; }
    
    const tier = document.getElementById('site-tier').value;
    const name = document.getElementById('site-name').value.trim();
    const clientId = parseInt(document.getElementById('site-client').value);
    const domain = document.getElementById('site-domain').value.trim();
    
    if (!name) { showToast('Error', 'Site name required', 'error'); return; }
    
    const newSite = {
        id: Math.max(0, ...state.sites.map(s => s.id)) + 1,
        name,
        clientId,
        template: selectedTemplate.id,
        tier,
        domain: domain || `${name.toLowerCase().replace(/\s+/g, '')}.com`,
        url: `https://${domain || name.toLowerCase().replace(/\s+/g, '')}.com`,
        status: 'draft',
        color: selectedTemplate.color,
        created: new Date().toISOString().split('T')[0]
    };
    
    state.sites.push(newSite);
    saveData();
    closeModal('site');
    showToast('Success', `${tier.charAt(0).toUpperCase() + tier.slice(1)} site created!`, 'success');
    navigate('sites');
};

window.openSiteForClient = function(clientId) {
    const client = getClient(clientId);
    if (client.siteId) {
        const site = getSite(client.siteId);
        window.previewSite(site.template);
    } else {
        showToast('Info', 'No site yet. Create one from templates.', 'info');
        navigate('templates');
    }
};

window.deleteSite = function(id) {
    if (confirm('Delete this site?')) {
        state.sites = state.sites.filter(s => s.id !== id);
        saveData();
        renderSites();
        showToast('Success', 'Site deleted', 'success');
    }
};

window.viewClient = function(id) {
    const c = getClient(id);
    alert(`${c.name}\n${c.company}\n${c.email}\n${c.phone}`);
};

window.deleteClient = function(id) {
    if (confirm('Delete this client? Their site will also be removed.')) {
        state.sites = state.sites.filter(s => s.clientId !== id);
        state.clients = state.clients.filter(c => c.id !== id);
        saveData();
        renderClients();
        showToast('Success', 'Client deleted', 'success');
    }
};

window.convertLead = function(id) {
    const lead = state.leads.find(l => l.id === id);
    lead.status = 'qualified';
    saveData();
    renderLeads();
    showToast('Success', 'Lead qualified!', 'success');
};

window.deleteLead = function(id) {
    if (confirm('Delete this lead?')) {
        state.leads = state.leads.filter(l => l.id !== id);
        saveData();
        renderLeads();
        showToast('Success', 'Lead deleted', 'success');
    }
};

window.emailLead = function(id) {
    const lead = state.leads.find(l => l.id === id);
    window.location.href = `mailto:${lead.email}`;
};

window.openModal = function(id) { document.getElementById(`modal-${id}`).classList.add('active'); };
window.closeModal = function(id) { document.getElementById(`modal-${id}`).classList.remove('active'); };
window.openClientModal = function() { openModal('client'); };
window.openLeadModal = function() { openModal('lead'); };

window.saveClient = function() {
    const name = document.getElementById('client-name').value.trim();
    const email = document.getElementById('client-email').value.trim();
    if (!name || !email) { showToast('Error', 'Name and email required', 'error'); return; }
    
    state.clients.push({
        id: Math.max(0, ...state.clients.map(c => c.id)) + 1,
        name,
        company: document.getElementById('client-company').value.trim(),
        email,
        phone: document.getElementById('client-phone').value.trim()
    });
    saveData();
    closeModal('client');
    renderClients();
    showToast('Success', 'Client added!', 'success');
};

window.saveLead = function() {
    const name = document.getElementById('lead-name').value.trim();
    const email = document.getElementById('lead-email').value.trim();
    if (!name || !email) { showToast('Error', 'Name and email required', 'error'); return; }
    
    state.leads.push({
        id: Math.max(0, ...state.leads.map(l => l.id)) + 1,
        name,
        company: document.getElementById('lead-company').value.trim(),
        email,
        source: document.getElementById('lead-source').value,
        interest: 'General',
        status: 'new'
    });
    saveData();
    closeModal('lead');
    renderLeads();
    showToast('Success', 'Lead added!', 'success');
};

function showToast(title, message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon"><i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'}"></i></div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
        </div>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}

document.addEventListener('DOMContentLoaded', init);
