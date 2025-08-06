#!/bin/bash

# Development Server Starter
# Start all development servers with one command

set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Function to start React development server
start_react() {
    print_info "Starting React development server..."
    cd frontend/react-app
    
    if [ -d "node_modules" ]; then
        npm start &
        REACT_PID=$!
        print_success "React server started (PID: $REACT_PID) - http://localhost:3000"
    else
        print_warning "React dependencies not installed. Run './scripts/setup.sh' first."
    fi
    
    cd ../..
}

# Function to start Node.js API server
start_nodejs_api() {
    print_info "Starting Node.js API server..."
    cd backend/nodejs-api
    
    if [ -d "node_modules" ]; then
        npm run dev &
        NODEJS_PID=$!
        print_success "Node.js API started (PID: $NODEJS_PID) - http://localhost:3001"
    else
        print_warning "Node.js API dependencies not installed. Run './scripts/setup.sh' first."
    fi
    
    cd ../..
}

# Function to start Flask API server
start_flask_api() {
    print_info "Starting Flask API server..."
    cd python-projects/flask-api
    
    if [ -f "../venv/bin/activate" ]; then
        source ../venv/bin/activate
        python3 app.py &
        FLASK_PID=$!
        print_success "Flask API started (PID: $FLASK_PID) - http://localhost:5000"
        deactivate
    else
        print_warning "Python virtual environment not found. Run './scripts/setup.sh' first."
    fi
    
    cd ../..
}

# Function to show running services
show_services() {
    echo ""
    echo "🌐 Development servers running:"
    echo "================================"
    echo "• React App:    http://localhost:3000"
    echo "• Node.js API:  http://localhost:3001"
    echo "• Flask API:    http://localhost:5000"
    echo ""
    echo "📝 API Documentation:"
    echo "• Node.js API:  http://localhost:3001"
    echo "• Flask API:    http://localhost:5000/api/docs"
    echo ""
    echo "Press Ctrl+C to stop all servers"
}

# Function to cleanup on exit
cleanup() {
    echo ""
    print_info "Stopping all development servers..."
    
    # Kill background processes
    jobs -p | xargs -r kill
    
    print_success "All servers stopped"
    exit 0
}

# Main function
main() {
    echo "🚀 Starting Development Environment"
    echo "=================================="
    
    # Set trap to cleanup on exit
    trap cleanup SIGINT SIGTERM
    
    # Start all servers
    start_react
    sleep 2
    
    start_nodejs_api
    sleep 2
    
    start_flask_api
    sleep 2
    
    show_services
    
    # Wait for user interrupt
    while true; do
        sleep 1
    done
}

# Check if script is being sourced or executed
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi