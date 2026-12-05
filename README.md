# Best Cars Dealership – Full-Stack Developer Capstone

A full-stack web application for the fictional **Best Cars** dealership network, built for the IBM Full-Stack Developer Capstone (Coursera).

## What it does

- **Dealer list** – browse all dealerships, with a **filter by state**.
- **Dealer reviews** – read customer reviews for each dealer; every review shows a **sentiment** (positive / neutral / negative) from the sentiment-analyzer microservice.
- **Post a review** – logged-in users can add a review for a dealer, choosing a car make/model.
- **User registration & login** – Django authentication, session handled by the React app.
- **Admin site** – staff manage **car makes and car models** through the Django admin.
- **Static pages** – Home, About Us (team) and Contact Us.

## Architecture

| Component | Tech | Port | Location |
|---|---|---|---|
| Frontend | React (built to static files, served by Django) + static HTML pages | – | `server/frontend` |
| Backend / proxy | Django (auth, admin, REST endpoints, proxies to the other services) | 8000 | `server/djangoapp`, `server/djangoproj` |
| Dealer & review API | Node.js / Express + MongoDB (Mongoose) | 3030 | `server/database` |
| Sentiment analyzer | Python Flask microservice (NLTK VADER) | 5050 | `server/djangoapp/microservices` |
| Car data | SQLite (`CarMake`, `CarModel` Django models) | – | `server/db.sqlite3` |

Request flow: Browser → Django (8000) → Express/MongoDB (3030) for dealers and reviews, and → Flask (5050) for review sentiment. Django itself stores car makes/models and users in SQLite.

## Run locally

Prerequisites: Python 3.9+, Node.js 16+, and Docker (or a local MongoDB).

1. **Express + MongoDB** (dealers and reviews)
   ```bash
   cd server/database
   docker-compose up -d      # starts MongoDB and the Express API on :3030
   # or: npm install && node app.js (with MongoDB running)
   ```
2. **Sentiment microservice**
   ```bash
   cd server/djangoapp/microservices
   pip install -r requirements.txt
   python app.py             # Flask on :5050
   ```
3. **Django backend**
   ```bash
   cd server
   python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   python manage.py makemigrations
   python manage.py migrate
   python manage.py createsuperuser
   ```
4. **React frontend** (build once; Django serves the build)
   ```bash
   cd server/frontend
   npm install
   npm run build
   ```
5. **Start Django**
   ```bash
   cd server
   python manage.py runserver   # http://localhost:8000
   ```

Open http://localhost:8000 for the app, http://localhost:8000/admin for the admin site (add car makes/models there).

## Pages / routes

`/` Home · `/about` About Us · `/contact` Contact Us · `/dealers` dealer list · `/dealer/<id>` reviews · `/postreview/<id>` · `/login` · `/register`

## Repository layout

```
server/
  database/     Express + MongoDB API
  djangoapp/    Django app (models, views, proxies, microservices)
  djangoproj/   Django project settings and URLs
  frontend/     React app and static HTML pages
```
