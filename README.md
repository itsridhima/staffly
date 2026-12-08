# Staffly

Customer web app for Staffly: book verified, trained frontline staff for stores, cafes and restaurants in Bengaluru.

Plain HTML, CSS and JavaScript. No build step. Backend is Supabase (email login and bookings).

## Run locally

    npx serve .

## Flow

Sign up or log in (email and password) > Staffly ID > Home (Instant: coming soon / Scheduled) > Role selection (Counter Manager live, others coming soon) > Counter Manager details > Requirements (5 questions) > Skills and specs > Booking summary (missing-details check) > Payment > Bookings > Booking details.

## Backend

Supabase project `staffly-app`. Schema is in `supabase/schema.sql`. Every table has Row Level Security, so a user can only read their own profile and bookings. The public URL and publishable key in `config.js` are safe to commit. Never commit a service_role key.

## Status

Idea stage. Nothing here is live.
- Payment is a demo. No payment provider is connected and no money moves.
- Salary, booking charges and the STAFFLY coupon are sample numbers. The fee structure is under review.
