import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  curriculumSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: 'Introduction',
    },
    {
      type: 'category',
      label: 'Week 1-2: ROS 2 Fundamentals',
      collapsed: false,
      items: [
        'week-01-ros2-fundamentals/index',
        {
          type: 'category',
          label: 'Module 1A: ROS 2 Architecture',
          items: [
            'week-01-ros2-fundamentals/module-1a/01-introduction',
            'week-01-ros2-fundamentals/module-1a/02-nodes-topics',
            'week-01-ros2-fundamentals/module-1a/03-services-actions',
            'week-01-ros2-fundamentals/module-1a/04-launch-files',
            'week-01-ros2-fundamentals/module-1a/05-exercises',
          ],
        },
        {
          type: 'category',
          label: 'Module 1B: ROS 2 Ecosystem & Tools',
          items: [
            'week-01-ros2-fundamentals/module-1b/01-cli-tools',
            'week-01-ros2-fundamentals/module-1b/02-rviz',
            'week-01-ros2-fundamentals/module-1b/03-rqt',
            'week-01-ros2-fundamentals/module-1b/04-debugging',
            'week-01-ros2-fundamentals/module-1b/05-exercises',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Week 3-4: Digital Twin Fundamentals',
      collapsed: true,
      items: [
        'week-03-digital-twin/index',
        {
          type: 'category',
          label: 'Module 2A: Gazebo Simulation',
          items: [
            'week-03-digital-twin/module-2a/01-introduction',
            'week-03-digital-twin/module-2a/02-world-creation',
            'week-03-digital-twin/module-2a/03-robot-models',
            'week-03-digital-twin/module-2a/04-sensors-physics',
            'week-03-digital-twin/module-2a/05-exercises',
          ],
        },
        {
          type: 'category',
          label: 'Module 2B: Robot Modeling & URDF',
          items: [
            'week-03-digital-twin/module-2b/01-urdf-basics',
            'week-03-digital-twin/module-2b/02-xacro',
            'week-03-digital-twin/module-2b/03-kinematics',
            'week-03-digital-twin/module-2b/04-sensor-integration',
            'week-03-digital-twin/module-2b/05-exercises',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Week 5-6: NVIDIA Isaac Sim',
      collapsed: true,
      items: [
        'week-05-isaac-sim/index',
        {
          type: 'category',
          label: 'Module 3A: Isaac Sim Setup',
          items: [
            'week-05-isaac-sim/module-3a/01-installation',
            'week-05-isaac-sim/module-3a/02-basics',
            'week-05-isaac-sim/module-3a/03-extensions',
            'week-05-isaac-sim/module-3a/04-asset-creation',
            'week-05-isaac-sim/module-3a/05-exercises',
          ],
        },
        {
          type: 'category',
          label: 'Module 3B: Isaac ROS Integration',
          items: [
            'week-05-isaac-sim/module-3b/01-ros-bridge',
            'week-05-isaac-sim/module-3b/02-perception-pipelines',
            'week-05-isaac-sim/module-3b/03-simulation-realism',
            'week-05-isaac-sim/module-3b/04-advanced-features',
            'week-05-isaac-sim/module-3b/05-exercises',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Week 7-8: Perception Systems',
      collapsed: true,
      items: [
        'week-07-perception/index',
        {
          type: 'category',
          label: 'Module 4A: Computer Vision',
          items: [
            'week-07-perception/module-4a/01-image-processing',
            'week-07-perception/module-4a/02-object-detection',
            'week-07-perception/module-4a/03-slam',
            'week-07-perception/module-4a/04-implementation',
            'week-07-perception/module-4a/05-exercises',
          ],
        },
        {
          type: 'category',
          label: 'Module 4B: Sensor Fusion',
          items: [
            'week-07-perception/module-4b/01-fusion-basics',
            'week-07-perception/module-4b/02-lidar-camera',
            'week-07-perception/module-4b/03-calibration',
            'week-07-perception/module-4b/04-integration',
            'week-07-perception/module-4b/05-exercises',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Week 9-10: Navigation & Manipulation',
      collapsed: true,
      items: [
        'week-09-navigation/index',
        {
          type: 'category',
          label: 'Module 5A: Robot Navigation',
          items: [
            'week-09-navigation/module-5a/01-path-planning',
            'week-09-navigation/module-5a/02-localization',
            'week-09-navigation/module-5a/03-nav-stack',
            'week-09-navigation/module-5a/04-autonomous-nav',
            'week-09-navigation/module-5a/05-exercises',
          ],
        },
        {
          type: 'category',
          label: 'Module 5B: Robot Manipulation',
          items: [
            'week-09-navigation/module-5b/01-kinematics',
            'week-09-navigation/module-5b/02-grasping',
            'week-09-navigation/module-5b/03-trajectory-planning',
            'week-09-navigation/module-5b/04-manipulation-tasks',
            'week-09-navigation/module-5b/05-exercises',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Week 11-12: Vision-Language-Action Models',
      collapsed: true,
      items: [
        'week-11-vla/index',
        {
          type: 'category',
          label: 'Module 6A: VLA Introduction',
          items: [
            'week-11-vla/module-6a/01-introduction',
            'week-11-vla/module-6a/02-llms-for-robotics',
            'week-11-vla/module-6a/03-multimodal-architectures',
            'week-11-vla/module-6a/04-pretrained-models',
            'week-11-vla/module-6a/05-exercises',
          ],
        },
        {
          type: 'category',
          label: 'Module 6B: VLA Integration',
          items: [
            'week-11-vla/module-6b/01-prompt-engineering',
            'week-11-vla/module-6b/02-action-mapping',
            'week-11-vla/module-6b/03-execution-interfaces',
            'week-11-vla/module-6b/04-vla-behaviors',
            'week-11-vla/module-6b/05-exercises',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Week 13: Capstone Project',
      collapsed: true,
      items: [
        'week-13-capstone/index',
        'week-13-capstone/01-project-overview',
        'week-13-capstone/02-system-integration',
        'week-13-capstone/03-voice-recognition',
        'week-13-capstone/04-perception-pipeline',
        'week-13-capstone/05-action-execution',
        'week-13-capstone/06-testing-deployment',
        'week-13-capstone/07-final-project',
      ],
    },
  ],

  exercisesSidebar: [
    {
      type: 'doc',
      id: 'exercises/index',
      label: 'Exercises Overview',
    },
    {
      type: 'category',
      label: 'By Week',
      items: [
        'exercises/week-01',
        'exercises/week-03',
        'exercises/week-05',
        'exercises/week-07',
        'exercises/week-09',
        'exercises/week-11',
        'exercises/week-13',
      ],
    },
  ],

  referenceSidebar: [
    {
      type: 'doc',
      id: 'reference/index',
      label: 'Reference Overview',
    },
    {
      type: 'category',
      label: 'ROS 2 API',
      items: [
        'reference/ros2/nodes',
        'reference/ros2/topics',
        'reference/ros2/services',
        'reference/ros2/actions',
      ],
    },
    {
      type: 'category',
      label: 'Isaac Sim',
      items: [
        'reference/isaac-sim/api',
        'reference/isaac-sim/extensions',
      ],
    },
    {
      type: 'category',
      label: 'Hardware Specs',
      items: [
        'reference/hardware/workstation',
        'reference/hardware/jetson-orin',
        'reference/hardware/cloud',
      ],
    },
    {
      type: 'category',
      label: 'AI Features',
      items: [
        'ai-features',
        'reference/rag-integration',
        'reference/urdu-translation',
      ],
    },
  ],
};

export default sidebars;
