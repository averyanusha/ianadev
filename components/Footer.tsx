"use client"

import styles from './Footer.module.css';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import LanguageSwitch from './LanguageSwitch';

export default function Footer() {
  const t = useTranslations('footer');
  const columns = [
    {
      id: 1,
      sector: "columns.about"
    },
    {
      id: 2,
      sector: "columns.services"
    }
  ]
  return (
    <section className={`container ${styles.footer}`}>
      <div className={styles.footerBody}>
        <div className={styles.footerLogo}>
          <Image src="/ianadev-logo-on-purple-alt.png" alt="ianadev" width={250} height={50}/>
        </div>
        {columns.map((column) => {
          return(
            <div className={styles.footerColumn}>
              <h5 className={styles.footerSubtitle}>{t(`${column.sector}.title`)}</h5>
              <ul className={styles.footerList}>
                {(t.raw(`${column.sector}.links`) as { label: string; href: string }[]).map((link) => (
                  <li key={link.href} className={styles.footerLink}> 
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
        <div className={styles.footerColumn}>
          <h5 className={styles.footerSubtitle}>Contact</h5>
          <ul className={styles.footerList}>
            <li className={styles.footerLink}>
              <a href="https://www.linkedin.com/in/iana-averianova/" className="">
              <img src="/icons/linkedin.svg" alt="Linkedin" className={styles.footerIcon}/>
              Linkedin
              </a>
            </li>
            <li className={styles.footerLink}>
              <a href="https://wa.me/+33672812564" className="">
              <img src="/icons/whatsapp.svg" alt="Whatsapp" className={styles.footerIcon} />
              Whatsapp
              </a>
            </li>
            <li className={styles.footerLink}>
              <a href="https://github.com/averyanusha" className="">
              <img src="/icons/github.svg" alt="Github" className={styles.footerIcon} />
              GitHub
              </a>
            </li>
            <li className={styles.footerLink}>
              <a href="mailto:averyanusha@gmail.com" className="">
              <img src="/icons/email-icon.svg" alt="Email" className={styles.footerIcon} />
              Email
              </a>
            </li>
          </ul>
        </div>
        <div className={styles.footerColumn}>
          <LanguageSwitch />
        </div>
      </div>
      <p className={styles.footerBottom}>{t('rights')}</p>
    </section>
  )
}