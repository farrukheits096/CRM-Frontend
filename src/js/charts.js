import Chart from 'chart.js/auto';

const css = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
Chart.defaults.color = css('--bs-secondary-color') || '#6c757d';

/* ---- Revenue Overview (line) ---- */

const days = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

const labels = days.flatMap(day => [day, day, day, ""]);

const chartData = {
    thisMonth: {
        lower: [
            40, 53, 18, null,
            28, 12, 32, null,
            66, 18, 46, null,
            25, 66, 38, null,
            13, 25, 17, null,
            38, 58, 40, null,
            14, 47, 37, null
        ],
        upper: [
            13, 15, 9, null,
            8, 8, 8, null,
            21, 11, 12, null,
            10, 21, 19, null,
            19, 7, 8, null,
            22, 24, 18, null,
            5, 23, 18, null
        ]
    },

    lastMonth: {
        lower: [
            30, 45, 20, null,
            35, 18, 28, null,
            55, 25, 40, null,
            35, 55, 30, null,
            20, 30, 15, null,
            45, 65, 35, null,
            25, 50, 40, null
        ],
        upper: [
            15, 20, 10, null,
            10, 12, 15, null,
            25, 12, 18, null,
            15, 25, 20, null,
            12, 10, 15, null,
            20, 15, 18, null,
            10, 20, 15, null
        ]
    },

    last7Days: {
        lower: [
            45, 55, 25, null,
            30, 15, 35, null,
            60, 20, 50, null,
            30, 65, 40, null,
            15, 28, 20, null,
            40, 60, 45, null,
            20, 50, 40, null
        ],
        upper: [
            10, 15, 8, null,
            12, 8, 10, null,
            20, 10, 15, null,
            12, 20, 15, null,
            15, 8, 10, null,
            20, 22, 15, null,
            8, 18, 15, null
        ]
    }
};


// ======================================
// Revenue Chart Initialization
// ======================================

const revenueCanvas = document.getElementById("revenueChart");

let revenueChart = null;

if (revenueCanvas) {
    revenueChart = new Chart(revenueCanvas, {
        type: "bar",

        data: {
            labels,

            datasets: [
                {
                    label: "Revenue",
                    data: chartData.thisMonth.lower,
                    backgroundColor: "#19A9E8",
                    borderWidth: 0,
                    stack: "total",
                    barThickness: 23
                },
                {
                    label: "Previous",
                    data: chartData.thisMonth.upper,
                    backgroundColor: "#86B9F5",
                    borderWidth: 0,
                    stack: "total",
                    barThickness: 23
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                x: {
                    stacked: true,

                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        color: "#64748B",
                        padding: 15,

                        callback: function (value, index) {
                            return index % 4 === 1
                                ? days[Math.floor(index / 4)]
                                : "";
                        }
                    }
                },

                y: {
                    stacked: true,
                    min: 0,
                    max: 100,

                    ticks: {
                        stepSize: 20,
                        color: "#64748B",
                        callback: value => value + "%"
                    },

                    grid: {
                        color: "#E2E8F0",
                        drawTicks: false
                    },

                    border: {
                        display: false
                    }
                }
            }
        }
    });
}


// ======================================
// Revenue Period Filter
// ======================================

const revenuePeriod = document.getElementById("revenuePeriod");

if (revenuePeriod && revenueChart) {

    revenuePeriod.addEventListener("change", function () {

        const selectedPeriod = this.value;
        const selectedData = chartData[selectedPeriod];

        if (!selectedData) {
            console.warn("Invalid revenue period:", selectedPeriod);
            return;
        }

        revenueChart.data.datasets[0].data = [...selectedData.lower];
        revenueChart.data.datasets[1].data = [...selectedData.upper];

        revenueChart.update();
    });
}


// ======================================
// Download Revenue Chart
// ======================================

const downloadButton = document.getElementById("downloadRevenueChart");

if (downloadButton && revenueChart) {

    downloadButton.addEventListener("click", function () {

        const image = revenueChart.toBase64Image("image/png", 1);

        const link = document.createElement("a");

        link.href = image;
        link.download = "revenue-analytics.png";

        link.click();
    });
}


