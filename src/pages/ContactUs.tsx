import { Globe, Mail, MapPin, Phone } from 'lucide-react';

const registeredAddress =
  'Ambigo Health Care Private Limited, RTIH, JNTUA College of Engineering Anantapur, Anantapur, Andhra Pradesh 515002';

const ContactUs = () => (
  <>
    <div className="h-20" />
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900">Contact Ambigo</h1>
        <p className="mt-3 text-slate-600">Our support team is here to help with questions and concerns.</p>
      </header>

      <section className="grid gap-8 md:grid-cols-2" aria-label="Company contact details">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">Contact Information</h2>
          <ul className="space-y-5 text-slate-700">
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 shrink-0 text-orange-500" size={20} />
              <span><strong>Registered office:</strong> {registeredAddress}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="shrink-0 text-orange-500" size={20} />
              <span><strong>Phone:</strong> <a href="tel:+918958138102">+91 8958138102</a></span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="shrink-0 text-orange-500" size={20} />
              <span><strong>Email:</strong> <a href="mailto:ambigo.in@gmail.com">ambigo.in@gmail.com</a></span>
            </li>
            <li className="flex items-center gap-3">
              <Globe className="shrink-0 text-orange-500" size={20} />
              <span><strong>Website:</strong> <a href="https://www.ambigo.in">www.ambigo.in</a></span>
            </li>
          </ul>
          <p className="mt-6 font-semibold text-slate-800">CIN: U86909AP2025PTC118664</p>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-orange-50/60 p-8">
          <h2 className="text-2xl font-bold text-slate-900">Partner with us</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Ambigo is a technology aggregator. Ambulances are owned and operated by independent
            partners. Verification is mandatory before any partner goes live.
          </p>
          <a
            href="/partner-verification-compliance.html"
            className="mt-5 inline-block font-bold text-orange-700 underline underline-offset-4"
          >
            Partner Verification &amp; Compliance
          </a>
          <p className="mt-6 text-sm text-slate-600">
            For a life-threatening emergency, also call 108 or 112.
          </p>
        </div>
      </section>
    </main>
  </>
);

export default ContactUs;
