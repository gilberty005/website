  import columbia from "../assets/columbia.png"
  import ssp from "../assets/ssp.png"
  import churchill from "../assets/churchill.png"
  import uwb from "../assets/uwb.png"
  import pokemon1 from "../assets/pokemon1.png"
  import bio from "../assets/8396911.png"
  import business from "../assets/bus.png"
  import aws from "../assets/aws.png"
  
  const experiences = [
    {
      title: "Student",
      company_name: "Columbia University",
      icon: columbia,
      iconBg: "#383E56",
      date: "Sept 2023 - Present",
      category: "education",
      points: [
        "GPA: 4.0/4.0",
        "B.A. in CS & Econ-Math (Double Major)",
        "Relevant coursework: Theortical Foundations of LLMs, Unsupervised Learning, NLP, ML, AI",
        "TA for Discrete Mathematics (x2) and ML (x1)"
      ],
    },
    {
      title: "SDE Intern",
      company_name: "Amazon Web Services",
      icon: aws,
      iconBg: "#383E56",
      date: "May 2025 - August 2025",
      category: "professional",
      points: [
        "Intern for the AWS Marketplace Procurement Team",
        "Developed an automated ticketing agent to reduce burden of incoming on-call tickets, reducing on-call resolution time by 80%",
        "Ate a lot of bananas :)"
      ],
    },
    {
      title: "Student Researcher",
      company_name: "Columbia Business School",
      icon: business,
      iconBg: "#383E56",
      date: "Janurary 2025 - Present",
      category: "research",
      points: [
        "Developed benchmark for evaluating in-context experiential learning in LLM-based agents via repeated product-recommendation dialogues",
        "Working on web based, non-textual version of this benchmark",
        "Working on evaluation framework for LLM-based agents in fantasy sports (yay hockey!), assessing decision-making under uncertainty and across deeply interconnected events",
      ],
    },
    {
      title: "Student Researcher",
      company_name: "AlQuraishi Lab @ CUIMC",
      icon: bio,
      iconBg: "#383E56",
      date: "November 2024 - Present",
      category: "research",
      points: [
        "Working on implementing and training sparse autoencoders (SAEs) and their variations to address superposition in genomic language models",
        "Exploring feature-level steering methods to control generative behaviour of genomic language models, enabling targeted manipulation of outputs"
        ],
    },
    {
      title: "Student",
      company_name: "Sir Winston Churchill High School",
      icon: churchill,
      iconBg: "#383E56",
      date: "Sept 2020 - June 2023",
      category: "education",
      points: [
        "Honors with Distinction & Full IB Diploma (41/45)",
        "1st provincially and 3rd nationally at the Canadian Chemistry Competition "
      ],
    },
    {
      title: "Student Researcher",
      company_name: "Summer Science Program",
      icon: ssp,
      iconBg: "#383E56",
      date: "June 2022 - July 2022",
      category: "research",
      points: [
        "MIT/Caltech sponsored program employing vector calculus, Python programming, and astrophysics to detect and track asteroids",
        "Completed an extra project involving the transit method to detect exoplanet Qatar-1b",
      ],
    },
  ];
  
  const projects = [
    {
      name: "Pedestrian Safety System",
      description:
        "A Swift app that uses UWB and three anchors to triangulate a location, sending data via MQTT to check if a pedestrian is in a danger zone, defined by Kalman filtering of live camera data.",
      tags: [
        {
          name: "research",
          color: "orange-text-gradient",
        },
      ],
      image: uwb,
      source_code_link: "https://gilbertworld.com/#/pedestrian",
    },
  ];

  const blogs = [
    {
      name: "Pokemon: The Game of Life",
      description:
        "While perhaps this is not the conventional first blog post, I feel like I would be doing an injustice leaving out my collection and its journey from a recounting of my experiences. Scroll through the mini showcase of some of my favourite memories in Pokemon through the years :)",
      tags: [
        {
          name: "pokemon",
          color: "blue-text-gradient",
        },
        {
          name: "lifestyle",
          color: "green-text-gradient",
        },
      ],
      image: pokemon1,
      source_code_link: "https://gilbertworld.com/#/pokemon",
    },
  ];
  
  export { experiences, projects, blogs };