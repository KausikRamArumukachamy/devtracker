# Use Python base image
FROM python:3.10-slim

# Set working directory
WORKDIR /app

# Prevent Python from buffering logs
# ENV PYTHONUNBUFFERED 1

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir --default-timeout=120 -r requirements.txt


# Copy rest of the project
COPY . .

# Expose port for Django
EXPOSE 8000

# Run migrations and start Django
# CMD ["sh", "-c", "python manage.py migrate && python manage.py runserver 0.0.0.0:8000"]
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
