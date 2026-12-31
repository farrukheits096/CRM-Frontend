import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import '../scss/main.scss';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import * as bootstrap from 'bootstrap';
window.bootstrap = bootstrap;
import './charts.js';
import './wizard.js';
import './role-manager.js';
import './ticket-add.js';
import './reports.js';
import './services-dropdown.js';
import './star-rating.js';
import './action-button-dropdown.js';
import './create-inquiry-popup.js';
import './quotation-followup.js';
import './existing-client-selector.js';
import './app-swither.js';

document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(element => {
    new bootstrap.Tooltip(element);
});
const body = document.body;
const isDesktop = () => window.matchMedia('(min-width: 62rem)').matches;

// Sidebar toggle (desktop: collapse, mobile: slide-in)
document.getElementById('sidebarToggle')?.addEventListener('click', () => {
  body.classList.toggle(isDesktop() ? 'sidebar-collapsed' : 'sidebar-open');
});
document.getElementById('sidebarBackdrop')?.addEventListener('click', () => {
  body.classList.remove('sidebar-open');
});

// Theme toggle (Bootstrap 5.3 color modes)
// const root = document.documentElement;
// const themeBtn = document.getElementById('themeToggle');
// const whiteBackgroundElements = document.querySelectorAll(
//   '.form-control.bg-white, .form-select.bg-white, .app-topbar .topbar-actions .bg-white, .reminder-message-preview__header.bg-white, .reminder-message-preview__body.bg-white'
// );
// const applyTheme = (t) => {
//   root.setAttribute('data-bs-theme', t);
//   themeBtn.querySelector('i').className = t === 'dark' ? 'bi bi-moon-stars fs-5' : 'bi bi-sun fs-5';
//   whiteBackgroundElements.forEach((element) => element.classList.toggle('bg-white', t !== 'dark'));
//   localStorage.setItem('theme', t);
// };
// applyTheme(localStorage.getItem('theme') || 'light');
// themeBtn?.addEventListener('click', () =>
//   applyTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark')
// );

// Highlight the current page in the sidebar (and open its submenu)
const currentPage = location.pathname.split('/').pop() || 'dashboard.html';
const sidebarPage = {
  'user-details.html': 'users.html',
  'user-details.html': 'add-inquiry.html',
  'users-trash.html': 'users.html',
  'branch-add.html': 'branches.html',
  'subscription-details.html': 'subscriptions.html',
  'renew-subscription.html': 'renewals.html',
  'add-on-plan-details.html': 'add-on-plans.html',
  'add-on-plan-add.html': 'add-on-plans.html',
  'ticket-add.html': 'support-tickets.html',
  'role-add.html': 'roles.html',
  'permission-add.html': 'permissions.html',
  'module-add.html': 'modules.html',
  'menu-add.html': 'menu-management.html',
  'company-approval-review.html': 'company-approvals.html',
}[currentPage] || currentPage;
let activeSidebarLink;

document.querySelectorAll('.sidebar-nav a.nav-link[href]').forEach((link) => {
  const linkPage = link.getAttribute('href').split('/').pop();
  if (linkPage !== sidebarPage) return;

  link.classList.add('active');
  activeSidebarLink = link;

  const submenu = link.closest('.collapse');
  if (submenu) {
    submenu.classList.add('show');
    const toggle = document.querySelector(`[href="#${submenu.id}"]`);
    toggle?.classList.remove('collapsed');
    toggle?.setAttribute('aria-expanded', 'true');
  }
});

if (activeSidebarLink) {
  requestAnimationFrame(() => {
    const sidebarNav = activeSidebarLink.closest('.sidebar-nav');
    if (!sidebarNav) return;

    const navBounds = sidebarNav.getBoundingClientRect();
    const linkBounds = activeSidebarLink.getBoundingClientRect();
    const padding = 50;

    if (linkBounds.top < navBounds.top + padding) {
      sidebarNav.scrollTop -= (navBounds.top - linkBounds.top) + padding;
    } else if (linkBounds.bottom > navBounds.bottom - padding) {
      sidebarNav.scrollTop += (linkBounds.bottom - navBounds.bottom) + padding;
    }
  });
}

document.querySelectorAll('.users-table tbody tr').forEach((row) => {
  row.addEventListener('click', (event) => {
    if (event.target.closest('a, button, input, select, textarea, label')) return;
    window.location.href = 'user-details.html';
  });
});

document.querySelectorAll('.subscriptions-table tbody tr').forEach((row) => {
  row.addEventListener('click', (event) => {
    if (event.target.closest('a, button, input, select, textarea, label')) return;
    window.location.href = 'subscription-details.html';
  });
});

// Datepicker Plugin
document.addEventListener("DOMContentLoaded", () => {
    flatpickr("#dashboardDateRange", {
        mode: "range",
        dateFormat: "Y-m-d",
        altInput: true,
        altFormat: "M j, Y",
        allowInput: true,
        rangeSeparator: " - ",
        onChange: function (selectedDates, dateStr) {
            console.log("Selected date range:", dateStr);
        }
    });
});

// Select Company name on corporate customer dropdown select
const customerType = document.getElementById('customerType');
const companyNameWrapper = document.getElementById('companyNameWrapper');

if (customerType && companyNameWrapper) {
    customerType.addEventListener('change', function () {
        companyNameWrapper.classList.toggle('d-none', this.value !== 'corporate');
    });
}

// Show phone number field in Inquiry form when existing customer is selected
const customerStatusRadios = document.querySelectorAll(
    'input[name="customerStatus"]'
);
const mobileNumberWrapper = document.getElementById('mobileNumberWrapper');
customerStatusRadios.forEach(radio => {
    radio.addEventListener('change', function () {
        mobileNumberWrapper.classList.toggle(
            'd-none',
            this.value !== 'existing'
        );
    });
});

// Close modal on button click
document.addEventListener('click', function (e) {
    const editButton = e.target.closest('.edit-detail');

    if (!editButton) return;

    const dropdown = editButton.closest('.inquiry-action-dropdown');

    if (dropdown) {
        dropdown.querySelector('.inquiry-action-menu').classList.remove('active');
        dropdown.classList.remove('active');
    }
});

document.addEventListener('show.bs.modal', function () {
    document.querySelectorAll('.inquiry-action-menu.show').forEach(menu => {
        menu.classList.remove('show');
    });
});

