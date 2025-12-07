import React from 'react'
import contactStyles from '../assets/dummyStyles'
import { FaCheck, FaComment, FaEnvelope, FaPaperPlane, FaPhone, FaTag, FaUser } from 'react-icons/fa';

import { useState } from 'react';

function ContactUs() {

      const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
    const [showToast, setShowToast] = useState(false);

    const whatsappNumber = '9919267367'; 
    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value }));
    };
    //whatsapp message submit function
    const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, subject, message } = formData;
   if (!name || !email || !phone || !subject || !message) {
      alert('Please fill in all fields before submitting the form.');
      return;
   }
   //message format
       const text = 
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Subject: ${subject}\n` +
      `Message: ${message}`;

    // Open WhatsApp Web with pre-filled message
    const url = 
      `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');

    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''

    });
    };

  return (
    <div className={contactStyles.pageContainer}>
        { showToast && (
            <div className='toast-notification'>
            <div className={contactStyles.toast}>
                <FaCheck className='mr-2'/>
                Message opened successfully!
                </div>
               </div>
                
        )}
        <div className={contactStyles.centeredContainer}>
            <div className={contactStyles.headingContainer}>
                <h1 className={contactStyles.heading}>
                    Contact for Fresh Groceries..

                </h1>
                <div className={contactStyles.divider}>
             </div>
             <br />
             {/* contact area */}
             <div className={contactStyles.contactFormContainer}>
                <div className='absolute inset-0 bg bg-emerald-900 bg-opacity-90 backdrop-blur-sm z-0'> </div>
               
                <form className={contactStyles.form} onSubmit={handleSubmit}>
                 <div className={contactStyles.formField}>
                    <div className={contactStyles.inputContainer}>
                        <div className={contactStyles.inputIconContainer}>
                            <FaUser className={contactStyles.inputIcon}/>
                            </div>
                        <input type="text" name="name" id='name'
                            value={formData.name} onChange={handleChange}   placeholder="Your Name" className={contactStyles.formInput} required/>
                       
                    </div>
                 </div>

                  <div className={contactStyles.formField}>
                    <div className={contactStyles.inputContainer}>
                        <div className={contactStyles.inputIconContainer}>
                            <FaEnvelope className={contactStyles.inputIcon}/>
                            </div>
                        <input type="email" name="email" id='email'
                            value={formData.email} onChange={handleChange}   placeholder="Your Email" className={contactStyles.formInput} required/>
                       
                    </div>
                 </div>

                     <div className={contactStyles.formField}>
                    <div className={contactStyles.inputContainer}>
                        <div className={contactStyles.inputIconContainer}>
                            <FaPhone className={contactStyles.inputIcon}/>
                            </div>
                        <input type="tel" name="phone" id='phone'
                            value={formData.phone} onChange={handleChange}   
                            placeholder="Your Phone" className={contactStyles.formInput} required/>
                       
                    </div>
                 </div>

                     <div className={contactStyles.formField}>
                    <div className={contactStyles.inputContainer}>
                        <div className={contactStyles.inputIconContainer}>
                            <FaTag className={contactStyles.inputIcon}/>
                            </div>
                        <input type="text" name="subject" id='subject'
                            value={formData.subject} onChange={handleChange}
                             placeholder="Order Details" className={contactStyles.formInput} required/>
                       
                    </div>
                 </div>

                    <div className={contactStyles.formField}>
                    <div className={contactStyles.inputContainer}>
                        <div className={contactStyles.inputIconContainer}>
                            <FaComment className={contactStyles.inputIcon}/>
                            </div>
                        <textarea name="message" id="message" rows="4"
                            value={formData.message} onChange={handleChange}
                             placeholder="Write Your Message" className={contactStyles.formTextarea} required></textarea>
                       
                    </div>
                 </div>
                 <button type="submit" className={contactStyles.submitButton}>
                        <span className={contactStyles.submitButtonText}>
                            Send Message 
                            </span>
                            <FaPaperPlane className='h-5 w-5 text-black'/>
                 </button>
              </form>
             </div>


            </div>

        </div>

        <style>{contactStyles.customCSS}</style>
    </div>
  )
}

export default ContactUs