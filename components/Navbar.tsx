"use client";
import Link from "next/link";
import { useState } from "react";
import styles from './Navbar.module.css'
import { useTranslations, useLocale } from "next-intl";
import LanguageSwitch from "./LanguageSwitch";
import { Menu, Download, X } from 'lucide-react';

export default function Navbar() {
  const t = useTranslations('nav');
  const language = useLocale();
  const [ menuOpen, setMenuOpen ] = useState<boolean>(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev)
  }
  return (
    <nav id="nav" className={`container ${styles.nav}`}>
      <Link className={styles.navLogo} href='/'>
        <img src="/ianadev-logo.png" alt="IANADEV" className={styles.logo}/>
      </Link>
      <button className={styles.mobileNavToggle} aria-controls="primary-navigation" onClick={toggleMenu}>
        <span className={styles.screenReaders} aria-expanded={menuOpen ? "false" : "true"}>
          Menu
        </span>
        {menuOpen ? <X /> : <Menu />}
      </button>
      <ul id="primary-navigation" className={`${styles.navbar} ${menuOpen ? styles.navShow : styles.navHide}`}>
        <li className={styles.navlink}>
          <Link href={`/${language}/#about`}>{t('about')}</Link>
        </li>
        <li className={styles.navlink}>
          <Link href={`/${language}/#portfolio`}>{t('portfolio')}</Link>
        </li>
        <li className={styles.navlink}>
          <Link href={`/${language}/#services`}>{t('services')}</Link>
        </li>
        <li className={styles.navlink}>
          <Link href={`/${language}/#contact`}>{t('contact')}</Link>
        </li>
        <li className={styles.navlink}>
          <a href={t('cvFile')} target="_blank" rel="noopener noreferrer">cv
            {/* <Download width={16}/> */}
          </a>
        </li>
        <li className={styles.navlink}>
          <LanguageSwitch />
        </li>
      </ul>
    </nav>
  )
}