import React, { useState } from "react";
import "./contact.css";
import { submitContactForm } from "../../utils/api";
import { StampDoodle, PlaneDoodle, OwlDoodle, EnvelopeDoodle } from "../../components/doodles/Doodles";
import EasterEgg from "../../components/EasterEgg/EasterEgg";

export function Contact() {
 const [formData, setFormData] = useState({
   name: "",
   email: "",
   subject: "",
   message: "",
 });

 const [charCount, setCharCount] = useState(0);
 const [isSubmitting, setIsSubmitting] = useState(false);
 const [errors, setErrors] = useState({});
 const [status, setStatus] = useState(null);   // 'sent' | 'fail'

 // native validation bubbles can't be themed, so the notebook does it itself
 const validate = () => {
   const errs = {};
   if (!formData.name.trim()) errs.name = "a note needs a sender.";
   if (!formData.email.trim()) errs.email = "I'll need an address to write back to.";
   else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = "that address doesn't look mailable.";
   if (!formData.subject.trim()) errs.subject = "give it a subject. any subject.";
   if (!formData.message.trim()) errs.message = "the page is blank. write something :)";
   return errs;
 };

 const handleSubmit = async(e) => {
   e.preventDefault();

   const errs = validate();
   setErrors(errs);
   if (Object.keys(errs).length > 0) return;

   setStatus(null);
   setIsSubmitting(true);

   try {
     await submitContactForm(formData);
     /* fold it, hand it to the owl, then confirm */
     setFormData({ name: "", email: "", subject: "", message: "" });
     setCharCount(0);
     setStatus('folding');
     setTimeout(() => setStatus('flying'), 950);
     setTimeout(() => setStatus('sent'), 2450);
   } catch (error) {
     console.error('Error sending message:', error);
     setStatus('fail');
   } finally {
     setIsSubmitting(false);
   }
 };

 const LIMITS = { name: 100, email: 254, subject: 150, message: 3000 };
 const LIMIT_NOTES = {
   name: "that's a majestic name, but I only have so much margin.",
   email: "no email address is this long. not even in academia.",
   subject: "that's not a subject, that's the message. it goes below :)",
   message: "I'm honoured you want to write this much — save the rest for a follow-up :)",
 };

 const handleChange = (e) => {
   const { name, value } = e.target;
   if (value.length > LIMITS[name]) {
     setErrors((prev) => ({ ...prev, [name]: LIMIT_NOTES[name] }));
     return;
   }
   if (name === 'message') {
    setCharCount(value.length);
  }

   setFormData((prevData) => ({
     ...prevData,
     [name]: value,
   }));
   setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
 };

 return (
   <main className="nb-page nb-contact">
     <div className="nb-page__heading">
       <h1>send me a note</h1>
       <span className="nb-page__aside">(postage's on me)</span>
     </div>

     <div className="content-container">
      {status === 'flying' && (
        <div className="nb-letterfly" aria-hidden="true">
          <OwlDoodle />
          <EnvelopeDoodle />
        </div>
      )}
      <div className={`form-container hand tilt1 ${
        status === 'folding' ? 'form-container--folding'
        : status === 'flying' ? 'form-container--hidden'
        : status === 'sent' ? 'form-container--return'
        : ''
      }`}>
        <div className="nb-contact__stamp">
          <EasterEgg message="postage due: one good message.">
            <StampDoodle />
          </EasterEgg>
        </div>
        <span className="nb-contact__postmark script" aria-hidden="true">via gilbertworld post · ny</span>
        <h2 className="script">to: gilbert</h2>
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Full name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'nb-invalid' : ''}
          />
          {errors.name && <span className="nb-field-error script">{errors.name}</span>}
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'nb-invalid' : ''}
          />
          {errors.email && <span className="nb-field-error script">{errors.email}</span>}
          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className={errors.subject ? 'nb-invalid' : ''}
          />
          {errors.subject && <span className="nb-field-error script">{errors.subject}</span>}
          <textarea
            id="message"
            name="message"
            cols="30"
            rows="10"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            className={errors.message ? 'nb-invalid' : ''}
          />
          {errors.message && <span className="nb-field-error script">{errors.message}</span>}
          <div className="char-count">
            {charCount}/3000
          </div>
          <br></br>
          <input
            type="submit"
            className="submit focus-style hand2"
            value={isSubmitting ? "folding the paper plane..." : "mail it →"}
            disabled={isSubmitting}
          />
          {status === 'sent' && (
            <div className="nb-sendnote nb-scrapnote script" role="status">
              delivered! I'll write back soon.
            </div>
          )}
          {status === 'fail' && (
            <div className="nb-sendnote nb-scrapnote script" role="alert">
              uh oh — my magical postage seems to be broken. email me the
              old-fashioned way: <a href="mailto:gy2322@columbia.edu">gy2322@columbia.edu</a>
            </div>
          )}
        </form>
      </div>
     </div>

     <div className="nb-contact__plane" aria-hidden="true"><PlaneDoodle /></div>
   </main>
 );
}