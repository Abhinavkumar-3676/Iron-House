# IRON HOUSE — Animated Gym Website

A responsive, animated front-end starter for IRON HOUSE with:
- Premium black/red fitness landing page
- Scroll reveal and counter animations, hero image zoom, responsive navigation
- Membership packages and weekly workout schedule
- Trainer profiles and enquiry form
- Demo member login/dashboard
- Demo admin dashboard with enquiry management, CSV export, editable package prices, attendance check-in
- WhatsApp enquiry link

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Start a local server (recommended): `python3 -m http.server 8000`
4. Visit `http://localhost:8000`.

You can also open `index.html` directly, but a local server is recommended.

## Admin and member demo
- Admin: open `admin.html`.
- Member: use the Member Login button on the website. Enter any valid email and a password of at least 4 characters.

## Important demo limitations — do not use as-is for real customer data
This deliverable is a front-end demo. Data is stored in browser `localStorage` and is not shared across devices or users. The demo login is not secure authentication. The admin page is not protected. The sample phone/address, coach names, images, pricing and schedule need replacing/verification.

Before production launch:
1. Connect Supabase/PostgreSQL and implement server-side role-based access control.
2. Add real member authentication and secure admin/staff accounts.
3. Store enquiries, members, subscriptions, attendance and payments in the database.
4. Integrate Razorpay using server-created orders, signature verification, webhook verification and secret keys stored only server-side.
5. Configure the real WhatsApp number, gym address, hours, trainer profiles, images and pricing.
6. Add privacy policy, terms, refund/cancellation policy, consent and data-retention practices.
7. Test accessibility, mobile layout, security, backups and payment flows.

External image assets and Google Fonts require an internet connection.
