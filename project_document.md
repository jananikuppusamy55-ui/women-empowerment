# TN-Magalir: Smart Welfare Delivery Platform

## Executive Summary
TN-Magalir is a modern, AI-powered platform designed to streamline the delivery of government welfare schemes to women in Tamil Nadu. By leveraging a custom recommendation engine, the platform ensures that users are matched with schemes that best fit their socio-economic profile.

## Technical Architecture
- **Frontend**: Next.js 15 (App Router), React 19
- **Styling**: Vanilla CSS with CSS Modules, Glassmorphism design system
- **State Management**: React Context API (Auth, App, Language, Theme)
- **Database**: Mongoose (MongoDB) for persistent data
- **Security**: JWT-based authentication, Bcrypt for password hashing

## Core Features
1. **AI Recommendation Engine**: Automatically filters and ranks schemes based on age, income, education, community, and marital status.
2. **Unified Dashboard**: A single view for applications, saved schemes, and notifications.
3. **Multilingual Support**: Fully functional in both Tamil and English.
4. **Admin Panel**: Comprehensive management of schemes, applications, and user data.
5. **Secure Document Vault**: Digital storage for required application documents.

## AI Recommendation Algorithm (SCORING_V1)
The algorithm uses a weighted scoring mechanism:
- **Age Match**: 25% (Critical eligibility barrier)
- **Income Level**: 20% (Financial qualification)
- **Education Level**: 20% (Targeted benefit alignment)
- **Community**: 15% (Social inclusion)
- **Marital Status**: 10% (Specific life-event targeting)
- **Disability Status**: 10% (Inclusion for differently-abled users)

### Calculation Logic
1. Each scheme defines criteria ranges (e.g., `age: 18-35`).
2. User profile is compared against each criteria.
3. If a mandatory criteria (like age) fails, the scheme is marked as "Not Eligible" but still shown with a match percentage for transparency.
4. Total score is normalized to 100.

## Implementation Details
The project is optimized for Vercel with a `vercel.json` configuration ensuring clean URLs and SSR/ISR capabilities where appropriate.
