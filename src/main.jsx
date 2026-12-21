
import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  ShieldCheck,
  ShoppingBasket,
  Menu,
  X,
  Globe,
  Heart,
  Sparkles,
  Phone,
  Truck,
} from "lucide-react";
import "./styles.css";

const translations = {
  en: {
    nav: ["Home", "Categories", "About", "Contact"],
    eyebrow: "YOUR TRUSTED WHOLESALE PARTNER",
    heading: "Everyday shop supplies, made easier.",
    description:
      "Find everyday miniari and general-store products for your shop. Explore categories, check product details and connect with Fajar Traders.",
    explore: "Explore Categories",
    contact: "Contact Us",
    delivery: "Reliable wholesale supply",
    quality: "Quality products",
    support: "Friendly support",
    categoryLabel: "WHAT WE OFFER",
    categoryTitle: "Explore Our Categories",
    categoryDesc: "Find the products you need. Choose a category to get started.",
    categories: [
      ["Health & Care", "Everyday health and personal care products."],
      ["Soap & Hygiene", "Daily-use soaps and hygiene essentials."],
      ["Household Items", "Useful products for everyday household needs."],
      ["General Store", "Essential items for shops and customers."],
    ],
    aboutLabel: "ABOUT FAJAR TRADERS",
    aboutTitle: "A simpler way to get your shop supplies.",
    aboutDesc:
      "Fajar Traders aims to make wholesale shopping easier for local shopkeepers. We focus on everyday products, clear information and a helpful ordering experience.",
    features: [
      "Product information in one place",
      "Clear box sizes and pricing",
      "Orders checked by our shop team",
    ],
    processLabel: "HOW IT WORKS",
    processTitle: "Three simple steps",
    processDesc: "Getting started should not be difficult.",
    steps: [
      ["Explore products", "Choose a category and see the available products."],
      ["Choose what you need", "Select products and the number of boxes you need."],
      ["Contact our team", "Send your order and our team will help confirm it."],
    ],
    contactLabel: "WE ARE HERE TO HELP",
    contactTitle: "Need help with your order?",
    contactDesc:
      "Have a question or need assistance? Get in touch with the Fajar Traders team.",
    contactButton: "Contact Fajar Traders",
    footerText: "Your trusted wholesale partner.",
    rights: "All rights reserved.",
  },

  ur: {
    nav: ["ہوم", "اقسام", "ہمارے بارے میں", "رابطہ"],
    eyebrow: "آپ کا قابلِ اعتماد ہول سیل پارٹنر",
    heading: "آپ کی دکان کا سامان، اب آسانی سے۔",
    description:
      "اپنی دکان کے لیے روزمرہ استعمال کی منیاری اور جنرل اسٹور کی اشیاء دیکھیں۔ اپنی ضرورت کی چیزیں تلاش کریں اور فجر ٹریڈرز سے رابطہ کریں۔",
    explore: "اشیاء کی اقسام دیکھیں",
    contact: "رابطہ کریں",
    delivery: "قابلِ اعتماد سپلائی",
    quality: "معیاری اشیاء",
    support: "بہتر رہنمائی",
    categoryLabel: "ہماری مصنوعات",
    categoryTitle: "مصنوعات کی اقسام",
    categoryDesc: "اپنی ضرورت کے مطابق کسی بھی قسم کا انتخاب کریں۔",
    categories: [
      ["صحت اور دیکھ بھال", "روزمرہ استعمال کی صحت اور دیکھ بھال کی اشیاء۔"],
      ["صابن اور صفائی", "صابن اور صفائی ستھرائی کی ضروری اشیاء۔"],
      ["گھریلو اشیاء", "گھر کی روزمرہ ضروریات کے لیے مفید اشیاء۔"],
      ["جنرل اسٹور", "دکان اور گاہکوں کی ضرورت کی بنیادی اشیاء۔"],
    ],
    aboutLabel: "فجر ٹریڈرز کے بارے میں",
    aboutTitle: "دکان کا سامان حاصل کرنے کا آسان طریقہ۔",
    aboutDesc:
      "فجر ٹریڈرز کا مقصد مقامی دکانداروں کے لیے ہول سیل خریداری کو آسان بنانا ہے۔ ہم روزمرہ استعمال کی اشیاء، واضح معلومات اور بہتر آرڈر کے تجربے پر توجہ دیتے ہیں۔",
    features: [
      "مصنوعات کی معلومات ایک جگہ",
      "ڈبوں کے سائز اور قیمت کی واضح تفصیل",
      "آرڈر کی دکان کی ٹیم کی جانب سے تصدیق",
    ],
    processLabel: "طریقہ کار",
    processTitle: "صرف تین آسان مراحل",
    processDesc: "آرڈر کا عمل آسان ہونا چاہیے۔",
    steps: [
      ["مصنوعات دیکھیں", "اپنی پسند کی قسم منتخب کریں اور دستیاب اشیاء دیکھیں۔"],
      ["اپنی ضرورت منتخب کریں", "مصنوعات اور مطلوبہ ڈبوں کی تعداد منتخب کریں۔"],
      ["ہماری ٹیم سے رابطہ کریں", "اپنا آرڈر بھیجیں، ہماری ٹیم آپ کی رہنمائی کرے گی۔"],
    ],
    contactLabel: "ہم آپ کی مدد کے لیے موجود ہیں",
    contactTitle: "آرڈر کے بارے میں مدد چاہیے؟",
    contactDesc: "کوئی سوال ہے یا مدد چاہیے؟ فجر ٹریڈرز کی ٹیم سے رابطہ کریں۔",
    contactButton: "فجر ٹریڈرز سے رابطہ کریں",
    footerText: "آپ کا قابلِ اعتماد ہول سیل پارٹنر۔",
    rights: "تمام حقوق محفوظ ہیں۔",
  },

  roman: {
    nav: ["Home", "Categories", "Hamare Bare Mein", "Rabita"],
    eyebrow: "AAP KA BHAROSAYMAND WHOLESALE PARTNER",
    heading: "Aap ki dukaan ka samaan, ab asaani se.",
    description:
      "Apni dukaan ke liye rozana istemal ki miniari aur general store ki cheezen dekhein. Apni zaroorat ki category chunein aur Fajar Traders se rabita karein.",
    explore: "Categories Dekhein",
    contact: "Rabita Karein",
    delivery: "Bharosaymand supply",
    quality: "Achhi quality",
    support: "Behtar madad",
    categoryLabel: "HAMARI PRODUCTS",
    categoryTitle: "Products Ki Categories",
    categoryDesc: "Apni zaroorat ke mutabiq category select karein.",
    categories: [
      ["Health & Care", "Sehat aur dekh bhaal ki rozana istemal ki cheezen."],
      ["Soap & Hygiene", "Sabun aur safai ki zaroori cheezen."],
      ["Household Items", "Ghar ke rozana istemal ki cheezen."],
      ["General Store", "Dukaan aur customers ki zaroorat ka samaan."],
    ],
    aboutLabel: "FAJAR TRADERS KE BARE MEIN",
    aboutTitle: "Dukaan ka samaan lena ab aur asaan.",
    aboutDesc:
      "Fajar Traders ka maqsad local dukandaron ke liye wholesale shopping ko asaan banana hai. Hum rozana istemal ki products aur saaf maloomat dene par tawajjo dete hain.",
    features: [
      "Products ki maloomat ek jagah",
      "Box size aur price ki wazeh tafseel",
      "Order ki hamari team ki taraf se tasdeeq",
    ],
    processLabel: "KAAM KARNE KA TAREEQA",
    processTitle: "Sirf teen asaan steps",
    processDesc: "Order karna mushkil nahi hona chahiye.",
    steps: [
      ["Products dekhein", "Category chunein aur available products dekhein."],
      ["Apni zaroorat chunein", "Products aur boxes ki tadaad select karein."],
      ["Hamari team se rabita karein", "Apna order bhejein, hamari team aap ki madad karegi."],
    ],
    contactLabel: "HUM AAP KI MADAD KE LIYE HAIN",
    contactTitle: "Order mein madad chahiye?",
    contactDesc: "Koi sawal hai ya madad chahiye? Fajar Traders ki team se rabita karein.",
    contactButton: "Fajar Traders Se Rabita Karein",
    footerText: "Aap ka bharosaymand wholesale partner.",
    rights: "Tamam huqooq mehfooz hain.",
  },
};

