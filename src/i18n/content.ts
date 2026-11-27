import type { Lang, SpecialtyId } from '../config/clinic';
import { clinic } from '../config/clinic';

/**
 * All visible copy, in English and Arabic.
 * Business facts (phone, address, rating…) come from config/clinic.ts.
 */

const r = clinic.rating;
const p = clinic.phone;

export interface Specialty {
  id: SpecialtyId;
  name: string;
  short: string;
  description: string;
  topicsLabel: string;
  topics: string[];
  cta: string;
  image: { base: string; alt: string };
}

const en = {
  meta: {
    title: 'Doctor Yasser Clinics | Urology, Andrology & Endocrinology in Lusail, Qatar',
    description:
      'Specialized medical care in urology, andrology, and endocrinology at Doctor Yasser Clinics in Lusail, Qatar. Contact our clinic to schedule your consultation.',
  },
  skip: 'Skip to content',
  nav: {
    home: 'Home',
    about: 'About the Doctor',
    specialties: 'Specialties',
    experience: 'Patient Experience',
    location: 'Clinic Location',
    book: 'Book an Appointment',
    menu: 'Open menu',
    close: 'Close menu',
    switchTo: 'العربية',
    switchLabel: 'View the site in Arabic',
    primary: 'Main navigation',
  },
  hero: {
    identifier: 'Urology · Andrology · Endocrinology — Lusail, Qatar',
    lines: ['Expert care.', 'Personal attention.', 'Better health.'],
    sub: 'Specialized care in urology, andrology, and endocrinology — delivered with expertise, discretion, and a patient-first approach.',
    primary: 'Book an Appointment',
    secondary: 'Explore Our Clinic',
    rating: `${r.value}/5 — ${r.count} Google Reviews`,
    ratingLabel: `Rated ${r.value} out of 5 from ${r.count} Google reviews`,
    chapters: ['Reception', 'Consultation room', 'Dr. Yasser Al-Abbas'],
    chaptersLabel: 'Walkthrough chapters',
    videoLabel:
      'A walkthrough of Doctor Yasser Clinics: the reception, a consultation room, and Dr. Yasser Al-Abbas at his desk.',
    pause: 'Pause the walkthrough film',
    play: 'Play the walkthrough film',
    scroll: 'Scroll',
  },
  trust: {
    heading: 'Trusted care in Lusail.',
    statement:
      'A specialist clinic on the eighth floor in Lusail, for health concerns that deserve time, privacy and careful attention.',
    ratingCaption: 'Google rating',
    reviewsCaption: 'Google reviews',
    items: [
      {
        title: 'Specialized medical care',
        text: 'Consultations in urology, andrology and endocrinology, under one roof.',
      },
      {
        title: 'A patient-centred approach',
        text: 'Every visit starts with your concerns, and continues with discretion and respect.',
      },
    ],
  },
  about: {
    heading: 'Medical expertise. A human approach.',
    body: 'At Doctor Yasser Clinics, every patient deserves to be heard, understood, and treated with care. Our approach combines specialized medical attention with respect, discretion, and a commitment to making every consultation a comfortable experience.',
    intro:
      'Dr. Yasser Al-Abbas is a specialist in urology, andrology and endocrinology, seeing patients at his clinic in Lusail.',
    focusLabel: 'Areas of practice',
    focus: ['Urology', 'Andrology & men’s health', 'Endocrinology & hormonal health'],
    credentialsLabel: 'Qualifications',
    languagesLabel: 'Languages',
    cta: 'Book a consultation',
    caption: 'Dr. Yasser Al-Abbas at his desk in the clinic, Lusail.',
    portraitAlt: 'Dr. Yasser Al-Abbas in a white coat, seated at his desk in front of a window overlooking Lusail.',
  },
  specialties: {
    heading: 'Three specialties. One attentive clinic.',
    intro:
      'Each consultation begins with listening, followed by careful evaluation, a clear explanation and a plan made for you.',
    items: [
      {
        id: 'urology',
        name: 'Urology',
        short: 'Urinary and urological health',
        description:
          'Specialized care for urinary tract and urological conditions, with an emphasis on accurate evaluation, personalized treatment, and patient comfort.',
        topicsLabel: 'Consultations may cover',
        topics: ['Urinary health', 'Prostate health', 'Kidney and bladder conditions', 'Urinary symptoms', 'Urological consultations'],
        cta: 'Request a urology consultation',
        image: { base: 'examination', alt: 'Examination area with an ultrasound unit and examination couch in the clinic.' },
      },
      {
        id: 'andrology',
        name: 'Andrology & Men’s Health',
        short: 'Confidential men’s health care',
        description:
          'Professional, confidential medical care addressing men’s health concerns in a supportive and comfortable environment.',
        topicsLabel: 'Consultations may cover',
        topics: [
          'Men’s reproductive health',
          'Sexual health consultations',
          'Male fertility evaluation',
          'Hormonal concerns',
          'Men’s health assessments',
        ],
        cta: 'Request an andrology consultation',
        image: { base: 'corridor', alt: 'A quiet clinic corridor behind frosted glass, leading to private consultation rooms.' },
      },
      {
        id: 'endocrinology',
        name: 'Endocrinology & Hormonal Health',
        short: 'Hormonal and endocrine care',
        description:
          'Personalized medical evaluation and care for hormonal and endocrine concerns, helping patients better understand their health and treatment options.',
        topicsLabel: 'Consultations may cover',
        topics: ['Hormonal imbalances', 'Testosterone-related concerns', 'Endocrine evaluations', 'Metabolic and hormonal health'],
        cta: 'Request an endocrinology consultation',
        image: { base: 'consultation', alt: 'The consultation room, with the doctor’s desk in front of floor-to-ceiling windows.' },
      },
    ] as Specialty[],
  },
  experience: {
    heading: 'Care that puts you first.',
    intro:
      'From the moment you arrive on the eighth floor, every detail is meant to feel calm, private and welcoming.',
    pillars: [
      {
        title: 'Personalized attention',
        text: 'Every patient is different. Care begins by understanding individual concerns and needs.',
      },
      {
        title: 'Professional expertise',
        text: 'Specialized consultations focused on careful assessment and informed medical decisions.',
      },
      {
        title: 'Privacy & discretion',
        text: 'A respectful and confidential environment for sensitive medical concerns.',
      },
      {
        title: 'Comfortable experience',
        text: 'A welcoming clinic environment designed to make patients feel comfortable throughout their visit.',
      },
    ],
    watch: 'Watch the clinic walkthrough',
    galleryLabel: 'Inside the clinic',
    gallery: {
      reception: { caption: 'Reception and waiting area', alt: 'The clinic reception with a soft-lit ceiling, reception desk and lounge seating.' },
      office: { caption: 'The doctor’s office', alt: 'Shelves in the doctor’s office with framed certificates, a plant and an anatomical model of the urinary tract.' },
      lounge: { caption: 'Waiting lounge', alt: 'A sofa with cushions and a palm plant in the waiting lounge.' },
      consultation: { caption: 'Consultation room', alt: 'Consultation room with desk, chairs and an examination area by the windows.' },
      view: { caption: 'The view over Lusail', alt: 'Lusail towers seen through the clinic window on the eighth floor.' },
    },
  },
  reviews: {
    heading: 'What patients value most.',
    basedOn: `Based on ${r.count} Google reviews`,
    outOf: 'out of 5',
    link: 'Read the reviews on Google',
    note: 'Summaries of recurring themes in the clinic’s Google reviews, not direct quotations.',
    themes: [
      { label: 'The overall experience', text: 'Exceptional care from start to finish. A highly professional doctor and accommodating staff.' },
      { label: 'The medical care', text: 'Knowledgeable, professional, and reassuring medical care.' },
      { label: 'The clinic', text: 'A clean clinic, welcoming staff, and a comfortable experience.' },
    ],
    prev: 'Previous summary',
    next: 'Next summary',
    goTo: (n: number) => `Show summary ${n}`,
    position: (n: number, total: number) => `${n} of ${total}`,
  },
  booking: {
    heading: 'Your next step starts here.',
    text: 'Contact our clinic to schedule your consultation and receive the care and guidance you need.',
    call: 'Call the clinic',
    whatsapp: 'Message on WhatsApp',
    hoursNote: `The clinic opens at ${clinic.hours.opensAt.en}.`,
    formHeading: 'Request an appointment',
    fields: {
      name: 'Full name',
      phone: 'Phone number',
      phoneHint: 'Qatar mobile, or international with country code',
      specialty: 'Preferred specialty',
      specialtyPlaceholder: 'Choose a specialty',
      date: 'Preferred date',
      time: 'Preferred time',
      timePlaceholder: 'Choose a time of day',
      message: 'Message (optional)',
      messageHint: 'Please don’t include detailed medical information. You can discuss it privately with the doctor.',
    },
    specialtyOptions: {
      urology: 'Urology',
      andrology: 'Andrology',
      endocrinology: 'Endocrinology',
      general: 'General consultation',
    },
    timeOptions: {
      morning: 'Morning',
      afternoon: 'Afternoon',
      evening: 'Evening',
      any: 'Any time',
    },
    errors: {
      name: 'Please enter your full name.',
      phone: 'Please enter a valid phone number, e.g. 5555 1234 or +974 5555 1234.',
      specialty: 'Please choose a specialty.',
      date: 'Please choose a date from today onwards.',
      time: 'Please choose a preferred time.',
      summary: 'Please check the highlighted fields.',
      network: 'We couldn’t send your request just now. Please try again, or call the clinic.',
    },
    submit: 'Request an Appointment',
    sending: 'Preparing your request…',
    disclaimer:
      'Your request opens in WhatsApp, ready to send to the clinic. Your appointment is confirmed only once the clinic replies.',
    disclaimerEndpoint: 'Your appointment is confirmed only once the clinic contacts you.',
    previewLabel: 'Your message to the clinic',
    previewEmpty: 'Your details will appear here as you fill in the form.',
    privacy: 'We only use these details to arrange your appointment.',
    success: {
      heading: 'Your request is ready in WhatsApp.',
      text: 'Send the message in WhatsApp to reach the clinic. Your appointment is not confirmed until the clinic replies.',
      textEndpoint: 'Thank you. The clinic will contact you to confirm your appointment. It is not confirmed until then.',
      reopen: 'Open WhatsApp again',
      callInstead: 'Call instead',
      again: 'Make another request',
    },
    message: {
      greeting: 'Hello Doctor Yasser Clinics, I would like to request an appointment.',
      name: 'Name',
      phone: 'Phone',
      specialty: 'Specialty',
      date: 'Preferred date',
      time: 'Preferred time',
      note: 'Message',
      footer: 'Sent from the clinic website. I understand the appointment is confirmed once the clinic replies.',
    },
  },
  location: {
    heading: 'Visit our clinic in Lusail.',
    addressLabel: 'Address',
    plusCodeLabel: 'Google Maps plus code',
    phoneLabel: 'Phone',
    hoursLabel: 'Opening hours',
    opensAt: `Opens at ${clinic.hours.opensAt.en}`,
    hoursConfirm: 'Please call to confirm the hours before your visit.',
    directions: 'Get directions',
    call: 'Call',
    whatsapp: 'WhatsApp',
    mapTitle: 'Map showing Doctor Yasser Clinics in Lusail, Qatar',
    openMap: 'Open in Google Maps',
  },
  faq: {
    heading: 'Questions, answered.',
    text: 'Can’t find what you’re looking for? Our team is happy to help.',
    items: [
      {
        q: 'What medical specialties are available?',
        a: 'The clinic offers specialist consultations in urology, andrology (men’s health) and endocrinology (hormonal health). If you’re not sure which one applies to you, choose “General consultation” when you book and the clinic will guide you.',
      },
      {
        q: 'How can I book an appointment?',
        a: `Call ${p.display}, message the clinic on WhatsApp at ${clinic.whatsapp.display}, or send a request through the form on this page. Your appointment is confirmed once the clinic replies.`,
      },
      {
        q: 'Where is the clinic located?',
        a: `Floor 8, BDG, Street 303, Lusail, Qatar (Google Maps plus code ${clinic.address.plusCode.split(',')[0]}). Use “Get directions” to open the route in Google Maps.`,
      },
      {
        q: 'Can I contact the clinic through WhatsApp?',
        a: `Yes. You can message the clinic on WhatsApp at ${clinic.whatsapp.display} to ask a question or request an appointment.`,
      },
      {
        q: 'What should I bring to my consultation?',
        a: 'Please bring your Qatar ID or passport, your health insurance card if you have one, a list of the medicines you currently take, and any recent test results, scans or medical reports related to your concern. If you plan to use insurance, please check coverage with the clinic in advance.',
      },
      {
        q: 'How can I prepare for my appointment?',
        a: 'Note your symptoms and when they started, along with any questions you’d like to ask the doctor. Please arrive a few minutes early. If a test needs any special preparation, the clinic will let you know when confirming your appointment.',
      },
      {
        q: 'Is my consultation confidential?',
        a: 'Yes. Your consultation and medical information are handled with discretion and respect for your privacy, and sensitive concerns are discussed privately with the doctor.',
      },
    ],
    call: 'Call the clinic',
    whatsapp: 'WhatsApp us',
  },
  footer: {
    description:
      'Specialized medical care in urology, andrology, and endocrinology — with a commitment to professional expertise, patient comfort, and personalized care.',
    navHeading: 'Navigate',
    specialtiesHeading: 'Specialties',
    contactHeading: 'Contact',
    languageHeading: 'Language',
    directions: 'Google Maps directions',
    rights: 'All rights reserved.',
    disclaimer:
      'The information on this website is general and does not replace a medical consultation. In an emergency, call 999.',
    imagery: 'Clinic imagery: stills from the clinic’s walkthrough film.',
    backToTop: 'Back to top',
  },
  mobileBar: { call: 'Call', whatsapp: 'WhatsApp', book: 'Book', label: 'Quick contact' },
  modal: {
    title: 'Clinic walkthrough',
    close: 'Close the walkthrough',
  },
};

