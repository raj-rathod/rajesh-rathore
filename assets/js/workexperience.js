const workexperiences = [
      {
           position: 'Senior Software Engineer',
           companyNameAndLoaction: 'Wipro | Noida | India',
           url: 'https://www.wipro.com/',
           startDate: 'May 2026',
           endDate: 'Present',
           description: 'Architected and optimized secure financial modules within a high-throughput microservices ecosystem, supporting 10K+ concurrent user interactions. Strengthened enterprise application security by implementing Spring Security frameworks and robust access-control mechanisms across open-banking APIs, ensuring regulatory compliance and preventing unauthorized access. Improved dashboard performance by reducing initial-load latency by 35% through modular Angular architecture, RxJS-based asynchronous state management, and optimized RESTful API integrations.',
           skills: ['Java', 'Spring Boot', 'Microservices', 'Apache Kafka', 'PostgreSQL','MongoDB', 'REST Api', 'TypeScript', 'JavaScript','Node.JS', 'Angular'],

      },
      {
               position: 'Software Engineer',
               companyNameAndLoaction: 'Catalyst IT | Remote | India',
               url: 'https://catalystinfotechs.com/',
               startDate: 'December 2025',
               endDate: 'April 2026',
               description: 'Engineered an asynchronous document generation engine using Java, Spring Boot, and iText to support 30+ legal certificate templates and automate the generation of 50K+ trade documents daily. Enhanced application security by implementing HTML sanitization pipelines to mitigate cross-site scripting (XSS) vulnerabilities and developing structured frontend components using Tailwind CSS. Collaborated with global product management teams to translate business requirements into technical specifications, establish consistent API contracts, and streamline integration testing processes.',
               skills: ['Java','PostgreSQL','Microservices','Kafka','REST Api','Angular', 'TypeScript', 'JavaScript','Node.JS'],

      },
    {
        position: 'Full Stack Developer',
        companyNameAndLoaction: 'Stylework | Gurgaon | India',
        url: 'https://www.stylework.city/',
        startDate: 'March 2021',
        endDate: 'December 2025',
        description: 'Developed and optimized enterprise web applications using Java, Spring Boot, and Angular, increasing B2C consumer bookings and product sales by 15% through frontend architecture improvements and role-based access control (RBAC). Improved service reliability by implementing fault-tolerant microservices patterns using Resilience4j, including Circuit Breaker, Bulkhead, and Retry, alongside API Gateway fallbacks. Designed an enterprise HRMS integration framework for asynchronous employee data synchronization and developed a Savings Calculator engine with optimized database schemas for real-time inventory and financial analytics. Automated marketing lead management through custom webhooks and serverless workflows integrating n8n with Zoho CRM, ensuring reliable telemetry data capture.',
        skills: ['Java','Spring Boot', 'Microservices', 'MongoDB', 'PostgreSQL', 'REST Api','LoopBack4','Node.JS','Angular', 'TypeScript', 'JavaScript', 'Bootstrap | Tailwind', 'Html', 'CSS | SCSS', 'SSR | SEO'],

    }
]

const setWorkexperienceData = () => {
    const workexperienceElement = document.getElementById('workexperience');
    const experienceCards = workexperiences.map((workexperience, index) => {
        const skillsHtml = workexperience.skills.map((skill) =>
            `<span class="experience-skill">${skill}</span>`
        ).join('');
        const currentRole = workexperience.endDate === 'Present';

        return `
            <article class="experience-card-container">
                <span class="experience-timeline-marker${currentRole ? ' is-current' : ''}" aria-hidden="true"></span>
                <div class="experience-card-topline">
                    <span class="experience-index">${String(index + 1).padStart(2, '0')}</span>
                    <span class="experience-dates">${workexperience.startDate} <span aria-hidden="true">—</span> ${workexperience.endDate}</span>
                </div>
                <h4 class="experience-position">${workexperience.position}</h4>
                <a class="experience-company" href="${workexperience.url}" target="_blank" rel="noopener noreferrer">
                    ${workexperience.companyNameAndLoaction}
                    <span class="experience-link-arrow" aria-hidden="true">↗</span>
                </a>
                <p class="experience-description">${workexperience.description}</p>
                <div class="experience-skills" aria-label="Skills used">
                    ${skillsHtml}
                </div>
            </article>
        `;
    }).join('');

    workexperienceElement.innerHTML = `
        <div class="experience-timeline">${experienceCards}</div>
        <div class="experience-resume">
            <span>Want the full story?</span>
            <button class="experience-resume-button" type="button" onclick="getResume()">
                View resume <span aria-hidden="true">↗</span>
            </button>
        </div>
    `;
}
setWorkexperienceData();
