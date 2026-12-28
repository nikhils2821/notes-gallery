NIKHIL PORTFOLIO + ₹29 UPI CHECKOUT STARTER

FILES
- index.html: one-page portfolio and checkout modal
- server.js: Cashfree order creation and server-side order verification
- .env.example: environment variable template
- package.json: Node dependencies

LOCAL SETUP
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Copy .env.example to .env.
4. Add your Cashfree sandbox Client ID and Client Secret to .env.
5. In terminal run: npm install
6. Run: npm start
7. Open: http://localhost:5000

IMPORTANT
- Do not upload .env or secret keys to GitHub.
- This backend must be deployed on a server that supports Node.js. GitHub Pages is static hosting and cannot run server.js.
- For production, complete Cashfree merchant onboarding/KYC, switch CASHFREE_MODE=production, set PUBLIC_BASE_URL to your HTTPS backend domain, and test the complete payment flow before accepting money.
- Add a real customer phone collection/validation flow before production. The example phone is only a placeholder.
- The browser redirects to the notes gallery only after the server fetches the order from Cashfree and sees order_status=PAID. The return URL itself is not treated as proof of payment.
- Consider adding signed webhook handling and persistent order records before production. Do not rely on client-side status alone for accounting/reconciliation.
- Add your photo as profile.jpg in this folder. Keep the filename exactly profile.jpg.
- The LinkedIn button currently opens LinkedIn home; replace its href with your profile URL when ready.
