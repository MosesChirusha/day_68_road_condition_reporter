 (function() {
            // ---------- localStorage key ----------
            const STORAGE_KEY = 'roadReports';

            // ---------- sample reports ----------
            const SAMPLE_REPORTS = [
                {
                    id: 's1',
                    type: 'Pothole',
                    location: 'Main St & 5th Ave',
                    description: 'Large pothole near crosswalk, about 2 feet wide',
                    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 's2',
                    type: 'Flooding',
                    location: 'River Rd underpass',
                    description: 'Water covers the entire road after rain',
                    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 's3',
                    type: 'Crack',
                    location: 'Highway 101, mile 23',
                    description: 'Long crack across both lanes',
                    timestamp: new Date().toISOString()
                }
            ];

            // ---------- state ----------
            let reports = [];

            // ---------- DOM elements ----------
            const container = document.getElementById('reportsContainer');
            const reportCountSpan = document.getElementById('reportCount');
            const issueTypeSelect = document.getElementById('issueType');
            const locationInput = document.getElementById('location');
            const descriptionInput = document.getElementById('description');
            const addBtn = document.getElementById('addBtn');
            const clearAllBtn = document.getElementById('clearAllBtn');

            // ---------- load from localStorage ----------
            function loadReports() {
                const stored = localStorage.getItem(STORAGE_KEY);
                if (stored) {
                    try {
                        reports = JSON.parse(stored);
                        // ensure each has all fields (for old data)
                        reports = reports.map(r => ({
                            ...r,
                            type: r.type || 'Other',
                            location: r.location || 'Unknown',
                            description: r.description || '',
                            timestamp: r.timestamp || new Date().toISOString()
                        }));
                    } catch (e) {
                        reports = [...SAMPLE_REPORTS];
                    }
                } else {
                    reports = [...SAMPLE_REPORTS];
                }
            }

            function saveReports() {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
            }

            // ---------- format date ----------
            function formatDate(isoString) {
                const date = new Date(isoString);
                return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            }

            // ---------- render list ----------
            function render() {
                // update count
                reportCountSpan.textContent = reports.length;

                if (reports.length === 0) {
                    container.innerHTML = `<div class="empty-message">🛣️ No reports yet. Add one above.</div>`;
                    return;
                }

                // sort by newest first
                const sorted = [...reports].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

                let html = '';
                sorted.forEach(rep => {
                    const emoji = rep.type === 'Pothole' ? '🕳️' : rep.type === 'Flooding' ? '💧' : rep.type === 'Crack' ? '〰️' : '❓';
                    html += `
                        <div class="report-card" data-id="${escapeHtml(rep.id)}">
                            <div class="report-header">
                                <span class="report-type">${emoji} ${escapeHtml(rep.type)}</span>
                                <span class="report-location">📍 ${escapeHtml(rep.location)}</span>
                                <span class="report-date">${escapeHtml(formatDate(rep.timestamp))}</span>
                            </div>
                            ${rep.description ? `<div class="report-description">${escapeHtml(rep.description)}</div>` : ''}
                            <div class="report-footer">
                                <button class="delete-btn" data-id="${escapeHtml(rep.id)}">✕ remove</button>
                            </div>
                        </div>
                    `;
                });

                container.innerHTML = html;

                // attach delete events
                document.querySelectorAll('.delete-btn').forEach(btn => {
                    btn.addEventListener('click', handleDelete);
                });
            }

            function escapeHtml(unsafe) {
                if (!unsafe) return '';
                return unsafe
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#039;');
            }

            // ---------- add report ----------
            function addReport() {
                const type = issueTypeSelect.value;
                const location = locationInput.value.trim();
                const description = descriptionInput.value.trim();

                if (!location) {
                    alert('Please enter a location.');
                    return;
                }

                const newReport = {
                    id: 'rep_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8),
                    type: type,
                    location: location,
                    description: description,
                    timestamp: new Date().toISOString()
                };

                reports.push(newReport);
                saveReports();
                render();

                // clear inputs (keep type default)
                locationInput.value = '';
                descriptionInput.value = '';
            }

            // ---------- delete report ----------
            function handleDelete(e) {
                const id = e.target.dataset.id;
                reports = reports.filter(r => r.id !== id);
                saveReports();
                render();
            }

            // ---------- clear all ----------
            function clearAll() {
                if (reports.length === 0) return;
                if (confirm('Delete all reports?')) {
                    reports = [];
                    saveReports();
                    render();
                }
            }

            // ---------- event listeners ----------
            addBtn.addEventListener('click', addReport);
            clearAllBtn.addEventListener('click', clearAll);

            // allow enter in inputs (except textarea)
            [locationInput].forEach(input => {
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        addReport();
                    }
                });
            });

            // initial load
            loadReports();
            render();
        })();