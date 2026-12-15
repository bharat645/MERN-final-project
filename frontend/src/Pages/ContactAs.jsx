import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import shopBanner from "../assets/shop-cover-photo.avif";
import "./Contact.css";
import UseHero from "../Components/UseHero/UseHero";
import Email from "../../public/images/email.png"
import Phone from "../../public/images/callus.png"
import ShopTheLook from "../Components/ShopTheLook/ShopLook";
import ContactImage from "../../public/images/bannerBottom.png"
import FAQ from "../Components/FAQ/FAQ";


const SUPPORT_CHANNELS = [

  {
    id: 1,
    src: Email,
    alt: "Email Support",
  },
  {
    id: 2,
    src: Phone,
    alt: "Phone Support",
  },

];

const INITIAL_FORM_STATE = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

const Contact = () => {
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState("");

  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [contactStatus, setContactStatus] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subscribeEmail.trim()) return;

    setSubscribeStatus("Thank you for subscribing!");
    setSubscribeEmail("");
    setTimeout(() => setSubscribeStatus(""), 4000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContact = (e) => {
    e.preventDefault();

    setContactStatus("Thank you! Your message has been submitted.");
    setFormData(INITIAL_FORM_STATE);
    setTimeout(() => setContactStatus(""), 4000);
  };

  const navigate = useNavigate();

  const handleShopClick = () => {
    navigate("/shop");
  };


  return (
    <main className="contact-wrapper">
      <UseHero
        title="CONTACT US"
        description="We're here to make your shopping experience seamless.
Reach out with any questions."
        image={shopBanner}
        showButton={false}
        height="60vh"
      />

      <section className="get-in-touch">
        <h2>GET IN TOUCH</h2>
        <p>
          We&apos;re here to help with your orders, sizing, collaborations, or
          any questions you may have. Our team is always happy to assist you.
        </p>

        <form className="subscribe-form" onSubmit={handleSubscribe}>
          <input
            type="email"
            aria-label="Email address for newsletter"
            placeholder="Email address"
            value={subscribeEmail}
            onChange={(e) => setSubscribeEmail(e.target.value)}
            required
          />
          <button type="submit">SUBSCRIBE</button>
        </form>

        {subscribeStatus && (
          <p className="status-message success" role="status">
            {subscribeStatus}
          </p>
        )}

        <small>
          *By completing this form you&apos;re signing up to receive our emails
          and can unsubscribe at any time.
        </small>
      </section>

      <section className="contact-page">
        <h2 className="contact-title">CONTACT AND SUPPORT</h2>

        <div className="contact-support">
          {SUPPORT_CHANNELS.map(({ id, src, alt }) => (
            <div className="contact-card" key={id}>
              <img src={src} alt={alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="contact-form-section">
        <h2>CONTACT FORM</h2>
        <form className="contact-form" onSubmit={handleContact}>
          <div className="name-fields">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={formData.message}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="send-btn">
            SEND
          </button>

          {contactStatus && (
            <p className="status-message success" role="status">
              {contactStatus}
            </p>
          )}
        </form>
      </section>


      <ShopTheLook
        image={ContactImage}
        imagePosition="right"
        sectionTitle=""
        title="More Than Streetwear"
        description="At Raftaar, we're committed to delivering premium streetwear and exceptional customer service. Whether you need sizing advice, order support, or product recommendations, we're always here to help."
        highlights={[]}
        buttonText="SHOP COLLECTION"
        onButtonClick={handleShopClick}
      />
      <FAQ />
    </main>
  );
};

export default Contact;
