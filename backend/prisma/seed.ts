/**
 * Database seed script.
 * Populates the database with realistic mock data for development.
 * Run: npx prisma db seed
 */
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

function hash(pw: string) {
  return crypto.createHash("sha256").update(pw).digest("hex");
}

// ─── Subjects ─────────────────────────────────────────────────────────────────
const subjects = [
  { name: "Mathematics", slug: "math", icon: "📐" },
  { name: "Physics", slug: "physics", icon: "⚛️" },
  { name: "Chemistry", slug: "chemistry", icon: "🧪" },
  { name: "Biology", slug: "biology", icon: "🧬" },
  { name: "English", slug: "english", icon: "📝" },
  { name: "Computer Science", slug: "computer-science", icon: "💻" },
  { name: "Economics", slug: "economics", icon: "📊" },
  { name: "Hindi", slug: "hindi", icon: "🔤" },
  { name: "Accountancy", slug: "accountancy", icon: "📒" },
  { name: "History", slug: "history", icon: "📜" },
  { name: "Geography", slug: "geography", icon: "🌍" },
  { name: "Music", slug: "music", icon: "🎵" },
  { name: "Art & Design", slug: "art-design", icon: "🎨" },
  { name: "French", slug: "french", icon: "🇫🇷" },
  { name: "IELTS Preparation", slug: "ielts", icon: "🎓" },
];

