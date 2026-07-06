"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Globe2,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const featuredCollection = [
  {
    name: "حذاء كلاسيكي فاخر",
    price: "٢٩,٩٩٠ د.ج",
    sizes: "39-44",
    colors: "أسود - ذهبي",
    badge: "حصري",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "حذاء رياضي احترافي",
    price: "٢٤,٩٩٠ د.ج",
    sizes: "38-43",
    colors: "أبيض - رمادي",
    badge: "الأكثر طلبًا",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "حذاء جلدي رسمي",
    price: "٣٤,٩٩٠ د.ج",
    sizes: "40-45",
    colors: "بني داكن",
    badge: "مميز",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "حذاء كاجوال",
    price: "١٩,٩٩٠ د.ج",
    sizes: "37-42",
    colors: "أبيض - أسود",
    badge: "جديد",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "حذاء نسائي أنيق",
    price: "٢٦,٩٩٠ د.ج",
    sizes: "36-41",
    colors: "بيج - ذهبي",
    badge: "نسائي",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "حذاء رياضي نسائي",
    price: "٢٢,٩٩٠ د.ج",
    sizes: "35-40",
    colors: "رمادي - وردي",
    badge: "رياضي",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
];

const benefits: Array<{ title: string; description: string; icon: LucideIcon }> = [
  {
    title: "جودة عالية",
    description: "مواد فاخرة ومقاسات مريحة تعطيك أناقة مستدامة يوميًا.",
    icon: ShieldCheck,
  },
  {
    title: "توصيل سريع",
    description: "توصيل إلى جميع ولايات الجزائر خلال أيام قليلة بموثوقية عالية.",
    icon: Truck,
  },
  {
    title: "الدفع عند الاستلام",
    description: "خيار آمن ومريح يتيح لك تجربة المنتج قبل الدفع.",
    icon: Wallet,
  },
  {
    title: "ضمان الجودة",
    description: "نضمن لك راحة ومتانة مع خدمة ما بعد البيع المميزة.",
    icon: CheckCircle2,
  },
];

const bestSellers = [
  {
    name: "القبعة الفاخرة",
    subtitle: "مزيج بين الكلاسيكية والحداثة",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "الخطوة الأنيقة",
    subtitle: "قمة الراحة مع لمسة عصرية",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "الليلة الذهبية",
    subtitle: "تصميم فاخر للأحداث الخاصة",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80",
  },
];

const reviews = [
  {
    text: "أحببت التميز في التصميم والراحة، والطلب كان سريعًا جدًا من الجزائر.",
    author: "سارة ب.، الجزائر",
  },
  {
    text: "الخامة ممتازة واللون يليق بكل مناسبة، وشعرت بالثقة عند ارتدائه.",
    author: "يوسف م.، قسنطينة",
  },
  {
    text: "المنتج تجاوز توقعاتي، ومن أفضل الأحذية التي اشتريتها لهذا الموسم.",
    author: "ليلى ز.، وهران",
  },
];

const faqs = [
  {
    question: "هل يمكن استبدال المنتج؟",
    answer: "نعم، نقدم خدمة استبدال خلال 7 أيام من الاستلام إذا كان المنتج بحالته الأصلية.",
  },
  {
    question: "كم تستغرق مدة التوصيل؟",
    answer: "تتراوح مدة التوصيل بين 2 إلى 5 أيام حسب الولاية وسرعة التوصيل.",
  },
  {
    question: "هل الدفع عند الاستلام متوفر؟",
    answer: "نعم، هذا الخيار متاح في معظم الولايات مع خدمة توصيل آمنة وموثوقة.",
  },
];

