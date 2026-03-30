# DigiDaksha Website - Product Requirements Document

## Original Problem Statement
User requested help with:
1. Form submissions showing errors, not receiving emails to info@digidaksha.com
2. Blogs showing 404 not found (content was in PDF format)
3. "Future of Branding" page needed as separate navigation item

Additionally, user provided comprehensive content rewrite based on new positioning: "AI makes brands generic. We make yours distinctive."

## Architecture
- **Frontend**: Vite + React + TypeScript + Tailwind CSS + ShadCN UI
- **Backend**: FastAPI (Python) with MongoDB
- **Email**: Resend integration (requires API key for emails)
- **Hosting**: Emergent Platform

## What's Been Implemented

### March 2026
- [x] Backend API for form submissions (`/api/form-submission`)
- [x] Backend API for newsletter subscriptions (`/api/newsletter-subscribe`)
- [x] Form data stored in MongoDB
- [x] Resend email integration (ready - needs API key)
- [x] Converted blog PDFs to actual blog article pages with:
  - Individual blog routes (`/blog/:slug`)
  - SEO meta tags (Open Graph, Twitter Cards)
  - Structured data (JSON-LD)
  - Related posts section
  - Social sharing buttons
- [x] "Future of Branding" page added to navigation
- [x] Complete website copy rewrite:
  - New hero: "AI gave every founder the same brand strategy. We give you a point of view."
  - New tagline: "Strategy is still human."
  - Updated About, Why Different, Services, Brand OS sections
  - New Manifesto block added
  - Updated Future of Branding page with tool waitlist

## User Personas
- **Primary**: Founder-led startups seeking brand strategy
- **Secondary**: Early-stage companies needing brand differentiation

## Core Requirements (Static)
- Brand audit booking system
- Contact forms with email notification
- Blog with SEO optimization
- Service showcase
- Scholarship program page

## Prioritized Backlog

### P0 - Critical
- [x] Form submission system - DONE
- [x] Blog pages working - DONE
- [x] Navigation updates - DONE

### P1 - High Priority
- [ ] Add Resend API key for email delivery
- [ ] Newsletter signup section on homepage

### P2 - Medium Priority
- [ ] Contact form on Contact page (currently has Calendly embed)
- [ ] Analytics integration

## Next Tasks
1. User to provide Resend API key for email delivery
2. Consider adding newsletter signup to homepage footer
3. Optional: Add contact form to contact page
