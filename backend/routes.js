const routeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>API Routes Documentation</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 40px 20px;
            color: #2d3748;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            overflow: hidden;
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 50px 40px;
            text-align: center;
        }

        .header h1 {
            font-size: 2.5em;
            font-weight: 700;
            margin-bottom: 10px;
        }

        .header p {
            font-size: 1.1em;
            opacity: 0.95;
        }

        .content {
            padding: 40px;
        }

        .base-endpoints {
            background: #f7fafc;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            padding: 30px;
            margin-bottom: 40px;
        }

        .base-endpoints h2 {
            color: #2d3748;
            font-size: 1.5em;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .base-endpoints h2::before {
            content: "🔗";
            font-size: 1.2em;
        }
        .base-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 20px;
        }

        .base-card {
            background: white;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            padding: 20px;
            transition: all 0.3s ease;
            position: relative;
        }

        .base-card:hover {
            border-color: #667eea;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
        }

        .base-card h3 {
            color: #4a5568;
            font-size: 0.9em;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 10px;
            font-weight: 600;
        }

        .base-card p {
            font-size: 1.2em;
            color: #667eea;
            font-weight: 600;
            font-family: 'Courier New', monospace;
        }

        .section {
            margin-bottom: 50px;
        }

        .section-header {
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            border-left: 4px solid #667eea;
            padding: 20px 25px;
            margin-bottom: 20px;
            border-radius: 8px;
        }

        .section-header h2 {
            font-size: 1.8em;
            color: #2d3748;
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .table-container {
            overflow-x: auto;
            border-radius: 8px;
            border: 1px solid #e2e8f0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            background: white;
        }

        thead {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        th {
            padding: 16px 20px;
            text-align: left;
            font-weight: 600;
            text-transform: uppercase;
            font-size: 0.85em;
            letter-spacing: 0.5px;
        }

        td {
            padding: 16px 20px;
            border-bottom: 1px solid #e2e8f0;
            font-size: 0.95em;
        }

        tr:last-child td {
            border-bottom: none;
        }

        tbody tr:hover {
            background: #f7fafc;
        }

        .method {
            display: inline-block;
            padding: 6px 14px;
            border-radius: 6px;
            font-weight: 700;
            font-size: 0.85em;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            min-width: 70px;
            text-align: center;
        }

        .method-get {
            background: #c6f6d5;
            color: #22543d;
            border: 1px solid #9ae6b4;
        }

        .method-post {
            background: #fed7d7;
            color: #742a2a;
            border: 1px solid #fc8181;
        }

        .endpoint-cell {
            position: relative;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .endpoint {
            font-family: 'Courier New', monospace;
            color: #2d3748;
            font-weight: 600;
            font-size: 0.95em;
            flex: 1;
        }

        .copy-btn {
            background: #667eea;
            color: white;
            border: none;
            padding: 6px 12px;
            border-radius: 6px;
            font-size: 0.8em;
            cursor: pointer;
            transition: all 0.2s ease;
            font-weight: 600;
            white-space: nowrap;
        }

        .copy-btn:hover {
            background: #5a67d8;
            transform: scale(1.05);
        }

        .copy-btn:active {
            transform: scale(0.95);
        }

        .copy-btn.copied {
            background: #48bb78;
        }

        .badge {
            display: inline-block;
            padding: 5px 12px;
            border-radius: 6px;
            font-size: 0.8em;
            font-weight: 600;
            margin-right: 6px;
            margin-bottom: 4px;
        }

        .badge-auth {
            background: #fef5e7;
            color: #d97706;
            border: 1px solid #fbbf24;
        }

        .badge-upload {
            background: #dbeafe;
            color: #1e40af;
            border: 1px solid #60a5fa;
        }

        .badge-public {
            background: #d1fae5;
            color: #065f46;
            border: 1px solid #34d399;
        }

        .footer {
            background: #2d3748;
            color: white;
            text-align: center;
            padding: 25px;
            font-size: 0.9em;
        }

        .toast {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #48bb78;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            font-weight: 600;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
            pointer-events: none;
            z-index: 1000;
        }

        .toast.show {
            opacity: 1;
            transform: translateY(0);
        }

        @media (max-width: 768px) {
            .content {
                padding: 20px;
            }

            .header {
                padding: 30px 20px;
            }

            .header h1 {
                font-size: 1.8em;
            }

            th, td {
                padding: 12px 15px;
                font-size: 0.85em;
            }

            .base-grid {
                grid-template-columns: 1fr;
            }

            .endpoint-cell {
                flex-direction: column;
                align-items: flex-start;
            }

            .copy-btn {
                width: 100%;
                margin-top: 8px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>API Routes Documentation</h1>
            <p>Complete reference for all API endpoints</p>
        </div>

        <div class="content">
            <div class="base-endpoints">
                <h2>Base API Endpoints</h2>
                <div class="base-grid">
                    <div class="base-card">
                        <h3>Admin</h3>
                        <p>/api/admin</p>
                    </div>
                    <div class="base-card">
                        <h3>Doctor</h3>
                        <p>/api/doctor</p>
                    </div>
                    <div class="base-card">
                        <h3>User</h3>
                        <p>/api/user</p>
                    </div>
                </div>
            </div>

            <div class="section">
                <div class="section-header">
                    <h2>🛠 Admin Routes</h2>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Method</th>
                                <th>Endpoint</th>
                                <th>Middleware / Protection</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/admin/add-doctor</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/admin/add-doctor', this)">Copy</button>
                                    </div>
                                </td>
                                <td>
                                    <span class="badge badge-auth">authAdmin</span>
                                    <span class="badge badge-upload">upload.single("image")</span>
                                </td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/admin/login</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/admin/login', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-public">Public</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/admin/all-doctors</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/admin/all-doctors', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authAdmin</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/admin/change-availability</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/admin/change-availability', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authAdmin</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/admin/appointments</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/admin/appointments', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authAdmin</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/admin/cancel-appointment</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/admin/cancel-appointment', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authAdmin</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/admin/dashboard</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/admin/dashboard', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authAdmin</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="section">
                <div class="section-header">
                    <h2>👨‍⚕️ Doctor Routes</h2>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Method</th>
                                <th>Endpoint</th>
                                <th>Middleware / Protection</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/doctor/list</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/doctor/list', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-public">Public</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/doctor/login</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/doctor/login', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-public">Public</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/doctor/appointments</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/doctor/appointments', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authDoctor</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/doctor/complete-appointment</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/doctor/complete-appointment', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authDoctor</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/doctor/cancel-appointment</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/doctor/cancel-appointment', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authDoctor</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/doctor/dashboard</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/doctor/dashboard', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authDoctor</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/doctor/profile</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/doctor/profile', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authDoctor</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/doctor/update-profile</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/doctor/update-profile', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authDoctor</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="section">
                <div class="section-header">
                    <h2>👤 User Routes</h2>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Method</th>
                                <th>Endpoint</th>
                                <th>Middleware / Protection</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/register</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/register', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-public">Public</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/login</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/login', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-public">Public</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/get-profile</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/get-profile', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authUser</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/update-profile</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/update-profile', this)">Copy</button>
                                    </div>
                                </td>
                                <td>
                                    <span class="badge badge-auth">authUser</span>
                                    <span class="badge badge-upload">upload.single("image")</span>
                                </td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/book-appointment</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/book-appointment', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authUser</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-get">GET</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/appointments</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/appointments', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authUser</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/cancel-appointment</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/cancel-appointment', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authUser</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/payment-razorpay</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/payment-razorpay', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authUser</span></td>
                            </tr>
                            <tr>
                                <td><span class="method method-post">POST</span></td>
                                <td>
                                    <div class="endpoint-cell">
                                        <span class="endpoint">/api/user/verifyRazorpay</span>
                                        <button class="copy-btn" onclick="copyToClipboard('/api/user/verifyRazorpay', this)">Copy</button>
                                    </div>
                                </td>
                                <td><span class="badge badge-auth">authUser</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="footer">
            <p>&copy; 2025 API Documentation | Express.js Backend</p>
        </div>
    </div>

    <div class="toast" id="toast">Copied to clipboard!</div>

    <script>
        function copyToClipboard(text, button) {
            navigator.clipboard.writeText(text).then(function() {
                button.textContent = 'Copied!';
                button.classList.add('copied');
                
                const toast = document.getElementById('toast');
                toast.classList.add('show');
                
                setTimeout(function() {
                    button.textContent = 'Copy';
                    button.classList.remove('copied');
                    toast.classList.remove('show');
                }, 2000);
            }).catch(function(err) {
                console.error('Failed to copy:', err);
            });
        }
    </script>
</body>
</html>`
export default routeHtml