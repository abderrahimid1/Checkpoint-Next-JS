import Layout from '@/components/Layout';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/Home.module.css';

export default function Home() {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.orb1} />
          <div className={styles.orb2} />
        </div>

        <div className={styles.profileWrapper}>
          <Image
            src="/images/profile.png"
            alt="Profile View"
            width={150}
            height={150}
            className={styles.profileImage}
            priority
          />
        </div>

        <h1 className={styles.title}>
          Creating the <br />
          <span className="gradient-text">Future of Web</span>
        </h1>

        <p className={styles.subtitle}>
          Hi, I'm a creative developer building immersive, high-performance digital experiences that leave a lasting impression.
        </p>

        <div className={styles.ctaButtons}>
          <Link href="/projects" className={styles.primaryButton}>
            View My Work
          </Link>
          <Link href="/contact" className={styles.secondaryButton}>
            Get in Touch
          </Link>
        </div>
      </section>
    </Layout>
  );
}
