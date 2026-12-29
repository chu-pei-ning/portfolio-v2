import { useTranslation } from 'react-i18next';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';
import { resumes } from '../data/resumes';

type Props = { isDark: boolean };

function Contact({ isDark }: Props) {
  const { t } = useTranslation();
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);

  async function sendEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || !formRef.current) return;
    setSending(true);
    try {
      await emailjs.sendForm('service_pirb8os', 'template_aevr1ui', formRef.current, 'tY7StYuJjS7lWHLwM');
      toast.success(t('contact_success'));
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      toast.error(t('contact_fail'));
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="portfolio-section section-block contact-layout" aria-labelledby="contact-title">
      <Toaster toastOptions={{ style: { background: isDark ? '#243b36' : '#fffdf5', color: isDark ? '#f9f3e7' : '#243b36' } }}/>
      <div className="section-heading">
        <h2 id="contact-title">{t('contact_heading')}</h2>
        <p className="section-copy">{t('contact_form_title')}</p>
        {resumes.length > 0 && <div className="hero-actions">{resumes.map(resume => <a className="btn btn-outline" href={resume.url} key={resume.language} download>{t('resume_' + resume.language)} ↓</a>)}</div>}
        <div className="social-links">
          <a href="https://www.linkedin.com/in/peining-chu-a21bb3207/" target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true"/> LinkedIn</a>
          <a href="https://github.com/chu-pei-ning" target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true"/> GitHub</a>
        </div>
      </div>
      <form ref={formRef} onSubmit={sendEmail} className="contact-form">
        <label>{t('contact_name')}<input type="text" name="name" autoComplete="name" required /></label>
        <label>{t('contact_email')}<input type="email" name="email" autoComplete="email" required /></label>
        <label>{t('contact_message')}<textarea name="bio" rows={4} required /></label>
        <button type="submit" className="btn btn-primary" disabled={sending}>{t(sending ? 'contact_sending' : 'contact_submit')} <span aria-hidden="true">↗</span></button>
      </form>
    </section>
  );
}

export default Contact;
