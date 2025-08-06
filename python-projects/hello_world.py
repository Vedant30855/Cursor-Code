#!/usr/bin/env python3
"""
Hello World Python Script
A simple script to demonstrate Python development in this workspace.
"""

import sys
from datetime import datetime


def greet(name="World"):
    """
    Greet someone with a personalized message.
    
    Args:
        name (str): The name to greet. Defaults to "World".
    
    Returns:
        str: A greeting message.
    """
    return f"Hello, {name}! 🐍"


def get_system_info():
    """Get basic system information."""
    return {
        "python_version": sys.version,
        "platform": sys.platform,
        "current_time": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    }


def main():
    """Main function to run the script."""
    print("=" * 50)
    print("🚀 Python Development Workspace")
    print("=" * 50)
    
    # Greet the user
    print(greet("Developer"))
    
    # Show system info
    print("\n📊 System Information:")
    info = get_system_info()
    for key, value in info.items():
        print(f"  {key}: {value}")
    
    # Demonstrate some Python features
    print("\n✨ Python Features Demo:")
    
    # List comprehension
    numbers = [i**2 for i in range(1, 6)]
    print(f"  Squares (1-5): {numbers}")
    
    # Dictionary comprehension
    word_lengths = {word: len(word) for word in ["Python", "is", "awesome"]}
    print(f"  Word lengths: {word_lengths}")
    
    # Generator expression
    sum_of_squares = sum(x**2 for x in range(1, 11))
    print(f"  Sum of squares (1-10): {sum_of_squares}")
    
    print("\n🎉 Ready to start coding!")


if __name__ == "__main__":
    main()