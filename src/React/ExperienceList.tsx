import { useState } from "react";

const ExperienceIcons = {
  "Software Developer - AI/ML Intern": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-cpu text-[var(--sec)] flex-shrink-0"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
  ),
  "Data Science Intern": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-bar-chart-3 text-[var(--sec)] flex-shrink-0"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>
  ),
};

const ExperienceList = () => {
  const [openItem, setOpenItem] = useState<string | null>("Software Developer - AI/ML Intern");

  const experiences = [
    {
      role: "Software Developer - AI/ML Intern",
      company: "Sun Fibo Technology Pvt. Ltd., Pune (May 2026 - Nov 2026)",
      bullets: [
        "Built a Python MCP server with 154 CAD tools, linking AI assistants to Siemens NX",
        "Engineered 4 AI-in-CAD pipelines: Text, Image, OBJ and STEP to CAD",
      ],
    },
    {
      role: "Data Science Intern",
      company: "CGPI Software Pvt. Ltd., Pune (Feb 2026 - May 2026)",
      bullets: [
        "Visualized data using Python, Matplotlib, Power BI, Tableau and Excel",
        "Contributed to data analysis, preprocessing and visualization",
      ],
    },
  ];

  const toggleItem = (role: string) => {
    setOpenItem(openItem === role ? null : role);
  };

  return (
    <div className="text-left pt-3 md:pt-9">
      <h3 className="text-[var(--white)] text-3xl md:text-4xl font-semibold md:mb-6">
        Experience
      </h3>
      <ul className="space-y-4 mt-4 text-lg">
        {experiences.map((exp) => (
          <li key={exp.role} className="w-full">
            <div
              onClick={() => toggleItem(exp.role)}
              className="md:w-[420px] w-full bg-[#1414149c] rounded-2xl text-left hover:bg-opacity-80 transition-all border border-[var(--white-icon-tr)] cursor-pointer overflow-hidden"
            >
              <div className="flex items-center gap-3 p-4">
                {ExperienceIcons[exp.role as keyof typeof ExperienceIcons]}
                <div className="flex items-center gap-2 flex-grow justify-between min-w-0">
                  <div className="min-w-0 overflow-hidden">
                    <span className="block truncate text-[var(--white)] text-lg font-medium">
                      {exp.role}
                    </span>
                    <span className="block truncate text-[var(--white-icon)] text-xs">
                      {exp.company}
                    </span>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`w-6 h-6 text-[var(--white)] transform transition-transform flex-shrink-0 ${
                      openItem === exp.role ? "rotate-180" : ""
                    }`}
                  >
                    <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"></path>
                  </svg>
                </div>
              </div>

              <div
                className={`transition-all duration-300 px-4 ${
                  openItem === exp.role
                    ? "max-h-[500px] pb-4 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-2 text-[var(--white-icon)] text-sm">
                  {exp.bullets.map((bullet, index) => (
                    <div key={index} className="flex items-start">
                      <span className="pl-1">•</span>
                      <li className="pl-3">{bullet}</li>
                    </div>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceList;