// ─── Tutor Data ───────────────────────────────────────────────────────────────
const tutorData = [
  {
    name: "Ananya Sharma",
    email: "ananya@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya",
    headline: "IIT Graduate | Expert Math & Physics Tutor",
    bio: "With over 8 years of teaching experience, I specialize in making complex mathematical concepts intuitive. I've helped 200+ students crack competitive exams including JEE and Olympiads. My teaching methodology focuses on building strong fundamentals before tackling advanced problems.",
    experience: 8,
    hourlyRate: 800,
    city: "Delhi",
    state: "Delhi",
    teachingMode: "BOTH",
    avgRating: 4.9,
    totalReviews: 47,
    totalStudents: 210,
    responseTime: "within 1 hour",
    subjectSlugs: ["math", "physics"],
  },
  {
    name: "Rajesh Kumar",
    email: "rajesh@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
    headline: "Senior Chemistry Professor | 15+ Years Experience",
    bio: "Former assistant professor at Delhi University. I bring a research-oriented approach to teaching Chemistry. Whether it's organic, inorganic, or physical chemistry, I break down reactions and mechanisms into easy-to-understand steps. Ideal for Class 11-12 and competitive exam preparation.",
    experience: 15,
    hourlyRate: 1200,
    city: "Delhi",
    state: "Delhi",
    teachingMode: "OFFLINE",
    avgRating: 4.7,
    totalReviews: 38,
    totalStudents: 180,
    responseTime: "within 2 hours",
    subjectSlugs: ["chemistry", "physics"],
  },
  {
    name: "Priya Patel",
    email: "priya@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    headline: "IELTS Band 9 | English Communication Expert",
    bio: "Certified TESOL instructor with experience teaching ESL students from 30+ countries. I help students achieve their target IELTS scores through structured practice and personalized feedback. My students consistently score Band 7+ with focused preparation strategies.",
    experience: 6,
    hourlyRate: 600,
    city: "Mumbai",
    state: "Maharashtra",
    teachingMode: "ONLINE",
    avgRating: 4.8,
    totalReviews: 92,
    totalStudents: 450,
    responseTime: "within 30 minutes",
    subjectSlugs: ["english", "ielts", "french"],
  },
  {
    name: "Vikram Singh",
    email: "vikram@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
    headline: "Full-Stack Developer & CS Educator",
    bio: "Software engineer at a leading tech company turned educator. I teach programming, data structures, algorithms, and web development. My practical, project-based approach ensures students don't just learn theory but build real applications. Available for both school-level CS and professional upskilling.",
    experience: 10,
    hourlyRate: 1000,
    city: "Bangalore",
    state: "Karnataka",
    teachingMode: "ONLINE",
    avgRating: 4.9,
    totalReviews: 63,
    totalStudents: 320,
    responseTime: "within 1 hour",
    subjectSlugs: ["computer-science", "math"],
  },
  {
    name: "Meera Iyer",
    email: "meera@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meera",
    headline: "Passionate Biology Teacher | NEET Specialist",
    bio: "Dedicated biology educator with a knack for making cell biology and genetics fascinating. 5 years of focused NEET coaching with a track record of students securing top 500 ranks. I use visual learning aids, mnemonics, and real-world examples to ensure deep understanding.",
    experience: 5,
    hourlyRate: 700,
    city: "Chennai",
    state: "Tamil Nadu",
    teachingMode: "BOTH",
    avgRating: 4.6,
    totalReviews: 28,
    totalStudents: 95,
    responseTime: "within 3 hours",
    subjectSlugs: ["biology", "chemistry"],
  },
  {
    name: "Arjun Reddy",
    email: "arjun@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
    headline: "Economics & Business Studies Expert",
    bio: "MBA from IIM Ahmedabad with a passion for teaching. I make economics relatable through case studies and current events. Strong command over both micro and macroeconomics, with special focus on board exam preparation and competitive exam economics sections.",
    experience: 7,
    hourlyRate: 900,
    city: "Hyderabad",
    state: "Telangana",
    teachingMode: "BOTH",
    avgRating: 4.5,
    totalReviews: 31,
    totalStudents: 140,
    responseTime: "within 2 hours",
    subjectSlugs: ["economics", "accountancy"],
  },
  {
    name: "Sneha Gupta",
    email: "sneha@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
    headline: "Creative Hindi & Literature Teacher",
    bio: "Published author and experienced Hindi teacher. I bring literature to life through storytelling and creative exercises. Whether it's grammar fundamentals or advanced literary analysis, my classes are interactive and engaging. Special expertise in CBSE and ICSE Hindi curriculum.",
    experience: 12,
    hourlyRate: 500,
    city: "Jaipur",
    state: "Rajasthan",
    teachingMode: "OFFLINE",
    avgRating: 4.7,
    totalReviews: 44,
    totalStudents: 200,
    responseTime: "within 4 hours",
    subjectSlugs: ["hindi", "english"],
  },
  {
    name: "Karthik Nair",
    email: "karthik@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Karthik",
    headline: "Competitive Math | Olympiad Coach",
    bio: "International Math Olympiad silver medalist. I train students for mathematical competitions at national and international levels. My teaching goes beyond formulas — I develop mathematical thinking and problem-solving intuition. Also excellent for JEE Advanced mathematics preparation.",
    experience: 9,
    hourlyRate: 1500,
    city: "Pune",
    state: "Maharashtra",
    teachingMode: "ONLINE",
    avgRating: 5.0,
    totalReviews: 22,
    totalStudents: 75,
    responseTime: "within 1 hour",
    subjectSlugs: ["math"],
  },
  {
    name: "Fatima Khan",
    email: "fatima@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima",
    headline: "History & Geography | Humanities Expert",
    bio: "MA in History from JNU with specialization in Modern Indian History. I make history engaging through primary source analysis and debate-style discussions. Strong track record with UPSC aspirants and board exam students. Geography taught with a focus on maps and current affairs integration.",
    experience: 11,
    hourlyRate: 650,
    city: "Delhi",
    state: "Delhi",
    teachingMode: "BOTH",
    avgRating: 4.8,
    totalReviews: 56,
    totalStudents: 280,
    responseTime: "within 2 hours",
    subjectSlugs: ["history", "geography"],
  },
  {
    name: "Rohan Mehta",
    email: "rohan@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
    headline: "Music Theory & Instrument Instructor",
    bio: "Trained classical musician and certified music theory instructor. I teach piano, guitar, and Indian classical vocals. From beginners to advanced practitioners, my structured curriculum builds musicality step by step. Trinity and ABRSM exam preparation available.",
    experience: 14,
    hourlyRate: 850,
    city: "Mumbai",
    state: "Maharashtra",
    teachingMode: "BOTH",
    avgRating: 4.9,
    totalReviews: 71,
    totalStudents: 350,
    responseTime: "within 1 hour",
    subjectSlugs: ["music"],
  },
  {
    name: "Divya Krishnan",
    email: "divya@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Divya",
    headline: "Art & Design Educator | Portfolio Mentor",
    bio: "NID graduate with 8 years of teaching experience in visual arts, graphic design, and portfolio development. I guide students preparing for design entrance exams (NID, NIFT, CEED) and help build stunning portfolios. Expertise in drawing, painting, digital illustration, and design thinking.",
    experience: 8,
    hourlyRate: 750,
    city: "Ahmedabad",
    state: "Gujarat",
    teachingMode: "ONLINE",
    avgRating: 4.6,
    totalReviews: 33,
    totalStudents: 130,
    responseTime: "within 3 hours",
    subjectSlugs: ["art-design"],
  },
  {
    name: "Amit Tiwari",
    email: "amit@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit",
    headline: "Physics Enthusiast | IIT-JEE Mentor",
    bio: "IIT Bombay alumnus passionate about teaching physics through real-world applications. I believe in conceptual clarity over rote learning. My interactive classes use simulations and experiments to explain mechanics, electromagnetism, and modern physics. 95% of my students improve by at least 30% in mock tests.",
    experience: 6,
    hourlyRate: 950,
    city: "Kolkata",
    state: "West Bengal",
    teachingMode: "BOTH",
    avgRating: 4.7,
    totalReviews: 41,
    totalStudents: 165,
    responseTime: "within 2 hours",
    subjectSlugs: ["physics", "math"],
  },
  {
    name: "Lakshmi Rao",
    email: "lakshmi@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lakshmi",
    headline: "Accountancy & Finance Tutor | CA Aspirant Guide",
    bio: "Chartered Accountant with a teaching passion. I simplify accounting concepts, financial statements, and taxation for Class 11-12 Commerce students and CA Foundation candidates. My structured notes and practice problem sets are designed for exam success.",
    experience: 9,
    hourlyRate: 800,
    city: "Bangalore",
    state: "Karnataka",
    teachingMode: "ONLINE",
    avgRating: 4.5,
    totalReviews: 27,
    totalStudents: 110,
    responseTime: "within 1 hour",
    subjectSlugs: ["accountancy", "economics"],
  },
  {
    name: "Siddharth Joshi",
    email: "siddharth@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Siddharth",
    headline: "French Language Expert | DELF Examiner",
    bio: "Alliance Française certified French instructor and DELF examiner. I teach French from beginner A1 to advanced C1 levels. My immersive teaching method combines conversation, grammar drills, and cultural context. Experienced with both school students and adult learners moving to French-speaking countries.",
    experience: 13,
    hourlyRate: 1100,
    city: "Chandigarh",
    state: "Punjab",
    teachingMode: "ONLINE",
    avgRating: 4.8,
    totalReviews: 50,
    totalStudents: 220,
    responseTime: "within 30 minutes",
    subjectSlugs: ["french", "english"],
  },
  {
    name: "Nisha Verma",
    email: "nisha@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nisha",
    headline: "Multi-Subject Elementary Tutor",
    bio: "Experienced primary school educator specializing in building strong academic foundations. I teach Math, English, and Science for classes 1-8 with engaging activities, worksheets, and games. My patient teaching style is particularly effective for students who need extra support and confidence building.",
    experience: 10,
    hourlyRate: 400,
    city: "Lucknow",
    state: "Uttar Pradesh",
    teachingMode: "OFFLINE",
    avgRating: 4.9,
    totalReviews: 88,
    totalStudents: 500,
    responseTime: "within 1 hour",
    subjectSlugs: ["math", "english", "biology"],
  },
  {
    name: "Deepak Choudhary",
    email: "deepak@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Deepak",
    headline: "Data Science & Python Programming Tutor",
    bio: "Senior data scientist with teaching experience at coding bootcamps. I teach Python, machine learning, statistics, and data visualization. My project-driven curriculum ensures students build a portfolio while learning. Suitable for college students and working professionals looking to transition into data science.",
    experience: 7,
    hourlyRate: 1200,
    city: "Noida",
    state: "Uttar Pradesh",
    teachingMode: "ONLINE",
    avgRating: 4.8,
    totalReviews: 35,
    totalStudents: 150,
    responseTime: "within 2 hours",
    subjectSlugs: ["computer-science", "math"],
  },
];

