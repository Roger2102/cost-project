import React from 'react';
import styles from './Company.module.css'
import office from '../../img/office.png'

function Company() {
    return (
      <section>
        <h1>Sobre a Empresa</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident, sunt in culpa qui officia deserunt mollit anim id est
          laborum.
        </p>
        <img src={office} alt="Company" className={styles.company_image} />

        <div className={styles.info_section}>
          <h2>Missao</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>

        <div className={styles.info_section}>
          <h2>Visao</h2>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
        </div>

        <div className={styles.info_section}>
          <h2>Valores</h2>
          <ul>
            <li>Transparência</li>
            <li>Compromisso</li>
            <li>Inovação</li>
            <li>Responsabilidade</li>
          </ul>
        </div>
      </section>
    );    
}

export default Company