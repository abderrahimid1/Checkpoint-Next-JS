import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import styles from '@/styles/Projects.module.css';

export default function Projects() {
    const projects = [
        {
            title: "Futuristic Dashboard",
            description: "A high-fidelity data visualization dashboard with real-time analytics and neon aesthetics. Built with React and D3.js.",
            image: "/images/dashboard.png",
            link: "#"
        },
        {
            title: "Social Connect App",
            description: "A mobile-first social platform featuring glassmorphism UI, real-time messaging, and seamless interactions.",
            image: "/images/mobile.png",
            link: "#"
        },
        {
            title: "Crypto Analytics Pro",
            description: "Advanced cryptocurrency tracking platform with live market data, portfolio management, and AI predictions.",
            image: "/images/dashboard.png",
            link: "#"
        }
    ];

    return (
        <Layout>
            <div className={styles.container}>
                <h1 className={styles.heading}>Selected <span className="gradient-text">Works</span></h1>
                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>
            </div>
        </Layout>
    );
}