// ─── Review Templates ─────────────────────────────────────────────────────────
const reviewTemplates = [
  { author: "Rahul M.", rating: 5, comment: "Excellent teacher! Explains concepts very clearly and patiently. Highly recommended." },
  { author: "Pooja S.", rating: 5, comment: "My son's grades improved significantly. The teaching approach is very systematic." },
  { author: "Aditya K.", rating: 4, comment: "Very knowledgeable and well-prepared for each session. Good value for money." },
  { author: "Kavita R.", rating: 5, comment: "Best tutor we've had. Makes learning fun and engaging. My daughter loves the classes." },
  { author: "Manish P.", rating: 4, comment: "Consistent quality and always on time. Would recommend for serious students." },
  { author: "Swati D.", rating: 5, comment: "Helped me crack my exam with a great score. The study material provided was top-notch." },
  { author: "Nikhil T.", rating: 3, comment: "Good teacher but scheduling can sometimes be tricky. Content quality is great though." },
  { author: "Anjali G.", rating: 5, comment: "Incredibly patient and encouraging. Perfect for students who need extra attention." },
  { author: "Vivek B.", rating: 4, comment: "Strong fundamentals-focused teaching. Helped clear many doubts I had for years." },
  { author: "Ritu A.", rating: 5, comment: "The online classes are very well-organized with shared screens and digital whiteboards." },
];

