import Chart from 'chart.js/auto';
import { donut } from './charts.js';

const reportLabels = Array.from({ length: 11 }, (_, i) => `${String(i + 1).padStart(2, '0')} May`);
const reportColors = ['#2563eb', '#22c55e', '#8b5cf6', '#f59e0b', '#2dd4bf'];
const initializedReportTabs = new Set();

const lineChart = (id, datasets, { currency = false } = {}) => {
  const canvas = document.getElementById(id);
  if (!canvas) return;

  new Chart(canvas, {
    type: 'line',
    data: {
      labels: reportLabels,
      datasets: datasets.map((dataset, index) => ({
        borderColor: reportColors[index],
        backgroundColor: `${reportColors[index]}18`,
        borderWidth: 2,
        tension: 0.35,
        fill: false,
        pointRadius: 2,
        pointHoverRadius: 5,
        ...dataset,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => {
              const value = context.parsed.y;
              const formattedValue = currency
                ? `PKR ${value.toLocaleString('en-US')}`
                : value.toLocaleString('en-US');
              return `${context.dataset.label}: ${formattedValue}`;
            },
          },
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
          ticks: {
            precision: currency ? undefined : 0,
            callback: (value) => currency && value >= 1000 ? `${(value / 1000).toFixed(value % 1000 ? 1 : 0)}K` : value,
          },
          grid: { color: 'rgba(128,128,128,.12)' },
          border: { display: false },
        },
      },
    },
  });
};

const barChart = (id, labels, data, color = '#2563eb') => {
  const canvas = document.getElementById(id);
  if (!canvas) return;

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ data, backgroundColor: `${color}cc`, borderRadius: 5, maxBarThickness: 36 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: 'rgba(128,128,128,.12)' }, border: { display: false } },
      },
    },
  });
};

const initializeSubscriptionsReport = () => {
  lineChart('reportSubscriptionsActivityChart', [
    { label: 'New subscriptions', data: [38, 42, 51, 45, 59, 64, 57, 68, 72, 81, 76], borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.12)', fill: true },
    { label: 'Renewals', data: [28, 31, 39, 43, 40, 48, 52, 49, 58, 61, 65], borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,.08)', fill: true },
    { label: 'Cancellations', data: [8, 6, 9, 7, 11, 8, 10, 7, 6, 9, 5], borderColor: '#ef4444' },
  ]);
  donut('reportSubscriptionsStatusChart', ['Active', 'Pending', 'Canceled', 'Expired'], [1732, 312, 98, 44],
    ['#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'], { value: '2,186', label: 'Total' });
};

const initializeRevenueReport = () => {
  lineChart('reportRevenueTrendChart', [
    { label: 'Collected revenue', data: [620, 740, 690, 810, 760, 920, 850, 980, 910, 1080, 1150], borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.12)', fill: true },
    { label: 'Refunds', data: [26, 34, 22, 38, 31, 42, 29, 47, 36, 44, 39], borderColor: '#94a3b8' },
  ], { currency: true });
  donut('reportRevenueMethodChart', ['JazzCash', 'Bank transfer', 'Credit card', 'EasyPaisa'], [45.6, 28.4, 18.7, 7.3],
    ['#2563eb', '#22c55e', '#8b5cf6', '#f59e0b'], { value: 'PKR 8.25M', label: 'Revenue' });
};

const initializeInvoicesReport = () => {
  donut('reportInvoiceStatusChart', ['Paid', 'Pending', 'Overdue', 'Void'], [3216, 412, 148, 66],
    ['#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'], { value: '3,842', label: 'Invoices' });
  lineChart('reportInvoiceVolumeChart', [
    { label: 'Issued', data: [96, 104, 112, 98, 121, 116, 128, 119, 137, 142, 151], borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.12)', fill: true },
    { label: 'Paid', data: [82, 91, 94, 88, 102, 106, 111, 103, 120, 126, 132], borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,.08)', fill: true },
  ]);
};

const initializeAddonsReport = () => {
  donut('reportAddonAdoptionChart', ['Additional Storage', 'API Boost', 'Advanced Reports', 'Priority Support', 'Other'],
    [218, 176, 142, 98, 50], reportColors, { value: '684', label: 'Add-ons' });
  lineChart('reportAddonRevenueChart', [
    { label: 'Add-on revenue', data: [92, 104, 98, 121, 116, 134, 128, 143, 139, 158, 171], borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.12)', fill: true },
  ], { currency: true });
};

const initializeTransactionsReport = () => {
  lineChart('reportTransactionVolumeChart', [
    { label: 'Successful', data: [294, 321, 308, 344, 332, 371, 356, 390, 382, 416, 438], borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,.08)', fill: true },
    { label: 'Failed', data: [12, 9, 15, 11, 13, 10, 16, 12, 9, 14, 11], borderColor: '#ef4444' },
  ]);
  donut('reportTransactionStatusChart', ['Successful', 'Failed', 'Pending'], [4382, 142, 104],
    ['#22c55e', '#ef4444', '#f59e0b'], { value: '4,628', label: 'Transactions' });
};

