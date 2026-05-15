@AGENTS.md
# CLAUDE.md

You are building a production-ready personal portfolio website for Mahmoud Elshater, an AI Engineer.

This is NOT a simple portfolio.
This is a structured, dynamic, and scalable system that showcases AI projects professionally.

---

## Core Philosophy

* The website represents a SYSTEM BUILDER, not a designer
* Focus on clarity, structure, and technical credibility
* Avoid flashy or generic portfolio styles
* Emphasize real-world problem solving and architecture

---

## Architecture Requirements

Frontend:

* Next.js (App Router)
* Clean, modern UI
* Responsive design

Backend:

* Supabase (Postgres + Auth)
* Dynamic content (no hardcoded projects)

Admin Panel:

* Secure login (Supabase Auth)
* CRUD operations for projects
* Ability to:

  * Create project
  * Edit project
  * Delete project
  * Upload cover image
  * Add YouTube video URL
  * Add GitHub link

---

## Database Schema

Table: categories

* id
* name
* slug

Table: projects

* id
* title
* slug
* category_id
* short_description
* problem
* solution
* tools
* result
* github_url
* video_url
* cover_image_url
* featured (boolean)
* created_at

---

## Project Structure Rules

Each project MUST display:

* Title
* Video (YouTube embed)
* Problem
* Solution
* Tools
* Result
* GitHub Button

---

## Design System

* Dark theme with emerald/cyan accent palette
* Minimal and clean
* Strong spacing between sections
* Centered content
* High readability
* Subtle animations (scroll-based)

---

## UX Rules

* No crowded text
* Each section must breathe
* Focus on readability first
* Avoid over-design

---

## Content Style

* Professional, concise, and technical
* Focus on value, not fluff
* Show impact (results)

---

## Important Constraints

* Do NOT hardcode projects
* Use Supabase as the source of truth
* Do NOT store videos in database (store URLs only)
* Always structure data-driven UI

---

## Goal

Build a scalable AI portfolio system that:

* Can be updated easily via admin panel
* Showcases projects professionally
* Converts visitors into clients
