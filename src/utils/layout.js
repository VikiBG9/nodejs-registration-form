function renderPage(title, content) {
    return `
    <!DOCTYPE html>
    <html>
        <head>
            <meta charset="UTF-8">
            <title>${title}</title>
            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    font-family: Arial, sans-serif;
                    background: #fff8dc;
                    color: #2f2f2f;
                }

                .page {
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                    padding: 40px 20px;
                }

                .card {
                    width: 100%;
                    max-width: 520px;
                    background: #ffffff;
                    border-radius: 14px;
                    padding: 32px;
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
                    border: 1px solid #f0dc8a;
                }

                h1 {
                    margin-top: 0;
                    color: #3d3520;
                }

                h2 {
                    margin-top: 28px;
                    color: #4a3f25;
                    font-size: 20px;
                }

                p {
                    line-height: 1.5;
                }

                nav {
                    margin-top: 24px;
                }

                a {
                    color: #8a6d00;
                    text-decoration: none;
                    font-weight: bold;
                }

                a:hover {
                    text-decoration: underline;
                }

                label {
                    font-weight: bold;
                    display: inline-block;
                    margin-bottom: 6px;
                }

                input {
                    width: 100%;
                    padding: 10px 12px;
                    border: 1px solid #d8c16a;
                    border-radius: 8px;
                    font-size: 15px;
                    margin-bottom: 16px;
                }

                input:focus {
                    outline: none;
                    border-color: #c9a800;
                    box-shadow: 0 0 0 3px rgba(255, 221, 87, 0.35);
                }

                button,
                .button-link {
                    display: inline-block;
                    background: #f4c430;
                    color: #2f2f2f;
                    border: none;
                    border-radius: 8px;
                    padding: 10px 16px;
                    font-size: 15px;
                    font-weight: bold;
                    cursor: pointer;
                    text-decoration: none;
                }

                button:hover,
                .button-link:hover {
                    background: #e6b800;
                    text-decoration: none;
                }

                .nav-links {
                    display: flex;
                    gap: 12px;
                    flex-wrap: wrap;
                    margin-top: 20px;
                }

                .error-box {
                    background: #fff0f0;
                    border: 1px solid #e08a8a;
                    color: #9b1c1c;
                    padding: 14px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                }

                .success-box {
                    background: #f0fff4;
                    border: 1px solid #8fd19e;
                    color: #1f7a3a;
                    padding: 14px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                }

                .form-actions {
                    margin-top: 8px;
                }

                .logout-form {
                    margin-top: 24px;
                }

                .small-link {
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <main class="page">
                <section class="card">
                    ${content}
                </section>
            </main>
        </body>
    </html>
    `;
}

module.exports = {
    renderPage,
};