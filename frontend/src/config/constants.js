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
      url: "https://www.columbia.edu",
      points: [
        "CS & Econ-Math double major, 4.0 GPA, sleep sold separately",
        "TA for discrete math (twice), artificial intelligence (twice), and machine learning (once). sorry about the problem sets",
      ],
    },
    {
      title: "SDE Intern",
      company_name: "Amazon Web Services",
      icon: aws,
      iconBg: "#383E56",
      date: "May 2025 - August 2025",
      url: "https://aws.amazon.com/marketplace",
      points: [
        "built a ticketing agent for AWS Marketplace that cut on-call resolution time by 80%",
        "ate a frankly concerning number of bananas :)",
      ],
    },
    {
      title: "Student Researcher",
      company_name: "Columbia Business School",
      icon: business,
      iconBg: "#383E56",
      date: "January 2025 - Present",
      url: "/research",
      points: [
        "benchmarking whether LLM agents actually learn from experience (BELA, Seq@K, and friends)",
        "the full saga lives on the research page",
      ],
    },
    {
      title: "Student Researcher",
      company_name: "AlQuraishi Lab @ CUIMC",
      icon: bio,
      iconBg: "#383E56",
      date: "November 2024 - 2025",
      url: "https://systemsbiology.columbia.edu/faculty/mohammed-alquraishi",
      points: [
        "trained sparse autoencoders to pull DNA language models out of superposition",
        "steered what they generate, one feature at a time",
      ],
    },
    {
      title: "Student",
      company_name: "Sir Winston Churchill High School",
      icon: churchill,
      iconBg: "#383E56",
      date: "Sept 2020 - June 2023",
      points: [
        "honors with distinction & full IB diploma (41/45)",
        "1st in the province, 3rd in Canada at the Canadian Chemistry Competition",
      ],
    },
    {
      title: "Student Researcher",
      company_name: "Summer Science Program",
      icon: ssp,
      iconBg: "#383E56",
      date: "June 2022 - July 2022",
      url: "https://summerscience.org",
      points: [
        "vector calculus, Python, and astrophysics to chase an asteroid across the summer sky",
        "also caught exoplanet Qatar-1b mid-transit, for fun",
      ],
    },
  ];
  
  const projects = [
    {
      name: "Pedestrian Safety System",
      description:
        "An app that watches an intersection, runs Kalman filters, and warns your phone before a car finds you. UWB localization, because GPS's ±5 meters could never (we got ±10 cm).",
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
        "A decade of collecting little cardboard rectangles, and the memories taped to each one. Scroll the showcase :)",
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