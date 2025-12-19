# Physical AI & Humanoid Robotics Textbook

A comprehensive 13-week curriculum for mastering humanoid robotics, from ROS 2 fundamentals through Vision-Language-Action systems.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![ROS 2](https://img.shields.io/badge/ROS2-Humble-green.svg)
![Docusaurus](https://img.shields.io/badge/Docusaurus-3.6-brightgreen.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)

## Features

- 📚 **Progressive Learning**: 13-week structured curriculum from beginner to advanced
- 🛠️ **100+ Exercises**: Hands-on practical exercises with starter code and solutions
- 🎮 **Simulation-First**: Practice in Gazebo and NVIDIA Isaac Sim before hardware deployment
- 🤖 **AI-Native**: Integrate Large Language Models with robotic systems
- 💬 **AI Assistant**: RAG-powered chatbot for textbook Q&A (full book or selected text)
- 🔥 **Personalization**: Content adaptation based on user background and preferences
- 🌐 **Multi-Modal**: Support for text, images, code, and audio content
- 🔐 **Authentication**: User accounts with profile management
- 🧠 **Claude Subagents**: Specialized AI agents for different robotics topics
- 💻 **Multi-Platform**: Support for workstation, edge, and cloud deployments
- 🌍 **Internationalization**: English and Urdu language support

## Quick Start

### Prerequisites

- **Node.js**: 20.0.0 or higher
- **Python**: 3.8+ (for backend API and AI components)
- **OS**: Ubuntu 22.04 LTS recommended (or compatible)
- **Git**: For cloning and version control

## AI Features Setup

### Backend API
The textbook includes a comprehensive backend API built with FastAPI:

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your API keys and configuration
```

4. Run the backend server:
```bash
python -m uvicorn app.main:app --reload --port 8000
```

### Core AI Components
- **RAG System**: Connects to Qdrant Cloud for vector storage
- **Authentication**: JWT-based user management
- **Content Processing**: Automatically indexes all textbook content
- **Subagents**: Specialized AI assistants for robotics topics
- **Translation**: Multi-language support (English/Urdu)

For detailed backend API documentation, see [backend/README.md](backend/README.md).

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/physical-ai-humanoid-robotics.git
cd physical-ai-humanoid-robotics

# Install dependencies
npm install

# Start development server
npm start
```

The site will open at `http://localhost:3000`.

## Development

### Available Scripts

```bash
# Start development server with hot reload
npm start

# Build production site
npm build

# Serve production build locally
npm run serve

# Type-check TypeScript files
npm run typecheck

# Lint code
npm run lint

# Format code
npm run format
```

### Project Structure

```
physical-ai-humanoid-robotics/
├── docs/                      # Main textbook content
│   ├── week-01-ros2-fundamentals/
│   ├── week-03-digital-twin/
│   ├── week-05-isaac-sim/
│   ├── week-07-perception/
│   ├── week-09-navigation/
│   ├── week-11-vla/
│   ├── week-13-capstone/
│   ├── exercises/
│   └── reference/
├── exercises/                 # Code exercises
│   ├── week-01/
│   ├── week-03/
│   └── ...
├── simulations/               # Gazebo and Isaac Sim assets
│   ├── worlds/
│   ├── models/
│   └── isaac_sim/
├── src/                       # React components and custom code
│   ├── components/
│   ├── css/
│   └── pages/
├── static/                    # Static assets
│   └── img/
├── docusaurus.config.ts      # Docusaurus configuration
├── sidebars.ts               # Sidebar navigation
├── package.json              # Dependencies
└── tsconfig.json             # TypeScript configuration
```

## Curriculum Overview

### Week 1-2: ROS 2 Fundamentals
Master the Robot Operating System 2 architecture, nodes, topics, services, and debugging tools.

### Week 3-4: Digital Twin Fundamentals
Create simulation environments with Gazebo and model robots using URDF.

### Week 5-6: NVIDIA Isaac Sim
Leverage advanced simulation with realistic physics and perception pipelines.

### Week 7-8: Perception Systems
Implement computer vision, object detection, SLAM, and sensor fusion.

### Week 9-10: Navigation & Manipulation
Build autonomous navigation systems and robotic manipulation capabilities.

### Week 11-12: Vision-Language-Action Models
Integrate large language models with robotic systems for intelligent behavior.

### Week 13: Capstone Project
Develop a complete Voice → Perception → Action humanoid system.

## Hardware Requirements

Choose your deployment path:

### Option 1: Digital Twin Workstation
- **GPU**: RTX 3060+ (12GB+ VRAM)
- **RAM**: 32GB+
- **OS**: Ubuntu 22.04 LTS
- **Storage**: 500GB+ SSD

### Option 2: Physical AI Edge Kit
- **Device**: NVIDIA Jetson Orin Nano
- **RAM**: 8GB
- **Storage**: 256GB+ SSD

### Option 3: Cloud-Native
- **Provider**: AWS/Azure with GPU instances
- **Instance**: g4dn.xlarge or equivalent

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Documentation Deployment

### GitHub Pages

```bash
# Build and deploy to GitHub Pages
npm run deploy
```

### Vercel

Connect your repository to Vercel for automatic deployments on every commit.

## Testing

```bash
# Run documentation tests
npm run test:docs

# Run exercise validation
npm run test:exercises

# Run simulation tests
npm run test:simulation
```

## Community

- 💬 [Discord Community](https://discord.gg/your-invite)
- 🐛 [Report Issues](https://github.com/your-org/physical-ai-humanoid-robotics/issues)
- 📖 [Documentation](https://your-org.github.io/physical-ai-humanoid-robotics)
- 📧 Email: support@your-domain.com

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- ROS 2 Community for the robotics framework
- NVIDIA for Isaac Sim and Isaac ROS
- Gazebo team for simulation tools
- Docusaurus team for the documentation platform

## Support

If this project helps you, consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 📝 Contributing documentation improvements
- 💡 Sharing feature ideas

---

**Built with ❤️ for the robotics community**