const initializePlansReport = () => {
  donut('reportPlansDistributionChart', ['Standard', 'Professional', 'Enterprise', 'Basic', 'Other'],
    [812, 548, 412, 256, 158], reportColors, { value: '2,186', label: 'Subscribers' });
  lineChart('reportPlanGrowthChart', [
    { label: 'Standard', data: [28, 32, 38, 34, 42, 48, 44, 53, 58, 62, 68], borderColor: '#2563eb' },
    { label: 'Professional', data: [19, 22, 25, 27, 31, 34, 33, 39, 41, 46, 49], borderColor: '#22c55e' },
    { label: 'Enterprise', data: [12, 14, 16, 15, 19, 21, 20, 24, 26, 29, 31], borderColor: '#8b5cf6' },
  ]);
};

const initializeCouponsReport = () => {
  lineChart('reportCouponRedemptionsChart', [
    { label: 'Redemptions', data: [28, 34, 31, 42, 39, 48, 44, 56, 52, 63, 71], borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.12)', fill: true },
  ]);
  barChart('reportCouponRankingChart', ['WELCOME20', 'ANNUAL15', 'SPRING500', 'START10'], [482, 376, 298, 184], '#8b5cf6');
};

const reportTabInitializers = {
  '#tabSubscriptions': initializeSubscriptionsReport,
  '#tabRevenue': initializeRevenueReport,
  '#tabInvoices': initializeInvoicesReport,
  '#tabAddons': initializeAddonsReport,
  '#tabTransactions': initializeTransactionsReport,
  '#tabPlans': initializePlansReport,
  '#tabCoupons': initializeCouponsReport,
};

Object.entries(reportTabInitializers).forEach(([target, initialize]) => {
  document.querySelector(`[data-bs-target="${target}"]`)?.addEventListener('shown.bs.tab', () => {
    if (initializedReportTabs.has(target)) return;
    initialize();
    initializedReportTabs.add(target);
  });
});

let userReportChartsInitialized = false;

const initializeUserReportCharts = () => {
  if (userReportChartsInitialized) return;

  const usersOverTimeEl = document.getElementById('reportUsersOverTimeChart');
  if (!usersOverTimeEl) return;

  const labels = Array.from({ length: 11 }, (_, i) => `${String(i + 1).padStart(2, '0')} May`);
  new Chart(usersOverTimeEl, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'New Users',
          data: [58, 72, 64, 81, 69, 92, 75, 88, 103, 91, 116],
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37,99,235,.12)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
        {
          label: 'Activated Users',
          data: [44, 60, 53, 68, 61, 78, 70, 76, 91, 82, 102],
          borderColor: '#22c55e',
          backgroundColor: 'rgba(34,197,94,.08)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (context) => `${context.dataset.label}: ${context.parsed.y}` } },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
          ticks: { precision: 0 },
          grid: { color: 'rgba(128,128,128,.12)' },
          border: { display: false },
        },
      },
    },
  });

  donut('reportUsersRoleChart',
    ['Company Admin', 'Manager', 'Accountant', 'Editor', 'Other roles'],
    [412, 830, 645, 510, 448],
    ['#2563eb', '#22c55e', '#8b5cf6', '#f59e0b', '#2dd4bf'],
    { value: '2,845', label: 'Users' });

  donut('reportUsersStatusChart',
    ['Active', 'Inactive', 'Suspended'],
    [2452, 283, 110],
    ['#22c55e', '#f59e0b', '#ef4444'],
    { value: '2,845', label: 'Users' });

  userReportChartsInitialized = true;
};

document.querySelector('[data-bs-target="#tabUsers"]')
  ?.addEventListener('shown.bs.tab', initializeUserReportCharts);

/* ---- Revenue Overview (line) ---- */
const revenueEl = document.getElementById('reportRevenueChart');

if (revenueEl) {
  const labels = Array.from({ length: 11 }, (_, i) => `${String(i + 1).padStart(2, '0')} May`);
  const values = [250, 450, 600, 660, 820, 640, 1100, 900, 760, 700, 750]; // in thousands of PKR

  new Chart(revenueEl, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data: values,
        borderColor: '#2563eb',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#2563eb',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        backgroundColor: ({ chart }) => {
          const { ctx, chartArea } = chart;
          if (!chartArea) return null;
          const g = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          g.addColorStop(0, 'rgba(37,99,235,.25)');
          g.addColorStop(1, 'rgba(37,99,235,0)');
          return g;
        },
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (c) => `PKR ${(c.parsed.y * 1000).toLocaleString('en-US')}`,
          },
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
          max: 1200,
          ticks: {
            stepSize: 200,
            callback: (v) => (v === 0 ? '0' : v >= 1000 ? `${v / 1000}M` : `${v}K`),
          },
          grid: { color: 'rgba(128,128,128,.12)' },
          border: { display: false },
        },
      },
    },
  });
}

/* ---- Donuts ---- */
donut('reportPlanChart',
  ['Standard Plan', 'Professional Plan', 'Enterprise Plan', 'Basic Plan', 'Other Plans'],
  [812, 548, 412, 256, 158],
  ['#2563eb', '#22c55e', '#8b5cf6', '#f59e0b', '#2dd4bf'],
  { value: '2,186', label: 'Total' });

donut('reportMethodChart',
  ['JazzCash', 'Bank Transfer', 'Credit Card', 'EasyPaisa'],
  [45.6, 28.4, 18.7, 7.3],
  ['#2563eb', '#22c55e', '#8b5cf6', '#f59e0b'],
  { value: 'PKR 8.25M', label: 'Total' });

donut('reportStatusChart',
  ['Active', 'Pending', 'Canceled', 'Expired'],
  [1732, 312, 98, 44],
  ['#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'],
  { value: '2,186', label: 'Total' });