export type Content = typeof en;

const ar: Content = {
  meta: {
    title: 'عيادات الدكتور ياسر العباس | المسالك البولية وأمراض الذكورة والغدد الصماء في لوسيل، قطر',
    description:
      'رعاية طبية متخصصة في المسالك البولية وأمراض الذكورة والغدد الصماء في عيادات الدكتور ياسر العباس بلوسيل، قطر. تواصل مع العيادة لحجز استشارتك.',
  },
  skip: 'الانتقال إلى المحتوى',
  nav: {
    home: 'الرئيسية',
    about: 'عن الطبيب',
    specialties: 'التخصصات',
    experience: 'تجربة المريض',
    location: 'موقع العيادة',
    book: 'احجز موعدك',
    menu: 'فتح القائمة',
    close: 'إغلاق القائمة',
    switchTo: 'English',
    switchLabel: 'عرض الموقع باللغة الإنجليزية',
    primary: 'القائمة الرئيسية',
  },
  hero: {
    identifier: 'المسالك البولية · أمراض الذكورة · الغدد الصماء — لوسيل، قطر',
    lines: ['رعاية طبية متخصصة', 'بخبرة واهتمام يليق بك'],
    sub: 'رعاية متخصصة في أمراض المسالك البولية، وأمراض الذكورة، والغدد الصماء، مع الحرص على راحة المريض وخصوصيته وتقديم اهتمام طبي شخصي.',
    primary: 'احجز موعدك',
    secondary: 'استكشف العيادة',
    rating: `${r.value}/5 — ${r.count} تقييمًا على Google`,
    ratingLabel: `تقييم ${r.value} من 5 بناءً على ${r.count} تقييمًا على Google`,
    chapters: ['الاستقبال', 'غرفة الكشف', 'د. ياسر العباس'],
    chaptersLabel: 'مشاهد الجولة',
    videoLabel: 'جولة داخل عيادات الدكتور ياسر العباس: الاستقبال، وغرفة الكشف، والدكتور ياسر العباس في مكتبه.',
    pause: 'إيقاف فيلم الجولة مؤقتًا',
    play: 'تشغيل فيلم الجولة',
    scroll: 'مرّر للأسفل',
  },
  trust: {
    heading: 'رعاية موثوقة في لوسيل.',
    statement: 'عيادة تخصصية في الطابق الثامن بلوسيل، لشؤون صحية تستحق الوقت والخصوصية والاهتمام الدقيق.',
    ratingCaption: 'تقييم Google',
    reviewsCaption: 'تقييمًا على Google',
    items: [
      { title: 'رعاية طبية متخصصة', text: 'استشارات في المسالك البولية وأمراض الذكورة والغدد الصماء في مكان واحد.' },
      { title: 'نهج يتمحور حول المريض', text: 'تبدأ كل زيارة بالاستماع إلى مخاوفك، وتستمر بسرية واحترام.' },
    ],
  },
  about: {
    heading: 'خبرة طبية. ونهج إنساني.',
    body: 'في عيادات الدكتور ياسر العباس، يستحق كل مريض أن يُصغى إليه وأن يُفهم وأن يحظى بالرعاية. يجمع نهجنا بين الاهتمام الطبي المتخصص والاحترام والسرية، مع التزامٍ بأن تكون كل استشارة تجربة مريحة.',
    intro: 'الدكتور ياسر العباس طبيب متخصص في المسالك البولية وأمراض الذكورة والغدد الصماء، ويستقبل مرضاه في عيادته بلوسيل.',
    focusLabel: 'مجالات الممارسة',
    focus: ['المسالك البولية', 'أمراض الذكورة وصحة الرجل', 'الغدد الصماء والصحة الهرمونية'],
    credentialsLabel: 'المؤهلات',
    languagesLabel: 'اللغات',
    cta: 'احجز استشارة',
    caption: 'الدكتور ياسر العباس في مكتبه بالعيادة، لوسيل.',
    portraitAlt: 'الدكتور ياسر العباس بالمعطف الأبيض جالسًا إلى مكتبه أمام نافذة تطل على لوسيل.',
  },
  specialties: {
    heading: 'ثلاثة تخصصات. وعيادة واحدة تُعنى بك.',
    intro: 'تبدأ كل استشارة بالإصغاء، ثم التقييم الدقيق، والشرح الواضح، وخطة رعاية مصممة لك.',
    items: [
      {
        id: 'urology',
        name: 'المسالك البولية',
        short: 'صحة الجهاز البولي',
        description:
          'رعاية متخصصة لأمراض الجهاز البولي والحالات البولية، مع التركيز على التقييم الدقيق والعلاج المصمم لكل مريض وراحته.',
        topicsLabel: 'قد تشمل الاستشارة',
        topics: ['صحة الجهاز البولي', 'صحة البروستاتا', 'أمراض الكلى والمثانة', 'الأعراض البولية', 'استشارات المسالك البولية'],
        cta: 'اطلب استشارة في المسالك البولية',
        image: { base: 'examination', alt: 'منطقة الفحص في العيادة مع جهاز الموجات فوق الصوتية وسرير الفحص.' },
      },
      {
        id: 'andrology',
        name: 'أمراض الذكورة وصحة الرجل',
        short: 'رعاية سرية لصحة الرجل',
        description: 'رعاية طبية مهنية وسرية لشؤون صحة الرجل، في بيئة داعمة ومريحة.',
        topicsLabel: 'قد تشمل الاستشارة',
        topics: [
          'الصحة الإنجابية للرجل',
          'استشارات الصحة الجنسية',
          'تقييم الخصوبة عند الرجال',
          'المخاوف الهرمونية',
          'فحوصات صحة الرجل',
        ],
        cta: 'اطلب استشارة في أمراض الذكورة',
        image: { base: 'corridor', alt: 'ممر هادئ خلف زجاج مصنفر يؤدي إلى غرف الاستشارة الخاصة.' },
      },
      {
        id: 'endocrinology',
        name: 'الغدد الصماء والصحة الهرمونية',
        short: 'رعاية الهرمونات والغدد الصماء',
        description:
          'تقييم ورعاية طبية مخصصة للاضطرابات الهرمونية وأمراض الغدد الصماء، لمساعدة المرضى على فهم حالتهم الصحية وخيارات العلاج المتاحة.',
        topicsLabel: 'قد تشمل الاستشارة',
        topics: ['اختلال التوازن الهرموني', 'المخاوف المتعلقة بهرمون التستوستيرون', 'تقييم الغدد الصماء', 'الصحة الأيضية والهرمونية'],
        cta: 'اطلب استشارة في الغدد الصماء',
        image: { base: 'consultation', alt: 'غرفة الاستشارة ومكتب الطبيب أمام نوافذ ممتدة من الأرض إلى السقف.' },
      },
    ],
  },
  experience: {
    heading: 'رعاية تضعك أولًا.',
    intro: 'منذ لحظة وصولك إلى الطابق الثامن، صُممت كل التفاصيل لتمنحك الهدوء والخصوصية والترحيب.',
    pillars: [
      { title: 'اهتمام شخصي', text: 'لكل مريض احتياجاته الخاصة. تبدأ الرعاية بفهم مخاوفك واحتياجاتك الفردية.' },
      { title: 'خبرة مهنية', text: 'استشارات متخصصة تقوم على التقييم الدقيق والقرارات الطبية المدروسة.' },
      { title: 'خصوصية وسرية', text: 'بيئة تحترمك وتصون خصوصيتك عند مناقشة الشؤون الصحية الحساسة.' },
      { title: 'تجربة مريحة', text: 'عيادة مُرحِّبة صُممت لتشعر بالراحة طوال زيارتك.' },
    ],
    watch: 'شاهد جولة داخل العيادة',
    galleryLabel: 'داخل العيادة',
    gallery: {
      reception: { caption: 'الاستقبال ومنطقة الانتظار', alt: 'استقبال العيادة بسقف مضيء ومكتب الاستقبال ومقاعد الانتظار.' },
      office: { caption: 'مكتب الطبيب', alt: 'رفوف في مكتب الطبيب تضم شهادات مؤطرة ونبتة ومجسمًا تشريحيًا للجهاز البولي.' },
      lounge: { caption: 'صالة الانتظار', alt: 'أريكة بوسائد ونبتة نخيل في صالة الانتظار.' },
      consultation: { caption: 'غرفة الاستشارة', alt: 'غرفة الاستشارة بمكتبها ومقاعدها ومنطقة الفحص بجوار النوافذ.' },
      view: { caption: 'إطلالة على لوسيل', alt: 'أبراج لوسيل كما تبدو من نافذة العيادة في الطابق الثامن.' },
    },
  },
  reviews: {
    heading: 'ما يقدّره مرضانا.',
    basedOn: `بناءً على ${r.count} تقييمًا على Google`,
    outOf: 'من 5',
    link: 'اقرأ التقييمات على Google',
    note: 'ملخصات لأبرز ما يتكرر في تقييمات العيادة على Google، وليست اقتباسات حرفية.',
    themes: [
      { label: 'التجربة الشاملة', text: 'رعاية استثنائية من البداية إلى النهاية، مع طبيب على قدر عالٍ من المهنية وفريق متعاون.' },
      { label: 'الرعاية الطبية', text: 'رعاية طبية تجمع بين المعرفة والمهنية والطمأنينة.' },
      { label: 'العيادة', text: 'عيادة نظيفة، وفريق مُرحِّب، وتجربة مريحة.' },
    ],
    prev: 'الملخص السابق',
    next: 'الملخص التالي',
    goTo: (n: number) => `عرض الملخص ${n}`,
    position: (n: number, total: number) => `${n} من ${total}`,
  },
  booking: {
    heading: 'خطوتك التالية تبدأ من هنا.',
    text: 'تواصل مع عيادتنا لتحديد موعد استشارتك والحصول على الرعاية والتوجيه الذي تحتاجه.',
    call: 'اتصل بالعيادة',
    whatsapp: 'راسلنا عبر واتساب',
    hoursNote: `تفتح العيادة أبوابها الساعة ${clinic.hours.opensAt.ar}.`,
    formHeading: 'طلب موعد',
    fields: {
      name: 'الاسم الكامل',
      phone: 'رقم الهاتف',
      phoneHint: 'رقم جوال قطري، أو رقم دولي مع رمز الدولة',
      specialty: 'التخصص المطلوب',
      specialtyPlaceholder: 'اختر التخصص',
      date: 'التاريخ المفضل',
      time: 'الوقت المفضل',
      timePlaceholder: 'اختر الفترة المناسبة',
      message: 'رسالة (اختياري)',
      messageHint: 'يُرجى عدم ذكر تفاصيل طبية دقيقة، إذ يمكنك مناقشتها مع الطبيب على انفراد.',
    },
    specialtyOptions: {
      urology: 'المسالك البولية',
      andrology: 'أمراض الذكورة',
      endocrinology: 'الغدد الصماء',
      general: 'استشارة عامة',
    },
    timeOptions: {
      morning: 'صباحًا',
      afternoon: 'بعد الظهر',
      evening: 'مساءً',
      any: 'أي وقت',
    },
    errors: {
      name: 'يُرجى إدخال اسمك الكامل.',
      phone: 'يُرجى إدخال رقم هاتف صحيح، مثل 5555 1234 أو ‎+974 5555 1234.',
      specialty: 'يُرجى اختيار التخصص.',
      date: 'يُرجى اختيار تاريخ من اليوم فصاعدًا.',
      time: 'يُرجى اختيار الوقت المفضل.',
      summary: 'يُرجى مراجعة الحقول المحددة.',
      network: 'تعذّر إرسال طلبك الآن. يُرجى المحاولة مجددًا أو الاتصال بالعيادة.',
    },
    submit: 'اطلب موعدًا',
    sending: 'جارٍ تجهيز طلبك…',
    disclaimer: 'سيُفتح طلبك في واتساب جاهزًا للإرسال إلى العيادة. لا يُعدّ الموعد مؤكدًا إلا بعد رد العيادة.',
    disclaimerEndpoint: 'لا يُعدّ الموعد مؤكدًا إلا بعد تواصل العيادة معك.',
    previewLabel: 'رسالتك إلى العيادة',
    previewEmpty: 'ستظهر بياناتك هنا أثناء تعبئة النموذج.',
    privacy: 'نستخدم هذه البيانات لترتيب موعدك فقط.',
    success: {
      heading: 'طلبك جاهز في واتساب.',
      text: 'أرسل الرسالة عبر واتساب للتواصل مع العيادة. لا يُعدّ الموعد مؤكدًا إلا بعد رد العيادة.',
      textEndpoint: 'شكرًا لك. ستتواصل معك العيادة لتأكيد موعدك، ولا يُعدّ الموعد مؤكدًا قبل ذلك.',
      reopen: 'افتح واتساب مجددًا',
      callInstead: 'اتصل بدلًا من ذلك',
      again: 'تقديم طلب آخر',
    },
    message: {
      greeting: 'مرحبًا عيادات الدكتور ياسر العباس، أرغب في طلب موعد.',
      name: 'الاسم',
      phone: 'الهاتف',
      specialty: 'التخصص',
      date: 'التاريخ المفضل',
      time: 'الوقت المفضل',
      note: 'الرسالة',
      footer: 'أُرسلت من موقع العيادة. أعلم أن الموعد يُؤكَّد بعد رد العيادة.',
    },
  },
  location: {
    heading: 'زوروا عيادتنا في لوسيل.',
    addressLabel: 'العنوان',
    plusCodeLabel: 'رمز الموقع على خرائط Google',
    phoneLabel: 'الهاتف',
    hoursLabel: 'ساعات العمل',
    opensAt: `تفتح العيادة الساعة ${clinic.hours.opensAt.ar}`,
    hoursConfirm: 'يُرجى الاتصال لتأكيد ساعات العمل قبل زيارتك.',
    directions: 'احصل على الاتجاهات',
    call: 'اتصال',
    whatsapp: 'واتساب',
    mapTitle: 'خريطة توضح موقع عيادات الدكتور ياسر العباس في لوسيل، قطر',
    openMap: 'افتح في خرائط Google',
  },
  faq: {
    heading: 'إجابات لأسئلتكم.',
    text: 'لم تجد ما تبحث عنه؟ يسعد فريقنا بمساعدتك.',
    items: [
      {
        q: 'ما التخصصات الطبية المتوفرة؟',
        a: 'تقدم العيادة استشارات تخصصية في المسالك البولية، وأمراض الذكورة (صحة الرجل)، والغدد الصماء (الصحة الهرمونية). إن لم تكن متأكدًا من التخصص المناسب لك، اختر «استشارة عامة» عند الحجز وسترشدك العيادة.',
      },
      {
        q: 'كيف يمكنني حجز موعد؟',
        a: `اتصل على ${p.display}، أو راسل العيادة عبر واتساب على ‎${clinic.whatsapp.display}، أو أرسل طلبًا من خلال النموذج في هذه الصفحة. يُؤكَّد موعدك بعد رد العيادة.`,
      },
      {
        q: 'أين تقع العيادة؟',
        a: `الطابق 8، مبنى BDG، شارع 303، لوسيل، قطر (رمز الموقع على خرائط Google: ${clinic.address.plusCode.split(',')[0]}). استخدم زر «احصل على الاتجاهات» لفتح المسار في خرائط Google.`,
      },
      {
        q: 'هل يمكنني التواصل مع العيادة عبر واتساب؟',
        a: `نعم. يمكنك مراسلة العيادة عبر واتساب على ‎${clinic.whatsapp.display} للاستفسار أو لطلب موعد.`,
      },
      {
        q: 'ماذا أحضر معي إلى الاستشارة؟',
        a: 'يُرجى إحضار البطاقة الشخصية القطرية أو جواز السفر، وبطاقة التأمين الصحي إن وُجدت، وقائمة بالأدوية التي تتناولها حاليًا، وأي نتائج فحوصات أو صور أشعة أو تقارير طبية حديثة تتعلق بحالتك. إذا كنت تنوي استخدام التأمين، يُرجى التحقق من التغطية مع العيادة مسبقًا.',
      },
      {
        q: 'كيف أستعد لموعدي؟',
        a: 'دوّن الأعراض التي تشعر بها ومتى بدأت، وأي أسئلة تود طرحها على الطبيب. يُرجى الحضور قبل الموعد ببضع دقائق. وإذا تطلّب أي فحص استعدادًا خاصًا، ستُبلغك العيادة بذلك عند تأكيد موعدك.',
      },
      {
        q: 'هل استشارتي سرية؟',
        a: 'نعم. يتم التعامل مع استشارتك ومعلوماتك الطبية بسرية تامة واحترام لخصوصيتك، وتُناقش الشؤون الحساسة مع الطبيب على انفراد.',
      },
    ],
    call: 'اتصل بالعيادة',
    whatsapp: 'راسلنا عبر واتساب',
  },
  footer: {
    description:
      'رعاية طبية متخصصة في المسالك البولية وأمراض الذكورة والغدد الصماء، مع التزام بالخبرة المهنية وراحة المريض والرعاية الشخصية.',
    navHeading: 'تصفّح',
    specialtiesHeading: 'التخصصات',
    contactHeading: 'تواصل معنا',
    languageHeading: 'اللغة',
    directions: 'الاتجاهات على خرائط Google',
    rights: 'جميع الحقوق محفوظة.',
    disclaimer: 'المعلومات الواردة في هذا الموقع عامة ولا تُغني عن الاستشارة الطبية. في حالات الطوارئ، اتصل على 999.',
    imagery: 'صور العيادة: لقطات من فيلم الجولة داخل العيادة.',
    backToTop: 'العودة إلى الأعلى',
  },
  mobileBar: { call: 'اتصال', whatsapp: 'واتساب', book: 'احجز', label: 'تواصل سريع' },
  modal: {
    title: 'جولة داخل العيادة',
    close: 'إغلاق الجولة',
  },
};

export const content: Record<Lang, Content> = { en, ar };
