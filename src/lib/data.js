// ─── SITE CONFIG ────────────────────────────────────────────────
export const siteConfig = {
  name: "Kanha Driving School",
  tagline: "Where Safe Driving Begins",
  phone: "8306630317",
  phoneSecondary: "9516667030",
  phoneDisplay: "8306630317, 9516667030",
  whatsapp: "918306630317",
  email: "info@kanhadrivingschool.com",
  address: "Plot No. 14, Riddhi Siddhi Nagar, Near Muhana Mandi Gate No. 1, Sanganer, Jaipur - 302029",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.428751509653!2d75.7155!3d26.8062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db57db7159781%3A0xe54d241772f41656!2sMuhana%20Mandi%20Road%2C%20Jaipur%2C%20Rajasthan%20302029!5e0!3m2!1sen!2sin!4v1717750000000!5m2!1sen!2sin",
  socialLinks: {
    facebook: "https://facebook.com/kanhadrivingschool",
    instagram: "https://instagram.com/kanhadrivingschool",
    youtube: "https://youtube.com/kanhadrivingschool",
  },
};

// ─── NAV LINKS ───────────────────────────────────────────────────
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Why Us", href: "/why-choose-us" },
  { label: "Services", href: "/services" },
  { label: "Courses & Pricing", href: "/courses" },
  // { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

// ─── STATS ───────────────────────────────────────────────────────
export const stats = [
  { value: "15+", label: "Years of Experience" },
  { value: "12,000+", label: "Students Trained" },
  { value: "99%", label: "First-Try Pass Rate" },
];

// ─── WHY CHOOSE US ───────────────────────────────────────────────
export const features = [
  {
    icon: "FaAward",
    title: "RTO Certified Instructors",
    desc: "All our instructors are government-certified with 5+ years of professional teaching experience.",
  },
  {
    icon: "FaCar",
    title: "Modern Dual-Control Cars",
    desc: "Train on latest models equipped with dual braking for maximum safety during lessons.",
  },
  {
    icon: "FaCalendarAlt",
    title: "Flexible Scheduling",
    desc: "Book morning, evening, or weekend slots that fit around your work and lifestyle.",
  },
  {
    icon: "FaFileContract",
    title: "RTO Paperwork Assistance",
    desc: "We handle all your license documentation, LL test prep, and RTO appointment booking.",
  },
  {
    icon: "FaShieldAlt",
    title: "100% Safety First",
    desc: "Fully insured vehicles, sanitized after each session, and thorough safety protocols.",
  },
  {
    icon: "FaUserCheck",
    title: "Personalized Learning",
    desc: "Customized lesson plans based on your current skill level and learning pace.",
  },
];

// ─── SERVICES ────────────────────────────────────────────────────
export const services = [
  {
    title: "Car Driving Practice",
    desc: "Learn to drive manual and automatic cars with our certified instructors in a structured 15-day course covering dual-control training and on-road safety.",
    img: "/gallery/5.jpeg",
    badge: "Most Popular",
  },
  {
    title: "Two-Wheeler Driving Practice",
    desc: "Master scooters and motorcycles with our dedicated two-wheeler training program covering traffic rules, balancing, and defensive riding.",
    img: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&q=80",
    badge: "100% Hands-on",
  },
  {
    title: "Vehicle Maintenance Classes",
    desc: "Gain essential knowledge on basic mechanics, checking oil, engine health, changing tires, and diagnosing minor issues confidently.",
    img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80",
    badge: "Essential Skill",
  },
];

// ─── COURSES / PRICING ───────────────────────────────────────────
export const courses = [
  {
    name: "Sedan Training",
    price: "₹2,600",
    duration: "15 Days",
    lessons: "15 Sessions (8 KM per day)",
    features: [
      "8 KM driving practice per day",
      "Practical on-road training",
      "Dual-control sedan vehicles",
      "Basic car controls & safety",
      "Parking & reverse practice",
      "RTO license assistance",
    ],
    highlight: true,
    badge: "Popular Choice",
  },
  {
    name: "SUV Training",
    price: "₹3,500",
    duration: "15 Days",
    lessons: "15 Sessions (8 KM per day)",
    features: [
      "8 KM driving practice per day",
      "Practical on-road training",
      "Premium dual-control SUV vehicles",
      "Advanced traffic maneuvers",
      "Hilly terrain & slope control",
      "RTO license assistance & LL prep",
    ],
    highlight: false,
    badge: "Premium Experience",
  },
];

// ─── GALLERY ─────────────────────────────────────────────────────
export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80", alt: "Student learning to drive at Kanha Driving School" },
  { src: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80", alt: "Certified driving instructor with student" },
  { src: "https://images.unsplash.com/photo-1593055357429-62b4c4e8e5b5?w=800&q=80", alt: "Driving training session on highway" },
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", alt: "Car interior dashboard during lesson" },
  { src: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&q=80", alt: "Two-wheeler riding training lessons" },
  { src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80", alt: "Fleet of Kanha Driving School training cars" },
  { src: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?w=800&q=80", alt: "Happy student receiving driving license" },
  { src: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&q=80", alt: "Classroom road safety training session" },
  { src: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80", alt: "Reverse parking training practice" },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────
export const testimonials = [
  {
    name: "Priya Sharma",
    role: "Software Engineer, Jaipur",
    text: "I was terrified of driving for years. The instructors at Kanha Driving School were so patient and encouraging. I passed my driving test on the first attempt!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c117?w=100&q=80",
  },
  {
    name: "Rahul Meena",
    role: "College Student, Jaipur",
    text: "Best driving school in Jaipur, no doubt. The dual-control cars made me feel safe while learning. Got my license within a month!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    name: "Anita Gupta",
    role: "Homemaker, Jaipur",
    text: "The flexible scheduling was perfect for me. I took early morning classes and the instructor was always on time. Highly recommend Kanha Driving School!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    name: "Vikram Singh",
    role: "Business Owner, Jaipur",
    text: "They handled everything — LL test, RTO appointment, paperwork. I just had to show up and drive. Worth every rupee.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
];

// ─── FAQ ─────────────────────────────────────────────────────────
export const faqs = [
  {
    q: "What documents do I need to enroll?",
    a: "You'll need a valid Aadhaar card, one passport-size photo, and your Learner's Licence (LL). If you don't have an LL, we'll help you get one as part of our service.",
  },
  {
    q: "What is the minimum age to join?",
    a: "For cars, the minimum age is 18 years. For two-wheelers, it's 16 years with parental consent.",
  },
  {
    q: "Do you provide pickup and drop for lessons?",
    a: "Yes! We offer convenient home pickup and drop within a 5 km radius of our training centers for select packages.",
  },
  {
    q: "How long does it take to get a driving licence?",
    a: "Typically 30–45 days from enrollment — including LL issuance, practical training, and the final RTO driving test.",
  },
  {
    q: "Can I learn on an automatic car?",
    a: "Absolutely. We have both manual and automatic training vehicles available. Just let us know your preference at enrollment.",
  },
  {
    q: "What if I fail the RTO driving test?",
    a: "We provide additional practice sessions if you are enrolled in our Sedan or SUV Training packages.",
  },
];
