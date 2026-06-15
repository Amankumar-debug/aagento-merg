const isLoggedIn = sessionStorage.getItem("aagentoAdminLoggedIn") === "true";
const logoutButton = document.getElementById("logout-button");
const tableBody = document.getElementById("enquiry-table-body");
const totalEnquiries = document.getElementById("total-enquiries");
const newRequests = document.getElementById("new-requests");
const demoRequests = document.getElementById("demo-requests");

const demoRows = [
  {
    name: "Ravi Sharma",
    email: "ravi@example.com",
    organisation: "Metro Infra",
    description: "Bridge BIM Workflow",
    status: "New",
    type: "WAITLIST",
    phone: "123-456-7890",
    date: "2026-06-10"
  },
  {
    name: "Ananya Patel",
    email: "ananya@example.com",
    organisation: "Rail Projects Ltd",
    description: "2D/3D GAD Generation",
    status: "In Review",
    type: "WAITLIST",
    phone: "987-654-3210",
    date: "2026-06-11"
  },
  {
    name: "Vikram Singh",
    email: "vikram@example.com",
    organisation: "Urban Bridges Co",
    description: "Health Monitoring",
    status: "Contacted",
    type: "WAITLIST",
    phone: "555-555-5555",
    date: "2026-06-09"
  }
]; // Initialize early for renderRows

if (!isLoggedIn) {
  window.location.replace("../login/");
}

function getStatusClass(status) {
  if (status === "Contacted") return "done";
  if (status === "In Review") return "progress";
  return "new";
}

function escapeHtml(value) {
  return String(value || "-").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}





// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  // Set initial icon
  themeToggle.innerHTML = `<span class="material-symbols-outlined">${currentTheme === 'dark' ? 'light_mode' : 'dark_mode'}</span>`;
  themeToggle.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.innerHTML = `<span class="material-symbols-outlined">${newTheme === 'dark' ? 'light_mode' : 'dark_mode'}</span>`;
  });
}
// Logout button handler
if (logoutButton) {
  logoutButton.addEventListener('click', () => {
    // Clear session and redirect to login page
    sessionStorage.removeItem('aagentoAdminLoggedIn');
    window.location.replace('../login/index.html');
  });
}

async function fetchEnquiriesFromAPI() {
  try {
    // Helper to fetch by type
    const fetchByType = async (type) => {
      const url = `https://bridge-gad-dev.aagento.ai/api/v1/waitlist?page=1&limit=999&type=${type}`;
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`Network response was not ok for type ${type}`);
      const data = await resp.json();
      const items = data.results || data;
      const itemsArray = Array.isArray(items) ? items : [items];
      return itemsArray.map(item => ({
        name: item.name || item.fullName || 'N/A',
        email: item.email || 'N/A',
        organisation: item.organisation || item.company || 'N/A',
        description: item.description || item.interest || 'N/A',
        status: item.status || 'New',
        type: type
      }));
    };
    // Fetch both WAITLIST and SALES
    const [waitlistData, salesData] = await Promise.all([
      fetchByType('WAITLIST'),
      fetchByType('SALES')
    ]);
    // Combine results
    return [...waitlistData, ...salesData];
  } catch (err) {
    console.error('Failed to fetch enquiries:', err);
    return [];
  }
}

// apiRows already declared above

// Initial data load
(async () => {
  apiRows = await fetchEnquiriesFromAPI();
  renderRows();
})();

// Periodic refresh (every 30 seconds)
setInterval(async () => {
  apiRows = await fetchEnquiriesFromAPI();
  renderRows();
}, 30000);

// Global filter state
const typeFilterSelect = document.getElementById('type-filter');
let currentFilterType = 'ALL';
if (typeFilterSelect) {
  typeFilterSelect.addEventListener('change', (e) => {
    currentFilterType = e.target.value;
    renderRows();
  });
}

function renderRows() {
  let savedRows = [];
  try {
    savedRows = JSON.parse(localStorage.getItem('aagentoEnquiries') || '[]');
  } catch (error) {
    savedRows = [];
  }
  const rows = savedRows.length ? savedRows : (apiRows.length ? apiRows : demoRows);
  const filteredRows = currentFilterType === 'ALL' ? rows : rows.filter(row => row.type === currentFilterType);
  tableBody.innerHTML = filteredRows.map(row => `
  <tr class="${row.status === 'New' ? 'enquiry-row new' : ''}">
    <td>${escapeHtml(row.name)}</td>
    <td>${escapeHtml(row.email)}</td>
    <td>${escapeHtml(row.organisation)}</td>
    <td>${escapeHtml(row.phone || '-')}</td>
    <td>${escapeHtml(row.date || '-')}</td>
    <td>${escapeHtml(row.description)}</td>
    <td><span class="status ${getStatusClass(row.status)}">${escapeHtml(row.status || 'New')}</span></td>
    <td>${escapeHtml(row.type || '')}</td>
  </tr>`).join('');

  totalEnquiries.textContent = String(filteredRows.length).padStart(2, '0');
  newRequests.textContent = String(filteredRows.filter(row => (row.status || 'New') === 'New').length).padStart(2, '0');
  demoRequests.textContent = savedRows.length ? '00' : String(demoRows.length).padStart(2, '0');

  // Update type totals (all rows, not filtered)
  const allRows = rows;
  const waitlistCount = allRows.filter(row => row.type === 'WAITLIST').length;
  const salesCount = allRows.filter(row => row.type === 'SALES').length;
  const combinedCount = waitlistCount + salesCount;

  const waitlistTotalEl = document.getElementById('waitlist-total');
  const salesTotalEl = document.getElementById('sales-total');
  const combinedTotalEl = document.getElementById('combined-total');

  if (waitlistTotalEl) waitlistTotalEl.textContent = String(waitlistCount).padStart(2, '0');
  if (salesTotalEl) salesTotalEl.textContent = String(salesCount).padStart(2, '0');
  if (combinedTotalEl) combinedTotalEl.textContent = String(combinedCount).padStart(2, '0');
}

