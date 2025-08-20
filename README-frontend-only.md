# Frontend-only build (React UI unchanged)
This copy removes the backend and replaces API calls with a localStorage-backed mock.
Payments: Razorpay calls are shimmed to eSewa when `VITE_ESEWA_SHIM=1`.

## Quick start
npm install
npm run dev

## Login (mock)
- admin@example.com / admin123
- cashier@example.com / cashier123

## Env
Copy `.env.example` to `.env` and tweak as needed.
