import { useState } from 'react';
import { ArrowUpRight, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { useCMSData } from '../context/useCMSData';

interface ContactProps {
  service: string;
  onService: (service: string) => void;
}

export function Contact({ service, onService }: ContactProps) {
  const { services, siteConfig } = useCMSData();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  const phone = siteConfig.whatsappNumber.replace(/\D/g, '');
  const subject = service || 'SEO enquiry';
  const body = 'Hi ' + siteConfig.specialistName + ',\n\n' + message.trim() + '\n\n' + name.trim();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.contactEmail);
      setNotice('Email address copied.');
    } catch {
      setNotice('Select the email address above to copy it manually.');
    }
  }

  return (
    <section className="section panel" id="contact">
      <div className="wrap split">
        <div>
          <div className="label">Contact</div>
          <h2>Let’s talk<span>.</span></h2>
          <p className="subheading">Share your website and what you’d like to improve, or tell me about a role on your team.</p>
          <div className="email">
            <Mail size={20} />
            <a href={'mailto:' + siteConfig.contactEmail}>{siteConfig.contactEmail}</a>
            <button onClick={copyEmail} aria-label="Copy email address"><Copy size={17} /></button>
          </div>
          <small role="status">{notice}</small>
          {phone && phone !== '919876543210' && (
            <div className="phone">
              <Phone size={20} />
              <a href={'tel:+' + phone}>{siteConfig.whatsappDisplay || siteConfig.whatsappNumber}</a>
            </div>
          )}
          {siteConfig.linkedinUrl && <a className="inline-link" href={siteConfig.linkedinUrl}>LinkedIn <ArrowUpRight /></a>}
        </div>
        <form onSubmit={event => {
          event.preventDefault();
          window.location.href = 'mailto:' + siteConfig.contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        }}>
          <label>Your name
            <input required autoComplete="name" pattern=".*\S.*" maxLength={80} value={name} onChange={e => setName(e.target.value)} placeholder="Full name" />
          </label>
          <label>I’m interested in
            <select value={service} onChange={e => onService(e.target.value)}>
              <option value="">General SEO enquiry</option>
              {services.map(item => <option key={item.id}>{item.title}</option>)}
              <option>Hiring or collaboration</option>
            </select>
          </label>
          <label>Project or role
            <textarea required maxLength={800} rows={4} placeholder="Website, goals and any deadlines…" value={message}
              onChange={e => {
                e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please enter a message.');
                setMessage(e.target.value);
              }} />
          </label>
          <div className="actions">
            <button className="btn solid">Open email draft <ArrowUpRight size={18} /></button>
            {phone && phone !== '919876543210' && (
              <a className="btn" href={'https://wa.me/' + phone + '?text=' + encodeURIComponent(subject + '\n' + body)}>
                <MessageCircle size={17} /> WhatsApp
              </a>
            )}
          </div>
          <small>Review and send the message in your own app.</small>
        </form>
      </div>
    </section>
  );
}
