import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) newErrors.name = 'O nome é obrigatório.';
    if (!formData.email.trim()) {
      newErrors.email = 'O e-mail é obrigatório.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Por favor, insira um e-mail válido.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'A mensagem é obrigatória.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'A mensagem deve ter pelo menos 10 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <main className="main-content">
      <h1 className="main-title">Contato</h1>
      <section className="contact-section">
        <div className="contact-card">
          <form id="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Nome Completo</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                placeholder="Seu nome completo" 
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'invalid' : ''}
              />
              <span className="error-message">{errors.name}</span>
            </div>

            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="seuemail@exemplo.com" 
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'invalid' : ''}
              />
              <span className="error-message">{errors.email}</span>
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensagem</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5" 
                placeholder="Como podemos ajudar?" 
                value={formData.message}
                onChange={handleChange}
                className={errors.message ? 'invalid' : ''}
              ></textarea>
              <span className="error-message">{errors.message}</span>
            </div>

            <button type="submit" className="btn-submit">Enviar Mensagem</button>
            {success && (
              <div id="form-success" className="success-message">
                Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
};

export default ContactForm;
