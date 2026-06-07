// ─── SITE CONFIG ────────────────────────────────────────────────
export const siteConfig = {
  name: "Kanha Driving School",
  tagline: "Where Safe Driving Begins",
  phone: "+91 98290 12345",
  whatsapp: "919829012345",
  email: "info@kanhadrivingschool.com",
  address: "Plot No. 12, Malviya Nagar, Near Calgiri Hospital, Jaipur, Rajasthan 302017",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.8872957176166!2d75.807833!3d26.8435163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db66e67cfcf43%3A0xc48c081e2207b1a2!2sMalviya%20Nagar%2C%20Jaipur%2C%20Rajasthan%20302017!5e0!3m2!1sen!2sin!4v1717750000000!5m2!1sen!2sin",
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
    title: "Car Driving Lessons",
    desc: "Learn to drive manual and automatic cars with patient, certified instructors in a structured, confidence-building program.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    badge: "Most Popular",
  },
  {
    title: "Two-Wheeler Training",
    desc: "Master scooters and motorcycles with our dedicated two-wheeler program covering balance, traffic rules, and highway safety.",
    img: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&q=80",
    badge: null,
  },
  {
    title: "Defensive Driving",
    desc: "Advanced techniques for handling emergencies, bad weather, night driving, and highway conditions confidently.",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    badge: "Advanced",
  },
  {
    title: "LL Test Preparation",
    desc: "Comprehensive preparation for the Learner's Licence written test with mock tests, traffic sign training, and RTO rule guidance.",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
    badge: null,
  },
  {
    title: "License Assistance",
    desc: "End-to-end RTO documentation support — from LL application to final driving test appointment and license collection.",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
    badge: null,
  },
  {
    title: "Refresher Courses",
    desc: "Already know how to drive but lost confidence? Our refresher program rebuilds your skills and comfort in just a few sessions.",
    img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80",
    badge: null,
  },
];

// ─── COURSES / PRICING ───────────────────────────────────────────
export const courses = [
  {
    name: "Starter Pack",
    price: "₹2,999",
    duration: "7 Days",
    lessons: "7 Sessions (1 hr each)",
    features: [
      "Basic car controls & road sense",
      "Parking & turning practice",
      "LL test study material",
      "Certified instructor",
      "Flexible timing",
    ],
    highlight: false,
    badge: null,
  },
  {
    name: "Elite Program",
    price: "₹5,499",
    duration: "21 Days",
    lessons: "21 Sessions (1 hr each)",
    features: [
      "Complete driving curriculum",
      "Highway & night driving",
      "Defensive driving basics",
      "RTO paperwork assistance",
      "Mock driving test",
      "Priority slot booking",
    ],
    highlight: true,
    badge: "Best Value",
  },
  {
    name: "Premium Mastery",
    price: "₹8,999",
    duration: "30 Days",
    lessons: "30 Sessions (1 hr each)",
    features: [
      "Everything in Elite",
      "Advanced defensive driving",
      "Personal instructor assigned",
      "Full RTO license handling",
      "Free refresher session (6 months)",
      "Certificate of completion",
    ],
    highlight: false,
    badge: "Most Complete",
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
    a: "For cars, the minimum age is 18 years. For two-wheelers under 50cc, it's 16 years with parental consent.",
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
    a: "We provide additional practice sessions at no extra cost if you're enrolled in our Elite or Premium Mastery packages.",
  },
];
