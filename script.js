

const milestones = [
  {
    name: "Z3 Computer",
    year: 1941,
    description: "The Z3, created by Konrad Zuse, was the world's first programmable digital computer. It replaced mechanical calculators by using electromechanical relays.",
    impact: "The Z3 introduced the concept of programmability in computing. Unlike mechanical calculators, it could be reprogrammed to perform different tasks, laying the foundation for modern general-purpose computers."
  },
  {
    name: "ENIAC",
    year: 1945,
    description: "The ENIAC was the first general-purpose electronic digital computer. It replaced mechanical and relay-based systems.",
    impact: "ENIAC significantly increased computing speed, performing thousands of calculations per second. It paved the way for digital computing by demonstrating that electronics could outperform mechanical systems."
  },
  {
    name: "UNIVAC I",
    year: 1951,
    description: "The UNIVAC I was the first commercial computer sold in the United States. It replaced manual calculation and punch-card tabulators.",
    impact: "UNIVAC I brought computing into business and government applications. It showed that computers could be reliable commercial tools, accelerating adoption beyond scientific use."
  },
  {
    name: "Transistor",
    year: 1947,
    description: "The transistor, developed at Bell Labs, replaced bulky vacuum tubes in computers.",
    impact: "Transistors improved reliability, reduced heat, and enabled much smaller devices compared to vacuum tubes. This breakthrough led directly to smaller, faster, and more energy-efficient computers."
  },
  {
    name: "Integrated Circuit (IC)",
    year: 1958,
    description: "The integrated circuit combined multiple transistors on a single chip. It replaced discrete transistor circuits.",
    impact: "ICs greatly increased circuit density and reduced size and cost. They allowed for more powerful and compact computers, enabling the rise of minicomputers and later microprocessors."
  },
  {
    name: "ARPANET",
    year: 1969,
    description: "ARPANET was the first operational packet-switching network and a precursor to the internet.",
    impact: "ARPANET enabled resource sharing among distant computers and introduced networking protocols. It laid the groundwork for the global internet, transforming communication and data exchange."
  },
  {
    name: "Email",
    year: 1971,
    description: "Email was first implemented by Ray Tomlinson on ARPANET, replacing traditional mail for digital communication.",
    impact: "Email revolutionized communication by allowing instant message delivery across connected systems. It became one of the earliest and most important applications of computer networking."
  },
  {
    name: "Microprocessor",
    year: 1971,
    description: "The Intel 4004 was the first commercially available microprocessor. It replaced multiple ICs with a single chip CPU.",
    impact: "The microprocessor condensed CPU functions onto a single chip, dramatically reducing cost and size. This innovation made personal computers and embedded systems possible."
  },
  {
    name: "Personal Computer (PC)",
    year: 1977,
    description: "The Apple II and other early PCs brought computing into homes and small businesses. They replaced reliance on large mainframes.",
    impact: "PCs democratized computing access, enabling individuals and small companies to use computers. They shifted computing from centralized institutions to everyday users."
  },
  {
    name: "Graphical User Interface (GUI) & Mouse",
    year: 1983,
    description: "The Apple Lisa popularized the GUI and mouse. It replaced text-only command interfaces.",
    impact: "GUIs made computers more user-friendly and accessible to non-technical users. The mouse-driven interface improved productivity and usability, accelerating adoption of personal computers."
  },
  {
    name: "Ethernet",
    year: 1983,
    description: "Ethernet became the standard for local area networks. It replaced slower and less scalable networking methods.",
    impact: "Ethernet enabled fast, reliable communication between computers in offices and campuses. This standardization fueled the growth of networked computing environments."
  },
  {
    name: "TCP/IP & Internet",
    year: 1983,
    description: "TCP/IP became the standard networking protocol for ARPANET, creating the modern internet.",
    impact: "The adoption of TCP/IP allowed diverse networks to interconnect seamlessly. It created the foundation for global connectivity and the rapid expansion of the internet."
  },
  {
    name: "World Wide Web Proposal",
    year: 1989,
    description: "Tim Berners-Lee proposed the World Wide Web as a system for linking documents over the internet.",
    impact: "The WWW transformed the internet into a user-friendly information space. It democratized access to knowledge, revolutionizing communication, commerce, and media."
  },
  {
    name: "World Wide Web (Public)",
    year: 1991,
    description: "The first website was launched, making the World Wide Web accessible to the public.",
    impact: "By providing a standardized way to publish and access documents, the WWW fueled explosive growth of online content and services. It made the internet a mass medium."
  },
  {
    name: "Linux",
    year: 1991,
    description: "Linux was introduced by Linus Torvalds as a free, open-source operating system. It replaced proprietary-only OS options.",
    impact: "Linux enabled widespread access to a robust OS without licensing fees. It powered servers, embedded devices, and became the foundation for Android, shaping modern computing."
  },
  {
    name: "Smartphone",
    year: 2007,
    description: "The iPhone popularized the modern smartphone. It replaced feature phones by combining communication, apps, and internet.",
    impact: "Smartphones transformed computers into pocket-sized devices. They revolutionized how people access the internet, communicate, and use software in daily life."
  },
  {
    name: "Cloud Computing (AWS)",
    year: 2006,
    description: "Amazon Web Services introduced cloud infrastructure services. It replaced reliance on local servers.",
    impact: "Cloud computing allowed scalable, on-demand access to computing resources. It lowered entry barriers for startups and enabled global-scale applications."
  },
  {
    name: "AI Breakthroughs",
    year: 2016,
    description: "DeepMind's AlphaGo defeated a world champion, showcasing deep learning's power. It replaced traditional rule-based AI approaches.",
    impact: "Deep learning enabled computers to perform tasks once thought impossible, such as image recognition and natural language processing. AI breakthroughs are now transforming industries from healthcare to finance."
  }
];


function renderMilestones(list) {
  const container = document.getElementById("milestonesContainer");
  container.innerHTML = "";
  list.forEach((m, index) => {
    const card = document.createElement("div");
    card.className = "col-md-4";
    card.innerHTML = `
      <div class="card h-100 shadow-sm" data-index="${index}" data-bs-toggle="modal" data-bs-target="#milestoneModal">
        <div class="card-body">
          <h5 class="card-title">${m.name}</h5>
          <h6 class="card-subtitle mb-2 text-muted">${m.year}</h6>
          <p class="card-text">${m.description}</p>
        </div>
      </div>`;
    container.appendChild(card);
  });
}

function attachCardListeners(list) {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      const index = card.getAttribute("data-index");
      const m = list[index];
      document.getElementById("modalTitle").textContent = m.name;
      document.getElementById("modalYear").textContent = m.year;
      document.getElementById("modalDescription").textContent = m.description;
      document.getElementById("modalImpact").textContent = m.impact;
    });
  });
}

function updateDisplay() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const sort = document.getElementById("sortSelect").value;
  let filtered = milestones.filter(m =>
    m.name.toLowerCase().includes(search) ||
    m.description.toLowerCase().includes(search) ||
    String(m.year).includes(search)
  );
  filtered.sort((a,b) => sort === "asc" ? a.year - b.year : b.year - a.year);
  renderMilestones(filtered);
  attachCardListeners(filtered);
}

document.getElementById("searchInput").addEventListener("input", updateDisplay);
document.getElementById("sortSelect").addEventListener("change", updateDisplay);

updateDisplay();
