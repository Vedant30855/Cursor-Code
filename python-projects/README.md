# Python Projects

A collection of Python scripts and applications for learning and development.

## Setup

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Linux/Mac
# or
venv\Scripts\activate     # On Windows

# Install dependencies
pip install -r requirements.txt
```

## Projects

### 1. Hello World Script (`hello_world.py`)
A demonstration script showcasing Python features:
- System information display
- Modern Python syntax (f-strings, comprehensions)
- Function documentation
- Command-line execution

```bash
python3 hello_world.py
```

### 2. Flask API (`flask-api/`)
A complete REST API built with Flask:
- Task management endpoints
- JSON responses
- Error handling
- API documentation
- Health checks

```bash
cd flask-api
python3 app.py
# Visit: http://localhost:5000
```

## Available Packages

The `requirements.txt` includes:

- **Flask** - Web framework
- **Requests** - HTTP library
- **Pandas** - Data analysis
- **NumPy** - Numerical computing
- **Matplotlib** - Plotting
- **Jupyter** - Interactive notebooks
- **Pytest** - Testing framework
- **Black** - Code formatter
- **Flake8** - Code linter

## Flask API Endpoints

### Base URL: http://localhost:5000

- `GET /` - API information
- `GET /api/health` - Health check
- `GET /api/docs` - API documentation
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/<id>` - Get specific task
- `PUT /api/tasks/<id>` - Update task
- `DELETE /api/tasks/<id>` - Delete task

## Example Usage

### Create a Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Python", "description": "Master Python programming"}'
```

### Get All Tasks
```bash
curl http://localhost:5000/api/tasks
```

## Development Tips

1. Always activate the virtual environment before working
2. Use `black` for code formatting: `black *.py`
3. Use `flake8` for linting: `flake8 *.py`
4. Run tests with `pytest`
5. Start Jupyter with `jupyter notebook`

Happy Python coding! 🐍