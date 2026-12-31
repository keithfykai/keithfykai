import { Timeline } from './Timeline';

const hobbies = [
    { icon: '🎱', title: 'Snooker', text: 'Former Snooker Captain at NTU Pioneer Hall. Mentored 8 members and led the team to Top 8 in the NTU Inter-Hall Games.' },
    { icon: '🇯🇵', title: 'Japanese Language', text: 'JLPT N3 certified. Enjoy learning Japanese language and culture in my free time.' },
    { icon: '✈️', title: 'Travel', text: 'Love exploring new places and cultures around the world, from the Arctic Circle in Svalbard to the streets of Stockholm.' },
    { icon: '💻', title: 'Tech Projects', text: 'Constantly building side projects to explore new technologies and solve real-world problems.' },
];

const work = [
    {
        place: 'DSTA, Singapore',
        period: 'Aug 2026 - Present',
        role: 'Engineer',
        details: [
            ['Role', 'System Administrator'],
            ['Technologies', 'Nutanix, Linux, Ansible, Infrastructure-as-Code'],
        ],
    },
    {
        place: 'Actxa, Singapore',
        period: 'Dec 2025 - May 2026',
        role: 'Software Engineer Intern',
        points: [
            'Developed production backend Gen-AI features using Retrieval-Augmented Generation (RAG) to generate personalized health insights across sleep, activity, and recovery domains.',
            'Integrated LLM APIs into Python services using LangChain, with data pipelines utilizing PostgreSQL and MongoDB databases.',
        ],
        details: [['Technologies', 'Python, CI/CD, OpenAI, Langchain, PostgreSQL, MongoDB, Typescript, Docker, Atlassian Suite Services']],
    },
    {
        place: 'DSTA, Singapore',
        period: 'May 2024 - Dec 2024',
        role: 'Cloud and Virtual Reality Software Development Intern',
        points: [
            'Conducted in-depth data collection and performance benchmarking for XR cloud gaming applications deployed on AWS, contributing to optimization decisions and latency reduction strategies.',
            'Utilized Python for analysis of large-scale experimental data collected across multiple testing environments. Narrowed down configuration of instance to achieve more than 50% increase in gaming performance.',
        ],
        details: [['Technologies', 'AWS EC2 & CloudWatch, Python, Swift, Xcode, Unity, C#']],
    },
    {
        place: 'Carro, Singapore',
        period: 'Nov 2021 - Mar 2022',
        role: 'Administrative Intern - Insurance and Operations Support',
        points: [
            'Assisted with database updates and validation of vehicle insurance records, ensuring 100% compliance with documentation standards.',
            'Supported process automation by identifying bottlenecks in manual data entry, contributing to a proposed digitization workflow.',
        ],
    },
];

const activities = [
    {
        place: 'NTU Pioneer Hall',
        period: 'Aug 2023 - May 2024',
        role: 'Snooker Captain',
        points: [
            'Spearheaded mentorship of 8 members to improve snooker skills through practice sessions over a 1-year period.',
            'Championed snooker club into achieving Top 8 in the NTU Inter-Hall Games.',
        ],
    },
];

const skills = [
    ['Programming & Software', 'TypeScript, Python, Swift, HTML, CSS, React.js, React Native, Node.js, APIs, Git'],
    ['Cloud & Deployment', 'AWS (EC2, CloudWatch, S3), GCP, Nutanix, Vercel, Docker, GitHub Actions, Firebase (Auth, Firestore)'],
    ['AI & Data', 'Hugging Face Inference API, Vector Databases, Data Analysis (Python/Pandas), SQL'],
    ['AI Tools', 'ChatGPT, Claude Code, Codex, GitHub Copilot, OpenAI, Hugging Face'],
    ['Design & Collaboration', 'Figma, Microsoft Office, Google Suite, Atlassian Suite'],
    ['Languages', 'English, Chinese, Japanese'],
    ['Certifications', 'JLPT (Japanese Language Proficiency Test) N3'],
];

const education = [
    {
        place: 'Nanyang Technological University, Singapore',
        period: 'Aug 2022 - Jul 2026',
        role: 'Bachelor of Engineering in Computer Science, 2nd Upper',
        points: ['Relevant coursework: Software Engineering, Computer Networks, Cyber Security'],
        details: [['Graduation', '2026']],
    },
    {
        place: 'KTH Royal Institute of Technology, Stockholm, Sweden',
        period: 'Jan 2025 - Jun 2025',
        role: 'School of Electrical Engineering and Computer Science',
        points: ['Focus areas: Machine Learning, Advanced Software Engineering, Computer Security'],
    },
    {
        place: 'Anglo-Chinese Junior College, Singapore',
        period: 'Mar 2018 - Dec 2019',
        role: 'GCE A-Levels',
        points: ['Physics, Chemistry, Mathematics, and Economics'],
    },
];

export function AboutMe() {
    return (
        <div id="about-me" className="mx-auto max-w-5xl space-y-20 px-4 py-10 sm:px-6">
            <section className="glass-card p-7 sm:p-12">
                <h2 className="title-section mb-5">About Me</h2>
                <p className="text-lg leading-relaxed text-muted sm:text-xl">
                    Hello! I'm <span className="text-foreground font-semibold">Keith</span>, currently an <span className="text-accent">Engineer</span> working at <span className="text-foreground font-semibold">DSTA</span> in Singapore. I am passionate about many areas of tech, including <span className="text-accent">Full Stack Web Development</span>, <span className="text-accent">Cloud Computing</span>, and <span className="text-accent">AI/Machine Learning</span>. I also spent a semester at <span className="text-foreground font-semibold">KTH Royal Institute of Technology</span> in Stockholm, Sweden, where I deepened my knowledge in Computer Security and Advanced Software Engineering.
                </p>
            </section>

            <section>
                <h2 className="title-section mb-6">Hobbies & Interests</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {hobbies.map(({ icon, title, text }) => (
                        <div key={title} className="glass-card lift p-6">
                            <span className="text-3xl" aria-hidden="true">{icon}</span>
                            <h3 className="title-card mt-3">{title}</h3>
                            <p className="mt-2 text-muted">{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <Timeline title="Work Experience" items={work} />
            <Timeline title="Co-curricular Activities" items={activities} />

            <section>
                <h2 className="title-section mb-6">Technical Skills</h2>
                <dl className="glass-card divide-y divide-divider px-6 py-2 sm:px-8">
                    {skills.map(([label, value]) => (
                        <div key={label} className="grid gap-1 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
                            <dt className="font-semibold">{label}</dt>
                            <dd className="text-muted">{value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <Timeline title="Education" items={education} />
        </div>
    );
}
