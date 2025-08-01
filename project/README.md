# Promptly - Learn Prompt Engineering

A gamified learning platform for mastering AI prompt engineering, built with React and Supabase.

## 🚀 Quick Setup

### 1. Supabase Setup

1. **Create a Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Click "Start your project" and sign up with GitHub or email

2. **Create a New Project**
   - Click "New Project"
   - Choose your organization
   - Enter project name: `promptly-learning`
   - Enter a strong database password
   - Choose a region close to your users
   - Click "Create new project"

3. **Get Your Project Credentials**
   - Once your project is ready, go to Settings → API
   - Copy your `Project URL` and `anon public` key
   - Update your `.env` file with these values:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

4. **Set Up Authentication**
   - Go to Authentication → Settings
   - Under "Site URL", add: `http://localhost:5173`
   - Under "Redirect URLs", add: `http://localhost:5173/**`
   - Enable Google OAuth (optional):
     - Go to Authentication → Providers
     - Enable Google provider
     - Add your Google OAuth credentials

5. **Run Database Migrations**
   - Go to SQL Editor in your Supabase dashboard
   - Copy the contents of `supabase/migrations/create_user_progress_table.sql`
   - Paste and run the SQL to create the necessary tables

### 2. Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎯 Features

- **User Authentication**: Email/password and Google OAuth
- **Progress Tracking**: XP, streaks, hearts, and badges
- **Gamified Learning**: Heart-based mistake system
- **Structured Courses**: Tiered learning paths with sequential unlocking
- **Interactive Lessons**: Quiz-style learning with immediate feedback
- **Project-Based Learning**: Hands-on projects at the end of each section

## 🏗️ Architecture

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **State Management**: React Context API
- **Routing**: React Router
- **UI Components**: Custom components with Lucide icons

## 📚 Course Structure

### Beginner Tier
- **Prompt Basics**: Understanding prompts and their anatomy
- **Prompt Types**: Zero-shot, few-shot, and advanced techniques
- **Best Practices**: Common mistakes and optimization strategies

### Intermediate & Advanced Tiers
- Coming soon with advanced techniques and real-world applications

## 🎮 Gamification

- **Hearts**: Start with 5 hearts, lose 1 for wrong answers
- **XP System**: Earn experience points for completing lessons
- **Badges**: Unlock achievements for milestones
- **Streaks**: Track consecutive days of learning

## 🔒 Security

- Row Level Security (RLS) enabled on all tables
- User data isolation through Supabase Auth
- Secure API key management through environment variables

## 📱 Responsive Design

Optimized for desktop, tablet, and mobile devices with a clean, modern interface inspired by Duolingo and Mimo.