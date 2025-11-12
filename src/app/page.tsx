import styles from './home.module.css'
import {it} from "node:test";


export default function HomePage() {

    const itens = [
        {id: 1, title: 'Item 1', price: '95'},
        {id: 2, title: 'Item 2', price: '95'},
        {id: 3, title: 'Item 3', price: '95'},
        {id: 4, title: 'Item 4', price: '95'},
    ]

    return (
        <div className={styles.pageHome}>

            <div className={styles.container}>
                <div className={styles.boardHome}>
                    <span>a</span>
                </div>
            </div>

            <div className={styles.itens}>

                <div className={styles.photoItem} >

                    {itens.map((item) => (
                        <div key={item.id}>
                            <span>{item.title}</span>
                            <span>{item.price}</span>

                        </div>
                    ))}

                </div>
            </div>
        </div>

    );
}