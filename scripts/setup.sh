#!/bin/bash

# Development Workspace Setup Script
# This script sets up all the development environments in your workspace

set -e

echo "🚀 Setting up Development Workspace..."
echo "======================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        print_success "Node.js is installed: $NODE_VERSION"
        return 0
    else
        print_warning "Node.js is not installed"
        return 1
    fi
}

# Check if Python is installed
check_python() {
    if command -v python3 &> /dev/null; then
        PYTHON_VERSION=$(python3 --version)
        print_success "Python is installed: $PYTHON_VERSION"
        return 0
    else
        print_warning "Python3 is not installed"
        return 1
    fi
}

# Setup React app
setup_react() {
    print_status "Setting up React application..."
    cd frontend/react-app
    
    if check_node; then
        npm install
        print_success "React dependencies installed"
    else
        print_error "Cannot install React dependencies without Node.js"
    fi
    
    cd ../..
}

# Setup Node.js API
setup_nodejs_api() {
    print_status "Setting up Node.js API..."
    cd backend/nodejs-api
    
    if check_node; then
        npm install
        print_success "Node.js API dependencies installed"
    else
        print_error "Cannot install Node.js API dependencies without Node.js"
    fi
    
    cd ../..
}

# Setup Python projects
setup_python() {
    print_status "Setting up Python environment..."
    cd python-projects
    
    if check_python; then
        # Create virtual environment if it doesn't exist
        if [ ! -d "venv" ]; then
            python3 -m venv venv
            print_success "Python virtual environment created"
        fi
        
        # Activate virtual environment and install dependencies
        source venv/bin/activate
        pip install --upgrade pip
        pip install -r requirements.txt
        print_success "Python dependencies installed"
        deactivate
    else
        print_error "Cannot setup Python environment without Python3"
    fi
    
    cd ..
}

# Make scripts executable
make_scripts_executable() {
    print_status "Making scripts executable..."
    chmod +x scripts/*.sh
    chmod +x python-projects/hello_world.py
    chmod +x python-projects/flask-api/app.py
    print_success "Scripts are now executable"
}

# Main setup function
main() {
    echo ""
    print_status "Starting workspace setup..."
    echo ""
    
    # Check system requirements
    print_status "Checking system requirements..."
    check_node
    check_python
    echo ""
    
    # Setup individual projects
    setup_react
    echo ""
    
    setup_nodejs_api
    echo ""
    
    setup_python
    echo ""
    
    make_scripts_executable
    echo ""
    
    print_success "🎉 Workspace setup complete!"
    echo ""
    echo "Quick start commands:"
    echo "  React App:     cd frontend/react-app && npm start"
    echo "  Node.js API:   cd backend/nodejs-api && npm run dev"
    echo "  Python Script: cd python-projects && python3 hello_world.py"
    echo "  Flask API:     cd python-projects/flask-api && python3 app.py"
    echo ""
    echo "Happy coding! 🚀"
}

# Run main function
main