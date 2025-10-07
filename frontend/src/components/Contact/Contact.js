import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiSend } from 'react-icons/fi';
import { toast } from 'sonner';
import styles from './Contact.module.scss';
import { personalInfo } from '../../data/mockData';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, 'Name must be at least 2 characters')
      .required('Name is required'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    message: Yup.string()
      .min(10, 'Message must be at least 10 characters')
      .required('Message is required')
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Form submitted:', values);
      toast.success('Message sent successfully! I\'ll get back to you soon.');
      setIsSubmitted(true);
      resetForm();
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: <FiGithub size={20} />, url: personalInfo.social.github },
    { icon: <FiLinkedin size={20} />, url: personalInfo.social.linkedin },
    { icon: <FiTwitter size={20} />, url: personalInfo.social.twitter },
    { icon: <FiMail size={20} />, url: `mailto:${personalInfo.social.email}` }
  ];

  return (
    <section id="contact" className={styles.contact} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className={styles.titleLabel}>Get In Touch</p>
          <h2 className={styles.titleText}>Let's Work Together</h2>
        </motion.div>

        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.contactInfo}>
            <h3>Let's talk about your project</h3>
            <p>
              I'm always interested in hearing about new projects and opportunities.
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialButton}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div className={styles.formWrapper}>
            {isSubmitted ? (
              <motion.div
                className={styles.successMessage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                Thank you for reaching out! I'll get back to you soon. 🚀
              </motion.div>
            ) : (
              <Formik
                initialValues={{ name: '', email: '', message: '' }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ errors, touched, isSubmitting }) => (
                  <Form className={styles.form}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name" className={styles.label}>
                        Name
                      </label>
                      <Field
                        type="text"
                        id="name"
                        name="name"
                        className={styles.input}
                        placeholder="Your name"
                      />
                      {errors.name && touched.name && (
                        <div className={styles.error}>{errors.name}</div>
                      )}
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="email" className={styles.label}>
                        Email
                      </label>
                      <Field
                        type="email"
                        id="email"
                        name="email"
                        className={styles.input}
                        placeholder="your.email@example.com"
                      />
                      {errors.email && touched.email && (
                        <div className={styles.error}>{errors.email}</div>
                      )}
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="message" className={styles.label}>
                        Message
                      </label>
                      <Field
                        as="textarea"
                        id="message"
                        name="message"
                        className={styles.textarea}
                        placeholder="Tell me about your project..."
                      />
                      {errors.message && touched.message && (
                        <div className={styles.error}>{errors.message}</div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className={styles.submitButton}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      {!isSubmitting && <FiSend size={18} />}
                    </button>
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
