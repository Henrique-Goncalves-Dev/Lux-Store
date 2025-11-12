import styles from './header.module.css';
import snowflake from '../assets/snowflake.png'
import Link from "next/link";

export function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.divTitle}>
                <div className={styles.logo}>
                    <img src='assets/snowflake.png' alt='logo' className={styles.logoImage} />
                    <h1>Lux Store</h1>
                </div>
                <div className={styles.links}>
                    <div>
                        <Link href='/'>Home</Link>
                    </div>
                    <div>
                        <Link href='/pages/user'>Profile</Link>
                    </div>
                    <div>
                        <Link href='/pages/cart'>Cart</Link>
                    </div>
                </div>
            </div>


        </header>
    );

}