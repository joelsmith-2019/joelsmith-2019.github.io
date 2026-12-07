export interface TimelineEntry {
    title: string;
    role: string;
    description: string;
    startDate?: string;
    endDate?: string;
    logo?: string;
    points?: string[];
    skills?: string[];
    website?: string;
}

export interface Timeline {
    id: string;
    title: string;
    entries: readonly TimelineEntry[];
}

const positions: TimelineEntry[] = [
    {
        startDate: "May 2025",
        endDate: "Present",
        title: "Ondo Finance",
        logo: "images/organizations/ondo.png",
        description: "I’m a software engineer at Ondo Finance, where our team builds infrastructure for bringing real-world financial assets onchain.",
        role: "Software Engineer",
        website: "https://ondo.finance",
    },
    {
        startDate: "March 2024",
        endDate: "May 2025",
        title: "Strangelove",
        logo: "images/organizations/strangelove.png",
        description: "Strangelove was a blockchain development firm, lab, and validator in the Cosmos ecosystem. I joined Ondo Finance when it acquired Strangelove in May 2025.",
        role: "Software Engineer",
        points: [
            "Reduced third-party API calls for one of our client services by 90% within 5 weeks of joining the team, significantly lowering runtime costs and enhancing performance",
            "Standardized CI/CD pipelines across all projects, simplifying setup and maintenance processes",
            "Performed Cosmos chain upgrades and maintenance, ensuring clients have access to the latest features and enhanced security",
        ],
        skills: ["Golang", "Cosmos SDK", "Protobuf", "Git", "GitHub", "Docker", "CI/CD"],
        website: "https://strange.love",
    },
    {
        startDate: "August 2023",
        endDate: "March 2024",
        title: "Juno Network",
        logo: "images/organizations/juno.png",
        description: "A decentralized, open-source, and community-driven blockchain network.",
        role: "Software Developer",
        points: [
            "Built the permissionless clock module so developers can register CosmWasm contracts to run at the end of each block",
            "Innovated by introducing unique, developer-friendly blockchain features to entice more users to the chain, improving both the developer’s and client’s experience",
            "Acquired new skills including Golang, Cosmos SDK, Rust, CosmWasm (smart contracts), and Protobuf, showing an ability to pick up new skills and apply them quickly and effectively",
            "Documented my learning journey by accumulating and supplying resources for future Juno developers, reducing their onboarding time dramatically"
        ],
        skills: ["Golang", "Cosmos SDK", "Rust", "CosmWasm", "Protobuf", "Git", "GitHub", "Docker", "CI/CD"],
        website: "https://junonetwork.io/",
    },
    {
        startDate: "May 2023",
        endDate: "March 2024",
        title: "American Airlines",
        logo: "images/organizations/american-airlines.png",
        description: "A leading international airline company.",
        role: "Software Developer",
        points: [
            "Managed and maintained critical backend services for our chatbot, significantly reducing customer response times and enhancing overall satisfaction",
            "Improved our in-house automated testing suite for mobile devices and created comprehensive documentation for future developers, reducing onboarding time by 50%",
            "Contributed to the planning and execution of new features, showing an ability to engage in the entire software development lifecycle",
            "Played a key role in the Agile development processes, actively participating in sprint planning, daily stand-ups, and sprint reviews"
        ],
        skills: ["Java", "Spring Boot", "JUnit", "Mockito", "Appium", "Cucumber", "Git", "ADO", "Docker", "CI/CD", "Agile"],
        website: "https://www.aa.com/",
    },
    {
        startDate: "October 2021",
        endDate: "October 2022",
        title: "Craft Economy",
        description: "A cryptocurrency company which integrated blockchain technology within Minecraft servers.",
        role: "Software Developer",
        points: [
            "Developed and maintained 14 plugins from concept to completion, showcasing an ability to create effective solutions for complex problems",
            "Performed code reviews for the geographically dispersed team, improving both code quality and efficiency",
            "Designed and implemented analytical software for tracking player interactions during multiple alpha-testing sessions with stakeholders and early supporters, providing valuable insights for future improvements",
            "Utilized Java, MongoDB, Redis, Git/GitLab and Python to integrate cryptocurrency into Minecraft"
        ],
        skills: ["Java", "Maven", "MongoDB", "Redis", "Git", "GitLab", "Python", "Blockchains"],
    },
    {
        startDate: "December 2017",
        endDate: "December 2019",
        title: "Joel's Enterprises, LLC",
        description: "A small business which ran Minecraft servers and sold plugin development services.",
        role: "Owner",
        points: [
            "Created a small, for-profit business running Minecraft servers and selling modifications, serving thousands of customers",
            "Led a small team of geographically distributed staff members, providing guidance and oversight to ensure effective operation of the company",
            "Managed advertisement campaigns and partnerships with influencers, driving increased traffic and revenue"
        ],
        skills: ["Java", "Maven", "MySQL", "Redis", "Linux"],
    }
];

const projects: TimelineEntry[] = [
    {
        startDate: "April 2023",
        endDate: "May 2023",
        title: "Jordle",
        logo: "images/jordle.svg",
        description: "An open-source word game inspired by Wordle.",
        role: "Developer",
        points: [
            "Developed and launched Jordle, an innovative word game application that builds upon the popular Wordle concept",
            "Introduced diverse game modes such as daily challenges, unlimited play, custom games, and a build-your-own feature for users to create and share their custom games",
            "Leveraged multiple backend APIs to facilitate word validation, emphasizing a strong understanding of API integration and data validation processes",
            "Demonstrated proficiency in designing responsive user interfaces by implementing adaptive layouts for Jordle, ensuring optimal user experience across various device types and screen sizes"
        ],
        skills: ["JavaScript", "TypeScript", "React", "Git", "GitHub", "CI/CD"],
        website: "https://jordle.joelsmith.io",
    },
    {
        startDate: "September 2022",
        endDate: "April 2023",
        title: "Senior Capstone Project",
        description: "An online auction application utilizing microservice architecture.",
        role: "Developer",
        points: [
            "Developed an online auction application using a microservice architecture",
            "Deployed the application on AWS and used Dapr for service communication and state storage",
            "Built backend APIs and a frontend using Java, Spring Boot, Rust, TypeScript, Express, and Angular",
            "Managed code in GitHub and tracked work in Jira"
        ],
        skills: ["Java", "Spring Boot", "Rust", "JavaScript", "TypeScript", "Express", "Angular", "PostgreSQL", "MongoDB", "Dapr", "Docker", "Kubernetes", "Jira", "AWS"],
    },
    {
        startDate: "July 2020",
        endDate: "August 2021",
        title: "Minecraft Minigame Project",
        description: "A Minecraft minigame network based on Call of Duty’s Infection game mode.",
        role: "Developer",
        points: [
            "Developed a Minecraft minigame network from conception to production, using Java, SQL, and a bare-metal Linux machine",
            "Coordinated with a team of engineers using Git and GitHub to track issues, pull requests, and features",
            "Configured and maintained a Linux machine for hosting game services and server panels, ensuring a seamless administrative experience",
            "Organized and hosted beta testing events to gather feedback and fine-tune the minigame interactions, providing an optimal gaming experience"
        ],
        skills: ["Java", "Maven", "MySQL", "Redis", "Linux"],
    }
];

export const timelines: readonly Timeline[] = [
    { id: 'experience', title: 'Experience', entries: positions },
    { id: 'projects', title: 'Projects', entries: projects },
];
