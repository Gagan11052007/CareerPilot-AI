const careers = [

    // 1. SOFTWARE DEVELOPER
    {
        id: 1,
        name: "Software Developer",
        description: "Builds software applications and solves programming problems.",
        category: "Software Engineering",
        skills: [
            { name: "Programming", requiredLevel: 85, importance: "High" },
            { name: "Data Structures", requiredLevel: 80, importance: "High" },
            { name: "Algorithms", requiredLevel: 75, importance: "High" },
            { name: "Database", requiredLevel: 70, importance: "Medium" },
            { name: "Git", requiredLevel: 65, importance: "Medium" },
            { name: "Communication", requiredLevel: 70, importance: "High" }
        ],
        interviewQuestions: [
            "Explain object-oriented programming.",
            "What is the difference between an array and a linked list?",
            "What is a database?",
            "Explain the software development life cycle.",
            "What is version control?"
        ]
    },

    // 2. AI/ML ENGINEER
    {
        id: 2,
        name: "AI/ML Engineer",
        description: "Develops artificial intelligence and machine learning solutions.",
        category: "Artificial Intelligence & Data",
        skills: [
            { name: "Python", requiredLevel: 85, importance: "High" },
            { name: "Statistics", requiredLevel: 80, importance: "High" },
            { name: "Machine Learning", requiredLevel: 85, importance: "High" },
            { name: "Deep Learning", requiredLevel: 75, importance: "High" },
            { name: "SQL", requiredLevel: 65, importance: "Medium" },
            { name: "Data Processing", requiredLevel: 75, importance: "Medium" },
            { name: "Communication", requiredLevel: 70, importance: "High" }
        ],
        interviewQuestions: [
            "What is machine learning?",
            "Explain supervised and unsupervised learning.",
            "What is overfitting?",
            "What is a neural network?",
            "How would you handle missing data?"
        ]
    },

    // 3. DATA SCIENTIST
    {
        id: 3,
        name: "Data Scientist",
        description: "Uses data, statistics and machine learning to solve business problems.",
        category: "Artificial Intelligence & Data",
        skills: [
            { name: "Python", requiredLevel: 80, importance: "High" },
            { name: "Statistics", requiredLevel: 90, importance: "High" },
            { name: "SQL", requiredLevel: 80, importance: "High" },
            { name: "Data Analysis", requiredLevel: 85, importance: "High" },
            { name: "Machine Learning", requiredLevel: 75, importance: "Medium" },
            { name: "Data Visualization", requiredLevel: 70, importance: "Medium" },
            { name: "Communication", requiredLevel: 75, importance: "High" }
        ],
        interviewQuestions: [
            "What is the difference between mean and median?",
            "What is regression?",
            "How do you handle missing data?",
            "What is data visualization?",
            "Explain correlation and causation."
        ]
    },

    // 4. CYBERSECURITY ENGINEER
    {
        id: 4,
        name: "Cybersecurity Engineer",
        description: "Protects computer systems, networks and data from security threats.",
        category: "Core Computer Engineering",
        skills: [
            { name: "Networking", requiredLevel: 85, importance: "High" },
            { name: "Operating Systems", requiredLevel: 75, importance: "High" },
            { name: "Cybersecurity", requiredLevel: 90, importance: "High" },
            { name: "Linux", requiredLevel: 75, importance: "Medium" },
            { name: "Cryptography", requiredLevel: 70, importance: "Medium" },
            { name: "Problem Solving", requiredLevel: 80, importance: "High" },
            { name: "Communication", requiredLevel: 65, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is cybersecurity?",
            "What is phishing?",
            "What is encryption?",
            "Explain the difference between authentication and authorization.",
            "What is a firewall?"
        ]
    },

    // 5. CLOUD ENGINEER
    {
        id: 5,
        name: "Cloud Engineer",
        description: "Designs and manages cloud infrastructure and services.",
        category: "Core Computer Engineering",
        skills: [
            { name: "Networking", requiredLevel: 80, importance: "High" },
            { name: "Linux", requiredLevel: 75, importance: "High" },
            { name: "Cloud Computing", requiredLevel: 90, importance: "High" },
            { name: "Docker", requiredLevel: 70, importance: "Medium" },
            { name: "DevOps", requiredLevel: 75, importance: "High" },
            { name: "Git", requiredLevel: 65, importance: "Medium" },
            { name: "Communication", requiredLevel: 70, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is cloud computing?",
            "What is virtualization?",
            "What is Docker?",
            "Explain IaaS, PaaS and SaaS.",
            "What is DevOps?"
        ]
    },

    // 6. FULL STACK DEVELOPER
    {
        id: 6,
        name: "Full Stack Developer",
        description: "Develops complete web applications by working on frontend and backend technologies.",
        category: "Software Engineering",
        skills: [
            { name: "HTML", requiredLevel: 85, importance: "High" },
            { name: "CSS", requiredLevel: 80, importance: "High" },
            { name: "JavaScript", requiredLevel: 90, importance: "High" },
            { name: "React", requiredLevel: 75, importance: "High" },
            { name: "Node.js", requiredLevel: 80, importance: "High" },
            { name: "Database", requiredLevel: 75, importance: "High" },
            { name: "Git", requiredLevel: 70, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is the difference between frontend and backend development?",
            "What is the DOM in JavaScript?",
            "What is React?",
            "What is an API?",
            "How does a web application communicate with a database?"
        ]
    },

    // 7. MOBILE APP DEVELOPER
    {
        id: 7,
        name: "Mobile App Developer",
        description: "Creates applications for Android and iOS mobile devices.",
        category: "Software Engineering",
        skills: [
            { name: "Java", requiredLevel: 80, importance: "High" },
            { name: "Kotlin", requiredLevel: 80, importance: "High" },
            { name: "Dart", requiredLevel: 75, importance: "Medium" },
            { name: "Flutter", requiredLevel: 80, importance: "High" },
            { name: "Database", requiredLevel: 70, importance: "Medium" },
            { name: "API Integration", requiredLevel: 75, importance: "High" },
            { name: "UI Design", requiredLevel: 70, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is the difference between native and cross-platform applications?",
            "What is Android activity?",
            "What is Flutter?",
            "What is the purpose of an API in mobile applications?",
            "How do you store data in a mobile application?"
        ]
    },

    // 8. DEVOPS ENGINEER
    {
        id: 8,
        name: "DevOps Engineer",
        description: "Automates software development, testing, deployment and infrastructure processes.",
        category: "Core Computer Engineering",
        skills: [
            { name: "Linux", requiredLevel: 85, importance: "High" },
            { name: "Git", requiredLevel: 85, importance: "High" },
            { name: "Docker", requiredLevel: 85, importance: "High" },
            { name: "Kubernetes", requiredLevel: 75, importance: "High" },
            { name: "CI/CD", requiredLevel: 85, importance: "High" },
            { name: "Cloud Computing", requiredLevel: 80, importance: "High" },
            { name: "Scripting", requiredLevel: 75, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is DevOps?",
            "What is continuous integration?",
            "What is Docker?",
            "What is Kubernetes?",
            "What is the purpose of a CI/CD pipeline?"
        ]
    },

    // 9. DATA ENGINEER
    {
        id: 9,
        name: "Data Engineer",
        description: "Builds data pipelines and systems that collect, process and store large datasets.",
        category: "Artificial Intelligence & Data",
        skills: [
            { name: "Python", requiredLevel: 85, importance: "High" },
            { name: "SQL", requiredLevel: 90, importance: "High" },
            { name: "Database", requiredLevel: 85, importance: "High" },
            { name: "Data Warehousing", requiredLevel: 80, importance: "High" },
            { name: "ETL", requiredLevel: 80, importance: "High" },
            { name: "Apache Spark", requiredLevel: 70, importance: "Medium" },
            { name: "Cloud Computing", requiredLevel: 70, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is data engineering?",
            "What is an ETL pipeline?",
            "What is data warehousing?",
            "What is Apache Spark?",
            "What is the difference between SQL and NoSQL databases?"
        ]
    },

    // 10. ROBOTICS ENGINEER
    {
        id: 10,
        name: "Robotics Engineer",
        description: "Designs and develops intelligent robots and automated systems.",
        category: "Electronics & Hardware",
        skills: [
            { name: "C++", requiredLevel: 85, importance: "High" },
            { name: "Python", requiredLevel: 80, importance: "High" },
            { name: "Robotics", requiredLevel: 90, importance: "High" },
            { name: "Control Systems", requiredLevel: 80, importance: "High" },
            { name: "Electronics", requiredLevel: 85, importance: "High" },
            { name: "Mathematics", requiredLevel: 75, importance: "Medium" },
            { name: "Problem Solving", requiredLevel: 80, importance: "High" }
        ],
        interviewQuestions: [
            "What is robotics engineering?",
            "What is a sensor in robotics?",
            "What is the role of actuators in robots?",
            "What is the difference between automation and robotics?",
            "What is ROS?"
        ]
    },

    // 11. EMBEDDED SYSTEMS ENGINEER
    {
        id: 11,
        name: "Embedded Systems Engineer",
        description: "Develops software and hardware systems for specialized electronic devices.",
        category: "Electronics & Hardware",
        skills: [
            { name: "C", requiredLevel: 90, importance: "High" },
            { name: "C++", requiredLevel: 80, importance: "High" },
            { name: "Microcontrollers", requiredLevel: 85, importance: "High" },
            { name: "Electronics", requiredLevel: 85, importance: "High" },
            { name: "Embedded C", requiredLevel: 90, importance: "High" },
            { name: "Operating Systems", requiredLevel: 70, importance: "Medium" },
            { name: "Debugging", requiredLevel: 80, importance: "High" }
        ],
        interviewQuestions: [
            "What is an embedded system?",
            "What is a microcontroller?",
            "What is the difference between a microprocessor and a microcontroller?",
            "What is Embedded C?",
            "What is a real-time operating system?"
        ]
    },

    // 12. IoT ENGINEER
    {
        id: 12,
        name: "IoT Engineer",
        description: "Develops connected devices that communicate and exchange data over networks.",
        category: "Electronics & Hardware",
        skills: [
            { name: "Python", requiredLevel: 80, importance: "High" },
            { name: "C", requiredLevel: 75, importance: "High" },
            { name: "Electronics", requiredLevel: 85, importance: "High" },
            { name: "Networking", requiredLevel: 80, importance: "High" },
            { name: "Microcontrollers", requiredLevel: 85, importance: "High" },
            { name: "Cloud Computing", requiredLevel: 70, importance: "Medium" },
            { name: "Sensors", requiredLevel: 80, importance: "High" }
        ],
        interviewQuestions: [
            "What is the Internet of Things?",
            "What is the role of sensors in IoT?",
            "What is MQTT?",
            "How do IoT devices communicate with each other?",
            "What are some real-world applications of IoT?"
        ]
    },

    // 13. VLSI DESIGN ENGINEER
    {
        id: 13,
        name: "VLSI Design Engineer",
        description: "Designs and develops integrated circuits and semiconductor chips.",
        category: "Electronics & Hardware",
        skills: [
            { name: "Digital Electronics", requiredLevel: 90, importance: "High" },
            { name: "Verilog", requiredLevel: 85, importance: "High" },
            { name: "VHDL", requiredLevel: 75, importance: "Medium" },
            { name: "Circuit Design", requiredLevel: 85, importance: "High" },
            { name: "Computer Architecture", requiredLevel: 80, importance: "High" },
            { name: "Semiconductor Basics", requiredLevel: 80, importance: "High" },
            { name: "Problem Solving", requiredLevel: 75, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is VLSI?",
            "What is the difference between analog and digital circuits?",
            "What is Verilog?",
            "What is a flip-flop?",
            "What is the difference between FPGA and ASIC?"
        ]
    },

    // 14. GAME DEVELOPER
    {
        id: 14,
        name: "Game Developer",
        description: "Creates interactive video games using programming, graphics and game engines.",
        category: "Software Engineering",
        skills: [
            { name: "C++", requiredLevel: 85, importance: "High" },
            { name: "C#", requiredLevel: 85, importance: "High" },
            { name: "Unity", requiredLevel: 80, importance: "High" },
            { name: "Unreal Engine", requiredLevel: 75, importance: "Medium" },
            { name: "Mathematics", requiredLevel: 75, importance: "High" },
            { name: "Game Design", requiredLevel: 80, importance: "High" },
            { name: "Problem Solving", requiredLevel: 80, importance: "High" }
        ],
        interviewQuestions: [
            "What is a game engine?",
            "What is the difference between Unity and Unreal Engine?",
            "What is collision detection?",
            "What is object-oriented programming in game development?",
            "What is the role of physics in video games?"
        ]
    },

    // 15. NETWORK ENGINEER
    {
        id: 15,
        name: "Network Engineer",
        description: "Designs, configures and maintains computer networks and communication systems.",
        category: "Core Computer Engineering",
        skills: [
            { name: "Computer Networks", requiredLevel: 90, importance: "High" },
            { name: "Networking", requiredLevel: 90, importance: "High" },
            { name: "TCP/IP", requiredLevel: 85, importance: "High" },
            { name: "Linux", requiredLevel: 75, importance: "Medium" },
            { name: "Network Security", requiredLevel: 80, importance: "High" },
            { name: "Troubleshooting", requiredLevel: 85, importance: "High" },
            { name: "Communication", requiredLevel: 70, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is a computer network?",
            "Explain the OSI model.",
            "What is the difference between TCP and UDP?",
            "What is an IP address?",
            "What is the purpose of DNS?"
        ]
    },

    // 16. BLOCKCHAIN DEVELOPER
    {
        id: 16,
        name: "Blockchain Developer",
        description: "Develops decentralized applications and blockchain-based software systems.",
        category: "Emerging Technologies",
        skills: [
            { name: "JavaScript", requiredLevel: 80, importance: "High" },
            { name: "Solidity", requiredLevel: 85, importance: "High" },
            { name: "Programming", requiredLevel: 85, importance: "High" },
            { name: "Cryptography", requiredLevel: 80, importance: "High" },
            { name: "Data Structures", requiredLevel: 75, importance: "Medium" },
            { name: "Smart Contracts", requiredLevel: 85, importance: "High" },
            { name: "Database", requiredLevel: 70, importance: "Medium" }
        ],
        interviewQuestions: [
            "What is blockchain technology?",
            "What is a smart contract?",
            "What is decentralization?",
            "What is Solidity?",
            "How does blockchain maintain data integrity?"
        ]
    },

    // 17. QA AUTOMATION ENGINEER
    {
        id: 17,
        name: "QA Automation Engineer",
        description: "Develops automated tests to verify software quality and reliability.",
        category: "Software Engineering",
        skills: [
            { name: "Java", requiredLevel: 80, importance: "High" },
            { name: "Python", requiredLevel: 75, importance: "High" },
            { name: "Software Testing", requiredLevel: 90, importance: "High" },
            { name: "Selenium", requiredLevel: 85, importance: "High" },
            { name: "API Testing", requiredLevel: 80, importance: "High" },
            { name: "SQL", requiredLevel: 70, importance: "Medium" },
            { name: "Problem Solving", requiredLevel: 80, importance: "High" }
        ],
        interviewQuestions: [
            "What is software testing?",
            "What is the difference between manual and automation testing?",
            "What is Selenium?",
            "What is an API test?",
            "What is the software testing life cycle?"
        ]
    }

];

module.exports = careers;