const categoryIcons = [
  <Heart size={29} strokeWidth={1.6} />,
  <Sparkles size={29} strokeWidth={1.6} />,
  <Package size={29} strokeWidth={1.6} />,
  <ShoppingBasket size={29} strokeWidth={1.6} />,
];

function App() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[lang];
  const rtl = lang === "ur";

  const navLinks = [
    { label: t.nav[0], href: "#home" },
    { label: t.nav[1], href: "#categories" },
    { label: t.nav[2], href: "#about" },
    { label: t.nav[3], href: "#contact" },
  ];

  return (
    <div className={`app ${rtl ? "rtl" : ""}`} dir={rtl ? "rtl" : "ltr"}>
      <header className="header">
        <div className="container nav-container">
          <a href="#home" className="brand">
            <div className="brand-icon"><Package size={25} /></div>
            <div className="brand-text">
              <strong>FAJAR TRADERS</strong>
              <span>WHOLESALE & SUPPLIES</span>
            </div>
          </a>

          <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map((link) => (
              <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="language-switch">
              <Globe size={16} />
              <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Select language">
                <option value="en">English</option>
                <option value="ur">اردو</option>
                <option value="roman">Roman Urdu</option>
              </select>
            </div>

            <a href="#contact" className="nav-contact">
              {t.contact} <ArrowRight size={16} />
            </a>

            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow"><span className="eyebrow-line" />{t.eyebrow}</div>
              <h1>{t.heading}</h1>
              <p className="hero-description">{t.description}</p>

              <div className="hero-buttons">
                <a href="#categories" className="btn btn-primary">{t.explore}<ArrowRight size={18} /></a>
                <a href="#contact" className="btn btn-outline">{t.contact}</a>
              </div>

              <div className="hero-trust">
                <div className="trust-item"><CheckCircle2 /><span>{t.delivery}</span></div>
                <div className="trust-item"><ShieldCheck /><span>{t.quality}</span></div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-circle" />
              <div className="floating-tag tag-top"><Package size={18} /><span>Wholesale</span></div>
              <div className="box-scene">
                <div className="box box-back"><div className="box-tape" /><span>FAJAR</span></div>
                <div className="box box-front"><div className="box-tape" /><span>TRADERS</span><Package size={36} /></div>
                <div className="box box-small"><div className="box-tape" /><span>SUPPLY</span></div>
              </div>
              <div className="floating-tag tag-bottom"><ShieldCheck size={18} /><span>Trusted Supply</span></div>
              <div className="visual-decoration decoration-one" />
              <div className="visual-decoration decoration-two" />
            </div>
          </div>
        </section>

        <section className="benefit-strip">
          <div className="container benefit-grid">
            <div className="benefit-item"><Package /><div><strong>{t.delivery}</strong><span>Dependable service</span></div></div>
            <div className="benefit-item"><ShieldCheck /><div><strong>{t.quality}</strong><span>Carefully selected products</span></div></div>
            <div className="benefit-item"><Phone /><div><strong>{t.support}</strong><span>We are ready to help</span></div></div>
            <div className="benefit-item"><Truck /><div><strong>Wholesale service</strong><span>For local shopkeepers</span></div></div>
          </div>
        </section>

        <section className="section categories-section" id="categories">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">{t.categoryLabel}</span>
              <h2>{t.categoryTitle}</h2>
              <p>{t.categoryDesc}</p>
            </div>

            <div className="category-grid">
              {t.categories.map((category, index) => (
                <article className="category-card" key={category[0]}>
                  <div className="category-icon">{categoryIcons[index]}</div>
                  <span className="category-number">0{index + 1}</span>
                  <h3>{category[0]}</h3>
                  <p>{category[1]}</p>
                  <a href="#contact" className="category-link">{t.contact}<ArrowRight size={17} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-card-main">
                <div className="about-card-icon"><Package size={42} /></div>
                <span>FAJAR TRADERS</span>
                <strong>Wholesale & Supplies</strong>
                <div className="about-card-line" />
                <div className="about-card-dots"><i /><i /><i /></div>
              </div>
              <div className="about-stamp"><ShieldCheck size={26} /><span>Trusted<br />Partner</span></div>
              <div className="about-small-circle" />
            </div>

            <div className="about-content">
              <span className="section-label">{t.aboutLabel}</span>
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutDesc}</p>
              <ul className="feature-list">
                {t.features.map((feature) => (
                  <li key={feature}><CheckCircle2 size={20} />{feature}</li>
                ))}
              </ul>
              <a href="#contact" className="btn btn-primary">{t.contact}<ArrowRight size={18} /></a>
            </div>
          </div>
        </section>

        <section className="section process-section">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">{t.processLabel}</span>
              <h2>{t.processTitle}</h2>
              <p>{t.processDesc}</p>
            </div>

            <div className="process-grid">
              {t.steps.map((step, index) => (
                <article className="process-card" key={step[0]}>
                  <div className="step-number">0{index + 1}</div>
                  <div className="step-line" />
                  <h3>{step[0]}</h3>
                  <p>{step[1]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div className="contact-icon"><Phone size={30} /></div>
            <div className="contact-copy">
              <span>{t.contactLabel}</span>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactDesc}</p>
            </div>
            <a href="tel:+920000000000" className="btn btn-light">
              {t.contactButton}<ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="brand footer-brand">
            <div className="brand-icon"><Package size={24} /></div>
            <div className="brand-text"><strong>FAJAR TRADERS</strong><span>WHOLESALE & SUPPLIES</span></div>
          </a>
          <p>{t.footerText}</p>
          <span>© {new Date().getFullYear()} Fajar Traders. {t.rights}</span>
        </div>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
