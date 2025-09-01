const EVENTS = [
  {
    id: 1,
    name: "TechFest 2025",
    date: "2025-09-15",
    time: "10:00 AM — 6:00 PM",
    venue: "San Francisco Convention Center",
    city: "San Francisco",
    country: "USA",
    short: "Annual technology festival featuring startups, AI talks, and networking.",
    image: "/download (20).jpg",
    description:
      "TechFest 2025 is the ultimate celebration of innovation and technology. "
      + "Join thousands of developers, entrepreneurs, and tech enthusiasts for a day packed with keynote speeches from global leaders, "
      + "live product demos from breakthrough startups, and interactive workshops on AI, cloud, and emerging technologies. "
      + "The festival also offers dedicated networking zones, panel discussions on the future of tech, and pitch competitions that could change the startup landscape forever. "
      + "Whether you’re looking to learn, collaborate, or showcase your ideas, TechFest 2025 is the place to be.",
  },
  {
    id: 2,
    name: "Design Days Karachi",
    date: "2025-10-05",
    time: "11:00 AM — 5:00 PM",
    venue: "Expo Centre Karachi",
    city: "Karachi",
    country: "Pakistan",
    short: "Panels, portfolio reviews, and UI/UX showcases.",
    image: "/download (22).jpg",
    description:
      "Design Days Karachi is a creative hub where designers, front-end developers, and digital artists come together to share ideas and push boundaries. "
      + "Expect hands-on workshops on UI/UX trends, live portfolio review sessions with industry experts, and exhibitions showcasing the latest in design innovation. "
      + "The event also features panel discussions on design systems, accessibility, and the future of human-centered design. "
      + "It’s not just an event—it’s an opportunity to connect with like-minded creatives, get inspired, and elevate your design game.",
  },
  {
    id: 3,
    name: "Startup Pitch Arena",
    date: "2025-10-18",
    time: "2:00 PM — 7:00 PM",
    venue: "Lahore Knowledge Park",
    city: "Lahore",
    country: "Pakistan",
    short: "10 startups. 5 judges. 1 winner.",
    image: "/download23.jpg",
    description:
      "Startup Pitch Arena is where bold ideas meet the people who can make them reality. "
      + "Watch 10 of the most promising startups pitch their products and visions to a panel of seasoned investors, mentors, and tech leaders. "
      + "The stakes are high—only one will emerge as the winner and secure mentorship, funding, and global visibility. "
      + "Alongside the pitches, attendees will have the chance to participate in mentorship circles, networking sessions, and investor meet-and-greets. "
      + "If you’re a founder, an aspiring entrepreneur, or simply someone passionate about innovation, this arena is where you’ll witness the next big thing in tech.",
  },
  {
    id: 4,
    name: "AI Bootcamp Weekend",
    date: "2025-11-01",
    time: "9:00 AM — 4:00 PM",
    venue: "NED University",
    city: "Karachi",
    country: "Pakistan",
    short: "Hands-on sessions on GenAI and MLOps.",
    image: "/AI Chatbot Development.jpg",
    description:
      "AI Bootcamp Weekend is a two-day deep dive into the world of Artificial Intelligence and Machine Learning. "
      + "Led by industry experts and researchers, participants will explore generative AI, large language models, and MLOps practices through immersive coding labs and real-world projects. "
      + "From prompt engineering to deploying scalable AI apps, every session is designed to equip you with practical skills and insights. "
      + "Beyond technical training, the bootcamp fosters collaboration with peers, live case study discussions, and networking with professionals driving the AI revolution. "
      + "Perfect for students, developers, and innovators who want to sharpen their AI edge.",
  },
  {
    id: 5,
    name: "Blockchain & Web3 Summit",
    date: "2025-12-05",
    time: "9:00 AM — 7:00 PM",
    venue: "Expo Center",
    city: "Dubai",
    country: "UAE",
    short: "Dive into the future of decentralized apps, NFTs, and blockchain innovations.",
    image: "/web3.jpg",
    description:
      "Step into the future at the Blockchain & Web3 Summit 2025 — a premier global gathering of innovators, developers, and entrepreneurs. "
      + "From decentralized finance (DeFi) and smart contracts to NFT marketplaces and next-gen dApps, this summit showcases how Web3 is reshaping industries. "
      + "Expect keynote sessions from global blockchain leaders, panel discussions with investors and pioneers, and exclusive product launches. "
      + "Attendees will also gain hands-on experience through coding workshops, live demos, and networking lounges designed to connect creators, startups, and tech visionaries. "
      + "Whether you’re a developer, investor, or enthusiast, this summit is your gateway into the decentralized digital revolution.",
  },
  {
    id: 6,
    name: "Cybersecurity World Forum",
    date: "2026-01-20",
    time: "10:00 AM — 5:00 PM",
    venue: "Cyber Hub Arena",
    city: "Singapore",
    country: "Singapore",
    short: "Defending the digital frontier.",
    image: "/cyber.jpg",
    description:
      "The Cybersecurity World Forum 2026 brings together ethical hackers, CISOs, and global leaders to address the challenges of securing our digital world. "
      + "With live hacking demos, panel discussions on zero-trust architecture, and workshops on cloud security, this forum is a must for anyone invested in safeguarding the internet. "
      + "Network with cybersecurity firms, government agencies, and innovators shaping the future of digital defense.",
  },
  {
    id: 7,
    name: "Global Gaming Expo",
    date: "2026-02-15",
    time: "12:00 PM — 8:00 PM",
    venue: "Tokyo Big Sight",
    city: "Tokyo",
    country: "Japan",
    short: "The world’s biggest gaming celebration.",
    image: "/gaming.jpg",
    description:
      "Global Gaming Expo 2026 is the ultimate playground for gamers, developers, and streamers. "
      + "From exclusive game launches and VR showcases to esports tournaments and cosplay competitions, this event has it all. "
      + "Industry legends will discuss the future of gaming, while indie developers showcase the next generation of creative titles.",
  },
  {
    id: 8,
    name: "HealthTech Innovation Summit",
    date: "2026-03-10",
    time: "9:00 AM — 6:00 PM",
    venue: "World Trade Center",
    city: "New York",
    country: "USA",
    short: "Where healthcare meets technology.",
    image: "/healthtech.jpg",
    description:
      "The HealthTech Innovation Summit 2026 unites doctors, startups, and investors to explore how technology is transforming healthcare. "
      + "Topics include AI in diagnostics, telemedicine, digital therapeutics, and wearable health devices. "
      + "Attendees will gain insights into cutting-edge innovations improving patient care and reshaping the healthcare industry.",
  },
];

export default EVENTS;