export function LuxuryLandingPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(212,175,55,0.18),_transparent_30%),linear-gradient(135deg,_#050505_0%,_#111111_50%,_#060606_100%)] text-stone-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="#top" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-300">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-[0.3em] text-white">خطوة</p>
              <p className="text-xs text-stone-400">أناقة تبدأ من خطواتك</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-stone-300 md:flex">
            <Link href="#collection" className="transition hover:text-amber-300">المجموعة</Link>
            <Link href="#why-us" className="transition hover:text-amber-300">لماذا نحن</Link>
            <Link href="#reviews" className="transition hover:text-amber-300">الآراء</Link>
            <Link href="#contact" className="transition hover:text-amber-300">تواصل</Link>
          </nav>
          <a
            href="https://wa.me/213XXXXXXXXX?text=السلام%20عليكم،%20أريد%20الاستفسار%20عن%20الأحذية."
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-300 transition hover:bg-amber-400/20 md:inline-flex"
          >
            اطلب عبر واتساب
          </a>
          <button className="rounded-full border border-white/15 p-2 text-stone-200 md:hidden" aria-label="فتح القائمة">
            <Menu size={18} />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm text-amber-200">
              <Sparkles size={16} />
              أحدث المجموعات الفاخرة
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              اكتشف مجموعتنا الجديدة من الأحذية
            </h1>
            <p className="mt-6 text-lg leading-8 text-stone-300 sm:text-xl">
              تصاميم عصرية، جودة عالية، وراحة تدوم طوال اليوم. تجربة تسوق فاخرة مصممة للرجال والنساء في الجزائر.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#collection"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-black transition hover:bg-amber-300"
              >
                تصفح المجموعة <ArrowLeft size={18} />
              </a>
              <a
                href="https://wa.me/213XXXXXXXXX?text=السلام%20عليكم،%20أريد%20الاستفسار%20عن%20الأحذية."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle size={18} /> اطلب عبر WhatsApp
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-stone-400">
              <span className="rounded-full border border-white/10 px-3 py-1">شحن سريع</span>
              <span className="rounded-full border border-white/10 px-3 py-1">دفع عند الاستلام</span>
              <span className="rounded-full border border-white/10 px-3 py-1">ضمان 6 أشهر</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-400/30 via-transparent to-white/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/8 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
              <div className="rounded-[1.5rem] border border-white/10 bg-black/70 p-4 sm:p-6">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80"
                  alt="حذاء فاخر من علامة خطوة"
                  className="w-full rounded-[1.25rem] object-cover"
                />
              </div>
            </div>
          </motion.div>
        </section>

        <section id="collection" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Featured Collection</p>
              <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">مجموعة مختارة بعناية</h2>
            </div>
            <p className="max-w-2xl text-stone-400">أحذية مصممة لتمنحك أناقة احترافية مع راحة يومية لا تضاهى.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredCollection.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group rounded-[1.5rem] border border-white/10 bg-stone-950/70 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.28)]"
              >
                <div className="mb-4 overflow-hidden rounded-[1.25rem] border border-white/10 bg-gradient-to-br from-stone-900 to-stone-800 p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-48 w-full rounded-[1rem] object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs text-amber-200">
                    {item.badge}
                  </span>
                  <span className="text-lg font-semibold text-white">{item.price}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                <div className="mt-4 space-y-2 text-sm text-stone-400">
                  <p>المقاسات: {item.sizes}</p>
                  <p>الألوان: {item.colors}</p>
                </div>
                <a
                  href="https://wa.me/213XXXXXXXXX?text=السلام%20عليكم،%20أريد%20طلب%20الحذاء%20المحدد."
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 px-4 py-2 text-sm font-medium text-amber-300 transition hover:bg-amber-400/10"
                >
                  اطلب الآن <ArrowLeft size={16} />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="why-us" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Why Choose Us</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">لماذا يختار العملاء خطوة؟</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
                >
                  <div className="mb-4 inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 p-3 text-amber-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-400">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="bestsellers" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Best Sellers</p>
              <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">الأكثر مبيعًا هذا الشهر</h2>
            </div>
            <p className="max-w-2xl text-stone-400">اختيارنا المميز يجمع بين الأناقة والراحة في كل خطوة.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {bestSellers.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-stone-900 to-stone-950"
              >
                <div className="h-56 bg-[linear-gradient(135deg,_rgba(212,175,55,0.35),_rgba(255,255,255,0.04))] p-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full rounded-[1.25rem] object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-white">{item.name}</h3>
                  <p className="mt-3 text-stone-400">{item.subtitle}</p>
                  <a
                    href="https://wa.me/213XXXXXXXXX?text=السلام%20عليكم،%20أريد%20الاستفسار%20عن%20الأحذية%20الأكثر%20مبيعًا."
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-300"
                  >
                    اطلب عبر واتساب <ArrowLeft size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="reviews" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Customer Reviews</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">آراء عملائنا المميزين</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <motion.blockquote
                key={review.author}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <p className="text-lg leading-8 text-stone-300">“{review.text}”</p>
                <footer className="mt-6 text-sm font-semibold text-amber-300">{review.author}</footer>
              </motion.blockquote>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-amber-400/20 bg-[linear-gradient(135deg,_rgba(212,175,55,0.2),_rgba(255,255,255,0.04))] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300">التوصيل</p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">التوصيل إلى جميع ولايات الجزائر</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-300">
                  نوفر خدمة التوصيل السريع مع إمكانية الدفع عند الاستلام، حتى تصل الأحذية الفاخرة إلى بابك بسهولة وأمان.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/60 p-6">
                <div className="flex items-center gap-3 text-amber-300">
                  <MapPin size={22} />
                  <span className="text-lg font-semibold">خدمة شحن واسعة في الجزائر</span>
                </div>
                <div className="mt-4 space-y-3 text-sm text-stone-300">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span>الجزائر العاصمة</span>
                    <span>24 ساعة</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span>وهران</span>
                    <span>48 ساعة</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span>قسنطينة</span>
                    <span>48 ساعة</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>سائر الولايات</span>
                    <span>2-5 أيام</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300">FAQ</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">الأسئلة الشائعة</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-white">
                  {faq.question}
                  <ChevronDown size={18} className="text-amber-300" />
                </summary>
                <p className="mt-3 text-sm leading-7 text-stone-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-stone-950/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.28)] lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Contact</p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">تواصل معنا</h2>
                <p className="mt-5 text-lg leading-8 text-stone-400">
                  نحن هنا لمساعدتك في اختيار الحذاء المثالي وتقديم لك تجربة شراء فاخرة وسهلة.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <a href="https://wa.me/213XXXXXXXXX?text=السلام%20عليكم،%20أريد%20الاستفسار%20عن%20الأحذية." target="_blank" rel="noreferrer" className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5 transition hover:border-amber-400/40 hover:bg-amber-400/10">
                  <div className="mb-3 inline-flex rounded-full bg-amber-400/10 p-3 text-amber-300"><MessageCircle size={20} /></div>
                  <h3 className="text-lg font-semibold text-white">واتساب</h3>
                  <p className="mt-2 text-sm text-stone-400">+213 XX XXX XX XX</p>
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5 transition hover:border-amber-400/40 hover:bg-amber-400/10">
                  <div className="mb-3 inline-flex rounded-full bg-amber-400/10 p-3 text-amber-300"><Globe2 size={20} /></div>
                  <h3 className="text-lg font-semibold text-white">فيسبوك</h3>
                  <p className="mt-2 text-sm text-stone-400">خطوة | Luxury Shoes</p>
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5 transition hover:border-amber-400/40 hover:bg-amber-400/10">
                  <div className="mb-3 inline-flex rounded-full bg-amber-400/10 p-3 text-amber-300"><Send size={20} /></div>
                  <h3 className="text-lg font-semibold text-white">إنستغرام</h3>
                  <p className="mt-2 text-sm text-stone-400">@khatawah.shoes</p>
                </a>
                <div className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5">
                  <div className="mb-3 inline-flex rounded-full bg-amber-400/10 p-3 text-amber-300"><MapPin size={20} /></div>
                  <h3 className="text-lg font-semibold text-white">الموقع</h3>
                  <p className="mt-2 text-sm text-stone-400">الجزائر، الجزائر العاصمة</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <a
        href="https://wa.me/213XXXXXXXXX?text=السلام%20عليكم،%20أريد%20الاستفسار%20عن%20الأحذية."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white shadow-[0_15px_45px_rgba(37,211,102,0.35)] md:hidden"
      >
        <MessageCircle size={18} /> طلب عبر واتساب
      </a>

      <footer className="border-t border-white/10 bg-black/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-stone-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-lg font-semibold text-white">خطوة</p>
            <p>© 2026 خطوة. جميع الحقوق محفوظة.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="#collection" className="transition hover:text-amber-300">المجموعة</Link>
            <Link href="#why-us" className="transition hover:text-amber-300">لماذا نحن</Link>
            <Link href="#contact" className="transition hover:text-amber-300">تواصل</Link>
          </div>
          <div className="flex gap-3">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-amber-300"><Send size={18} /></a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="transition hover:text-amber-300"><Globe2 size={18} /></a>
            <a href="https://wa.me/213XXXXXXXXX?text=السلام%20عليكم،%20أريد%20الاستفسار%20عن%20الأحذية." target="_blank" rel="noreferrer" className="transition hover:text-amber-300"><MessageCircle size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
