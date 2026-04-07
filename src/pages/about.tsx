import Layout from '@/components/Layout';
import styles from '@/styles/About.module.css';

export default function About() {
    return (
        <Layout>
            <div className={styles.container}>
                <h1 className={styles.heading}>About <span className="gradient-text">Me</span></h1>
                <div className={`${styles.content} glass`}>
                    <div className={styles.text}>
                        <p className={styles.paragraph}>
                            I am a passionate creative developer, blending design and technology to build immersive web experiences.
                            My background involves working on high-performance applications with a strong focus on aesthetics and user experience.
                        </p>
                        <p className={styles.paragraph}>
                            When I'm not coding, I'm exploring new design trends, experimenting with 3D graphics, or contributing to open-source projects.
                            I believe in the power of the web to tell stories and connect people in meaningful ways.
                        </p>
                    </div>
                    <div className={styles.skills}>
                        <h3>Tech Stack</h3>
                        <div className={styles.tags}>
                            <span>Next.js</span>
                            <span>React</span>
                            <span>TypeScript</span>
                            <span>Node.js</span>
                            <span>Three.js</span>
                            <span>CSS Modules</span>
                            <span>WebGL</span>
                            <span>GraphQL</span>
                            <span>Figma</span>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
