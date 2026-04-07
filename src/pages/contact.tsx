import Layout from '@/components/Layout';
import styles from '@/styles/Contact.module.css';

export default function Contact() {
    return (
        <Layout>
            <div className={styles.container}>
                <h1 className={styles.heading}>Get In <span className="gradient-text">Touch</span></h1>
                <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                    <input type="text" placeholder="Name" className={styles.input} />
                    <input type="email" placeholder="Email" className={styles.input} />
                    <textarea placeholder="Message" className={styles.textarea} rows={5}></textarea>
                    <button type="submit" className={styles.button}>Send Message</button>
                </form>
            </div>
        </Layout>
    );
}
