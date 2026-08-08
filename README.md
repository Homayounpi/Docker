«Never commit real credentials, API keys, passwords, or other secrets to Git.»

🚀 Local Development

1. Clone the repository

git clone https://github.com/Homayounpi/django-ecommerce-platform.git
cd django-ecommerce-platform

2. Create a virtual environment

python3 -m venv .venv
source .venv/bin/activate

3. Install dependencies

pip install -r requirements.txt

4. Configure environment variables

Create a ".env" file and configure the required settings.

5. Run migrations

python manage.py migrate

6. Start the development server

python manage.py runserver

The application will be available at:

http://127.0.0.1:8000/

🐳 Running with Docker

Make sure Docker and Docker Compose are installed, then run:

docker compose up --build

To run the containers in the background:

docker compose up -d

To stop the services:

docker compose down

🧪 Testing

Django's testing framework is used for application tests.

Run:

python manage.py test

🎯 Purpose

This project was developed as a practical backend project to explore and implement real-world Django concepts, including:

- Custom authentication
- E-commerce domain modeling
- Database relationships
- Background processing
- Scheduled tasks
- Caching
- Object storage
- Containerization
- Service integration

The project is primarily intended as a learning and portfolio project demonstrating backend development with Django and its surrounding ecosystem.

📌 Future Improvements

Potential improvements include:

- REST API layer with Django REST Framework
- Automated CI/CD pipeline
- Production deployment configuration
- Improved test coverage
- API documentation
- Monitoring and observability
- Better separation of development and production settings
- Production-grade WSGI/ASGI server configuration

👨‍💻 Author

Homayoun Pishyar

Backend Developer focused on Python, Django, and backend systems.