/* ---- Donut charts with "256 Total" in the middle ---- */
const centerText = {
  id: 'centerText',
  afterDraw(chart, _args, opts) {
    const { ctx, chartArea: { left, right, top, bottom } } = chart;
    const x = (left + right) / 2;
    const y = (top + bottom) / 2;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = css('--bs-emphasis-color') || '#000';
    ctx.font = "700 22px 'Inter', sans-serif";
    ctx.fillText(opts.value, x, y - 8);
    ctx.fillStyle = css('--bs-secondary-color') || '#6c757d';
    ctx.font = "400 12px 'Inter', sans-serif";
    ctx.fillText(opts.label, x, y + 14);
    ctx.restore();
  },
};

export const donut = (id, labels, data, colors) => {
    const el = document.getElementById(id);
    if (!el) return;
    new Chart(el, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{
                data,
                backgroundColor: colors,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '55%',

            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
};

donut('planChart',
  ['In Progress', 'Pending', 'Completed'],
  [34, 78, 34],
  ['#A5F3FC', '#D8B4FE', '#2563EB']);

donut('statusChart',
  ['Active', 'Trial', 'Expired', 'Cancelled'],
  [220, 18, 10, 8],
  ['#4cc97f', '#0d6efd', '#ffa500', '#ef4444']);

  
  
/* ---- followupCharts ---- */
const followupCharts = [
    {
        id: "totalFollowupChart",
        color: "#1557E8",
        data: [10, 8, 16, 14, 30, 21, 25, 32, 36, 31, 35, 38, 34, 40]
    },
    {
        id: "completeChart",
        color: "#00BD45",
        data: [5, 10, 8, 20, 13, 18, 25, 29, 25, 31, 30, 35, 33, 38]
    },
    {
        id: "upcomingChart",
        color: "#E98248",
        data: [8, 12, 10, 23, 15, 19, 26, 30, 26, 31, 28, 34, 32, 38]
    },
    {
        id: "overdueChart",
        color: "#F02E1D",
        data: [7, 12, 9, 24, 16, 21, 28, 32, 28, 33, 29, 35, 33, 38]
    },
    {
        id: "cancelledChart",
        color: "#6855FF",
        data: [8, 12, 10, 23, 15, 19, 25, 29, 25, 30, 27, 33, 31, 37]
    }
];

followupCharts.forEach(({ id, color, data }) => {
    const canvas = document.getElementById(id);

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: data.map((_, index) => `Day ${index + 1}`),

            datasets: [{
                data: data,
                borderColor: color,
                borderWidth: 1.5,
                fill: true,
                tension: 0.15,

                pointRadius: 0,
                pointHoverRadius: 4,
                pointHitRadius: 10,

                pointHoverBackgroundColor: color,
                pointHoverBorderColor: "#FFFFFF",
                pointHoverBorderWidth: 2,

                backgroundColor: (context) => {
                    const chart = context.chart;
                    const { chartArea } = chart;

                    if (!chartArea) return;

                    const gradient = ctx.createLinearGradient(
                        0,
                        chartArea.top,
                        0,
                        chartArea.bottom
                    );

                    gradient.addColorStop(0, `${color}40`);
                    gradient.addColorStop(1, `${color}00`);

                    return gradient;
                }
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                mode: "nearest",
                intersect: false
            },

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    enabled: true,
                    displayColors: false,
                    backgroundColor: "#172238",
                    titleColor: "#FFFFFF",
                    bodyColor: "#FFFFFF",
                    padding: 10,
                    cornerRadius: 6,

                    callbacks: {
                        title: (items) => items[0].label,
                        label: (context) => `Follow-ups: ${context.parsed.y}`
                    }
                }
            },

            scales: {
                x: {
                    display: false
                },

                y: {
                    display: false,
                    beginAtZero: true
                }
            },

            layout: {
                padding: {
                    top: 5,
                    bottom: 0,
                    left: 0,
                    right: 0
                }
            }
        }
    });
});