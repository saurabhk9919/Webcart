import React from 'react'
import { footerStyles } from '../assets/dummyStyles'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaMapMarkedAlt, FaPhone, FaEnvelope, FaCcVisa, FaCcPaypal, FaCcMastercard, FaCcAmazonPay, FaCreditCard } from 'react-icons/fa';
import { BsTelephone } from 'react-icons/bs';
import { FiBookmark, FiLink, FiMail } from 'react-icons/fi';

const Footer = () => {

            
    const socialLinks = [
    { 
      icon: FaFacebookF, 
      url: 'https://www.facebook.com/' 
    },
    { 
      icon: FaTwitter, 
      url: 'https://twitter.com/' 
    },
    { 
      icon: FaInstagram, 
      url: 'https://www.instagram.com/' 
    },
    { 
      icon: FaYoutube, 
      url: 'https://www.youtube.com/' 
    }
  ];

  return (
    <footer className={footerStyles.footer}>
        <div className={footerStyles.topBorder}/>

  <div className={`${footerStyles.floatingShape} -top-24 -right-24 w-80 h-80 opacity-20`}></div>
  <div className={`${footerStyles.floatingShape} -bottom-40 -left-24 w-96 h-96 opacity-15 animation-delay-2000`}></div>
  <div className={`${footerStyles.floatingShape} top-1/4 left-1/3 w-64 h-64 bg-emerald-600 opacity-10 animate-pulse animation-delay-1000`}></div>

        <div className={footerStyles.container}>
        <div className={footerStyles.grid}>
            <div>
                <h2 className={footerStyles.brandTitle}>
                    Webcart <span className={footerStyles.brandSpan}></span>
                </h2>
                <p className={footerStyles.brandText}>
                    Your one-stop shop for everything! Discover amazing products at unbeatable prices.
                </p>
                <div className='space-x-4 flex'>
                    {socialLinks.map((social, index) => (
                        <a 
                            key={index} href={social.url} target="_blank" aria-label={`Visit our ${social.icon.name.replace('Fa', '')} page`}
                            className={footerStyles.socialIcon} 
                            >
                            <social.icon
                            className={footerStyles.socialIcon}>
                            </social.icon>
                        </a>
                    ))}

                </div>
            </div>
            {/* quick links */}
            <div>
                <h3 className={footerStyles.sectionTitle}>Quick Links</h3>
            <ul className={footerStyles.linkList}>
                {['Home', 'Items','Contact'].map((item, index) => (
                    <li key={index}>
                        <a href={item==='Home' ? '/':`/${item.toLowerCase()}`} className={footerStyles.linkItem}>
                        <span className={footerStyles.linkBullet}></span>
                            {item}
                      </a>  
               </li>
            ))}
            </ul>
            </div>
            {/* contact info */}
            <div>
                <h3 className={footerStyles.sectionTitle}>
                    <BsTelephone className={footerStyles.sectionIcon}/>
                    Contact Us</h3>
                    <ul className='space-y-4 text-sm sm:text-base'>
                        <li className={footerStyles.contactItem}>
                        <div className={footerStyles.contactIconContainer}>
                            <FaMapMarkedAlt className={footerStyles.contactIcon}/>
                        </div>
                        <div>
                            <p>123 Webcart Lane, Shopville, SC 12345</p>
                        </div>
                        </li>
                        <li className={footerStyles.contactItem}>
                        <div className={footerStyles.contactIconContainer}>
                            <FaPhone className={footerStyles.contactIcon}/>
                        </div>
                        <div>
                            <p>+1 963-38203</p>
                        </div>
                        </li>
                         <li className={footerStyles.contactItem}>
                        <div className={footerStyles.contactIconContainer}>
                            <FaEnvelope className={footerStyles.contactIcon}/>
                        </div>
                        <div>
                            <p>contact@webcart.com</p>
                        </div>
                        </li>
                    </ul>
            </div>
            <div>
                <h3 className={footerStyles.sectionTitle}>
                    <FiMail className={footerStyles.sectionIcon}/>
                    Subscribe to our Newsletter</h3>
                <p className={footerStyles.newsletterText}>
                    Stay updated with the latest offers and products. Subscribe now! 
            </p>
            <form className={footerStyles.newsletterForm}>
                <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className={footerStyles.newsletterInput}
                />
                <button type="submit" className={footerStyles.newsletterButton}>
                    Subscribe Now
                </button>
            </form>
             </div>




        </div>
        {/* payment method */}
        <div className={footerStyles.paymmentSection}>
            <h4 className={footerStyles.paymentTitle}>
                <FiBookmark className={footerStyles.sectionIcon}/>
                We Accept All Major Payment Methods
                </h4>
            <div className={footerStyles.paymentMethods}>
                {[FaCcVisa,FaCcMastercard,FaCcAmazonPay,FaCcPaypal,FaCreditCard,].map((Icon, index) => (
                    <div key={index} className={footerStyles.paymentItem}>
                        <Icon className={footerStyles.paymentIcon}/>
                    </div>
                ))}
            </div>
                </div>

                    {/* owner */}
                    <div className={footerStyles.attribution}>
                        <div className={footerStyles.attributionText}>
                            © 2025 Webcart. All rights reserved. Designed by Saurabh Kashyap.
                        </div>

                        

                    </div>


        </div>
     </footer>
  )
}

export default Footer