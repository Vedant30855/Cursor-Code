#!/usr/bin/env python3
"""
Flask API Server
A simple REST API built with Flask.
"""

from flask import Flask, jsonify, request
from datetime import datetime
import json

app = Flask(__name__)

# In-memory data store (replace with database in production)
tasks = [
    {
        "id": 1,
        "title": "Learn Python",
        "description": "Master Python programming language",
        "completed": True,
        "created_at": "2024-01-01T10:00:00"
    },
    {
        "id": 2,
        "title": "Build Flask API",
        "description": "Create a RESTful API with Flask",
        "completed": False,
        "created_at": "2024-01-02T14:30:00"
    }
]

@app.route('/')
def home():
    """Home endpoint with API information."""
    return jsonify({
        "message": "🐍 Flask API Server is running!",
        "version": "1.0.0",
        "endpoints": {
            "tasks": "/api/tasks",
            "health": "/api/health",
            "docs": "/api/docs"
        },
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/health')
def health_check():
    """Health check endpoint."""
    return jsonify({
        "status": "healthy",
        "service": "Flask API",
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/docs')
def api_docs():
    """API documentation endpoint."""
    return jsonify({
        "title": "Flask API Documentation",
        "version": "1.0.0",
        "endpoints": [
            {
                "method": "GET",
                "path": "/",
                "description": "Get API information"
            },
            {
                "method": "GET",
                "path": "/api/health",
                "description": "Health check"
            },
            {
                "method": "GET",
                "path": "/api/tasks",
                "description": "Get all tasks"
            },
            {
                "method": "POST",
                "path": "/api/tasks",
                "description": "Create a new task"
            },
            {
                "method": "GET",
                "path": "/api/tasks/<id>",
                "description": "Get a specific task"
            },
            {
                "method": "PUT",
                "path": "/api/tasks/<id>",
                "description": "Update a task"
            },
            {
                "method": "DELETE",
                "path": "/api/tasks/<id>",
                "description": "Delete a task"
            }
        ]
    })

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    """Get all tasks."""
    completed = request.args.get('completed')
    
    if completed is not None:
        completed_bool = completed.lower() == 'true'
        filtered_tasks = [task for task in tasks if task['completed'] == completed_bool]
        return jsonify({
            "success": True,
            "data": filtered_tasks,
            "count": len(filtered_tasks),
            "filter": f"completed={completed}"
        })
    
    return jsonify({
        "success": True,
        "data": tasks,
        "count": len(tasks)
    })

@app.route('/api/tasks/<int:task_id>', methods=['GET'])
def get_task(task_id):
    """Get a specific task by ID."""
    task = next((task for task in tasks if task['id'] == task_id), None)
    
    if not task:
        return jsonify({
            "success": False,
            "message": "Task not found"
        }), 404
    
    return jsonify({
        "success": True,
        "data": task
    })

@app.route('/api/tasks', methods=['POST'])
def create_task():
    """Create a new task."""
    data = request.get_json()
    
    if not data or 'title' not in data:
        return jsonify({
            "success": False,
            "message": "Title is required"
        }), 400
    
    new_task = {
        "id": max([task['id'] for task in tasks], default=0) + 1,
        "title": data['title'],
        "description": data.get('description', ''),
        "completed": data.get('completed', False),
        "created_at": datetime.now().isoformat()
    }
    
    tasks.append(new_task)
    
    return jsonify({
        "success": True,
        "data": new_task,
        "message": "Task created successfully"
    }), 201

@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    """Update a task."""
    task = next((task for task in tasks if task['id'] == task_id), None)
    
    if not task:
        return jsonify({
            "success": False,
            "message": "Task not found"
        }), 404
    
    data = request.get_json()
    
    if 'title' in data:
        task['title'] = data['title']
    if 'description' in data:
        task['description'] = data['description']
    if 'completed' in data:
        task['completed'] = data['completed']
    
    return jsonify({
        "success": True,
        "data": task,
        "message": "Task updated successfully"
    })

@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    """Delete a task."""
    global tasks
    task = next((task for task in tasks if task['id'] == task_id), None)
    
    if not task:
        return jsonify({
            "success": False,
            "message": "Task not found"
        }), 404
    
    tasks = [task for task in tasks if task['id'] != task_id]
    
    return jsonify({
        "success": True,
        "message": "Task deleted successfully"
    })

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors."""
    return jsonify({
        "success": False,
        "message": "Endpoint not found"
    }), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors."""
    return jsonify({
        "success": False,
        "message": "Internal server error"
    }), 500

if __name__ == '__main__':
    print("🐍 Starting Flask API Server...")
    print("📚 API Documentation: http://localhost:5000/api/docs")
    app.run(debug=True, host='0.0.0.0', port=5000)