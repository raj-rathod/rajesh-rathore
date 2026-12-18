const projects = [
    {
        title:'DSA Visualization',
        description:'DSA Visualization is a project on data structures and algorithms. In this project all points of data structures and algorithms like as working approach, properties, operations, applications, advantages and disadvantages are well explained and visualize the operations for better understanding',
        url:'https://raj-rathod.github.io/DSA-visualisation-in-angular/',
        image:'assets/images/dsa-project.png',
        startDate:'January 2022',
        endDate:'Inprogress',
        tags:['Angular', 'TypeScript', 'PWA','DSA','Github','Github Actions']
    },
    {
        title:'DSA NPM package',
        description:'The provided package is a comprehensive library developed for the functionality of data structures and algorithms. It includes a wide range of standard algorithms that are commonly used in computer science and programming.',
        url:'https://www.npmjs.com/package/@raj-rathod/dsa-methods',
        image:'assets/images/dsa-npm-project.png',
        startDate:'January 2022',
        endDate:'Inprogress',
        tags:['NPM Package', 'TypeScript','DSA','Github']
    },

     {
        title:'The Custom Calendar',
        description:'The Custom Calendar project is meticulously crafted without reliance on third-party libraries or external APIs. This standalone calendar offers a wide array of features to make your calendar experience different. One of its standout features is the robust search, which allows users to find the day of the week for any specific date',
        url:'https://raj-rathod.github.io/Calendar_without_Third_Party_api/',
        image:'assets/images/calendar-project.png',
        startDate:'December 2021',
        endDate:'January 2022',
        tags:['Angular', 'TypeScript','Number Theory','Github','Github Actions']
    },

]

const setProjectData = () => {
    const projectsElements = document.getElementById('projects');
    projectsElements.innerHTML = projects.map((project, index) => {
        const tags = project.tags.map((tag) =>
            `<span class="project-tag">${tag}</span>`
        ).join('');
        const inProgress = project.endDate === 'Inprogress';

        return `
            <article class="col-12 col-md-6 col-lg-4 project-column">
                <div class="project-card">
                    <a class="project-image-link" href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title}">
                        <img src="${project.image}" class="project-image" alt="${project.title}">
                        <span class="project-image-action" aria-hidden="true">View project ↗</span>
                    </a>
                    <div class="project-card-body">
                        <div class="project-card-meta">
                            <span class="project-number">${String(index + 1).padStart(2, '0')}</span>
                            ${inProgress ? '<span class="project-status"><span aria-hidden="true"></span> In progress</span>' : ''}
                        </div>
                        <h4 class="project-title">
                            <a href="${project.url}" target="_blank" rel="noopener noreferrer">
                                ${project.title}<span aria-hidden="true"> ↗</span>
                            </a>
                        </h4>
                        <p class="project-dates">${project.startDate} <span aria-hidden="true">—</span> ${project.endDate}</p>
                        <p class="project-description">${project.description}</p>
                        <div class="project-tags" aria-label="Project technologies">
                            ${tags}
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

setProjectData();