// ─── Seed Function ────────────────────────────────────────────────────────────
async function main() {
  console.log("🌱 Starting database seed...\n");

  // Clean existing data (order matters for FK constraints)
  await prisma.lead.deleteMany();
  await prisma.creditWallet.deleteMany();
  await prisma.review.deleteMany();
  await prisma.availability.deleteMany();
  await prisma.tutorSubject.deleteMany();
  await prisma.tutorProfile.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.user.deleteMany();
  console.log("🧹 Cleaned existing data");

  // Create subjects
  const subjectRecords = await Promise.all(
    subjects.map((s) =>
      prisma.subject.create({ data: s })
    )
  );
  const subjectMap = new Map(subjectRecords.map((s) => [s.slug, s.id]));
  console.log(`📚 Created ${subjectRecords.length} subjects`);

  // Create an admin user
  await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@tutormarket.com",
      password: hash("admin123"),
      role: "ADMIN",
    },
  });
  console.log("👤 Created admin user (admin@tutormarket.com / admin123)");

  // Create a demo student
  const student = await prisma.user.create({
    data: {
      name: "Demo Student",
      email: "student@example.com",
      password: hash("student123"),
      role: "STUDENT",
      credits: { create: { balance: 10 } },
    },
  });
  console.log("👤 Created demo student (student@example.com / student123)");

  // Create tutors
  const days: string[] = [
    "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY",
  ];

  for (const tutor of tutorData) {
    const user = await prisma.user.create({
      data: {
        name: tutor.name,
        email: tutor.email,
        password: hash("tutor123"),
        role: "TUTOR",
        avatarUrl: tutor.avatar,
      },
    });

    const profile = await prisma.tutorProfile.create({
      data: {
        userId: user.id,
        headline: tutor.headline,
        bio: tutor.bio,
        experience: tutor.experience,
        hourlyRate: tutor.hourlyRate,
        city: tutor.city,
        state: tutor.state,
        teachingMode: tutor.teachingMode,
        avgRating: tutor.avgRating,
        totalReviews: tutor.totalReviews,
        totalStudents: tutor.totalStudents,
        responseTime: tutor.responseTime,
        isVerified: Math.random() > 0.3, // 70% verified
      },
    });

    // Link subjects
    for (const slug of tutor.subjectSlugs) {
      const subjectId = subjectMap.get(slug);
      if (subjectId) {
        await prisma.tutorSubject.create({
          data: { tutorId: profile.id, subjectId },
        });
      }
    }

    // Add availability (random subset of weekdays)
    const availDays = days.filter(() => Math.random() > 0.3);
    for (const day of availDays) {
      const startHour = 8 + Math.floor(Math.random() * 3); // 8-10 AM
      const endHour = 17 + Math.floor(Math.random() * 4);  // 5-8 PM
      await prisma.availability.create({
        data: {
          tutorId: profile.id,
          day,
          startTime: `${String(startHour).padStart(2, "0")}:00`,
          endTime: `${String(endHour).padStart(2, "0")}:00`,
        },
      });
    }

    // Add reviews
    const numReviews = 2 + Math.floor(Math.random() * 4);
    const shuffled = [...reviewTemplates].sort(() => Math.random() - 0.5);
    for (let i = 0; i < numReviews; i++) {
      const template = shuffled[i % shuffled.length];
      await prisma.review.create({
        data: {
          tutorId: profile.id,
          author: template.author,
          rating: template.rating,
          comment: template.comment,
        },
      });
    }

    console.log(`  ✅ ${tutor.name} — ${tutor.city} — ${tutor.subjectSlugs.join(", ")}`);
  }

  console.log(`\n🎉 Seed complete! Created ${tutorData.length} tutors`);
  console.log("\nDemo credentials:");
  console.log("  Admin:   admin@tutormarket.com / admin123");
  console.log("  Student: student@example.com / student123");
  console.log("  Tutors:  [any tutor email] / tutor123");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
