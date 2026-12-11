import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';

import {
  Camera,
  Globe,
  Phone,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react';

import './App.css';

const initialForm = {
  fullName: '',
  phone: '',
  company: '',
  email: '',
  service: '',
  notes: '',
  consent: false,
};

function App() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // =========================
  // HANDLE FORM CHANGES
  // =========================

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  // =========================
  // SUBMIT FORM
  // =========================

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (loading) return;

    setError('');

    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.company.trim() ||
      !['Wiya Store', 'Wiya Blink'].includes(formData.service)
    ) {
      setError('يرجى تعبئة جميع الحقول المطلوبة.');
      return;
    }

    if (!formData.consent) {
      setError('يرجى الموافقة على التواصل معك.');
      return;
    }

    const phone = formData.phone.trim();

    if (!/^\+?[\d\s()-]{7,25}$/.test(phone)) {
      setError('يرجى إدخال رقم هاتف صحيح.');
      return;
    }

    const endpoint = import.meta.env.VITE_LEADS_API_URL;

    if (!endpoint) {
      setError('لم يتم إعداد رابط استقبال الطلبات.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',

        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },

        redirect: 'follow',

        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          service: formData.service,
          notes: formData.notes.trim(),
          consent: formData.consent,
        }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      const result = await response.json();

      if (result.success !== true) {
        throw new Error(
          result.message || 'Unable to save request'
        );
      }

      setSuccess(true);
      setFormData({ ...initialForm });

    } catch (err) {
      console.error('Lead submission error:', err);

      setError(
        'تعذر تأكيد استلام الطلب. يرجى التواصل معنا للتأكد من حالة الطلب.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="landing-page" dir="rtl">

      {/* =========================
          WIYA LOGO
      ========================= */}

      <section className="hero">

        <div className="hero-content">

          <img
            src="/wiya-logo.webp"
            alt="Wiya"
            className="wiya-logo"
          />

        </div>

      </section>

      {/* =========================
          REGISTRATION FORM
      ========================= */}

      <section className="form-section">

        <div className="form-card">

          {success ? (

            /* SUCCESS MESSAGE */

            <div
              className="success-message"
              role="status"
            >

              <CheckCircle2
                size={56}
                strokeWidth={1.5}
                color="#15803d"
                style={{
                  display: 'block',
                  margin: '0 auto 20px',
                }}
              />

              <h2>تم إرسال طلبك بنجاح</h2>

              <p>
                شكرًا لاهتمامك بويا.
                سيتواصل معك فريقنا قريبًا.
              </p>

              <button
                type="button"
                className="submit-button"
                onClick={() => setSuccess(false)}
              >
                العودة إلى الصفحة
              </button>

            </div>

          ) : (

            <>

              {/* FORM HEADER */}

              <div className="form-header">

                <h2>سجّل اهتمامك</h2>

                <p>
                  اترك بياناتك وسيتواصل معك فريقنا.
                </p>

              </div>

              <form onSubmit={handleSubmit}>

                {/* FULL NAME */}

                <div className="form-group">

                  <label htmlFor="fullName">
                    الاسم الكامل *
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="أدخل اسمك الكامل"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={150}
                    required
                  />

                </div>

                {/* PHONE NUMBER */}

                <div className="form-group">

                  <label htmlFor="phone">
                    رقم الهاتف *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+968 XXXXXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={30}
                    dir="ltr"
                    required
                  />

                </div>

                {/* COMPANY NAME */}

                <div className="form-group">

                  <label htmlFor="company">
                    اسم الشركة أو المشروع *
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="اسم الشركة أو المشروع"
                    value={formData.company}
                    onChange={handleChange}
                    autoComplete="organization"
                    maxLength={200}
                    required
                  />

                </div>

                {/* EMAIL ADDRESS */}

                <div className="form-group">

                  <label htmlFor="email">
                    البريد الإلكتروني
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={254}
                    dir="ltr"
                  />

                </div>

                {/* SERVICE SELECTION */}

                <div className="form-group">
                  <label htmlFor="service">اختر الخدمة *</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange} required>
                    <option value="" disabled>اختر الخدمة</option>
                    <option value="Wiya Store">ويا ستور</option>
                    <option value="Wiya Blink">ويا بلنك</option>
                  </select>
                </div>

                {/* ADDITIONAL NOTES */}

                <div className="form-group">

                  <label htmlFor="notes">
                    ملاحظات إضافية (اختياري)
                  </label>

                  <textarea
                    id="notes"
                    name="notes"
                    placeholder="كيف يمكننا مساعدتك؟"
                    value={formData.notes}
                    onChange={handleChange}
                    maxLength={2000}
                    rows={3}
                  />

                </div>

                {/* CONSENT */}

                <label className="consent-group">

                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    required
                  />

                  <span>
                    أوافق على التواصل معي بخصوص هذا الطلب.
                  </span>

                </label>

                {/* ERROR MESSAGE */}

                {error && (

                  <div
                    className="error-message"
                    role="alert"
                  >
                    {error}
                  </div>

                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="submit-button"
                  disabled={loading}
                  aria-busy={loading}
                  style={{ gap: '10px' }}
                >

                  {loading ? (

                    <>
                      <LoaderCircle size={18} />
                      جاري إرسال الطلب...
                    </>

                  ) : (

                    <>
                      إرسال الطلب
                      <ArrowLeft size={18} />
                    </>

                  )}

                </button>

                {/* PRIVACY MESSAGE */}

                <p
                  className="privacy-text"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                  }}
                >

                  <ShieldCheck
                    size={14}
                    strokeWidth={1.6}
                  />

                  نلتزم باحترام خصوصية بياناتك

                </p>

              </form>

            </>

          )}

        </div>

      </section>

      {/* =========================
          SOCIAL MEDIA & CONTACT
      ========================= */}

      <footer className="footer">

        <div className="social-section">

          <h3>تواصل معنا</h3>

          <div className="social-links">

            {/* INSTAGRAM */}

            <a
              href="https://www.instagram.com/wiya.om/?hl=ar"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="إنستجرام ويا"
            >

              <div className="social-icon">

              <Camera
  size={21}
  strokeWidth={1.8}
/>

              </div>

              <span>إنستجرام</span>

            </a>

            {/* WEBSITE */}

            <a
              href="https://wiya.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="موقع ويا الإلكتروني"
            >

              <div className="social-icon">

                <Globe
                  size={21}
                  strokeWidth={1.8}
                />

              </div>

              <span>الموقع الإلكتروني</span>

            </a>

            {/* PHONE CALL */}

            <a
              href="tel:+96893680135"
              className="social-link"
              aria-label="الاتصال بشركة ويا"
            >

              <div className="social-icon">

                <Phone
                  size={21}
                  strokeWidth={1.8}
                />

              </div>

              <span
                dir="ltr"
                style={{ whiteSpace: 'nowrap' }}
              >
                +968 93680135
              </span>

            </a>

          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="footer-copyright">

          © {new Date().getFullYear()} Wiya AI
          — جميع الحقوق محفوظة.

        </div>

      </footer>

    </main>
  );
}

export default App;
