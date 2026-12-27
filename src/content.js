export const profile = {
  name: 'Shoon Lae Htoo',
  role: 'Junior Software Engineer',
  github: 'https://github.com/ShoonLH',
  linkedin: 'https://www.linkedin.com/in/shoon-lae-htoo-504940456/',
  email: 'toohtoo47@gmail.com',
  resume: './shoon-lae-htoo-cv.pdf',
}

export const skills = [
  {
    title: 'Front end',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Back end',
    items: ['Java', 'Python', 'C#', 'PHP', 'Laravel', 'ASP.NET Core', 'Flask'],
  },
  {
    title: 'Databases & tools',
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB', 'Prisma', 'Git', 'GitHub'],
  },
  {
    title: 'Data & machine learning',
    items: ['K-means clustering', 'TensorFlow', 'MobileNetV2', 'Plotly', 'Streamlit'],
  },
]

export const services = [
  {
    title: 'Front-end development',
    intro: 'I build interfaces that make the next step clear, from finding a destination to reviewing a booking.',
    examples: [
      'Built an image carousel and expandable destination guides for Travel Around Tanintharyi.',
      'Connected package selection and trip dates to a live booking preview using JavaScript.',
      'Organized the Ebook Shop catalog by subject so readers can narrow down 48 titles.',
    ],
  },
  {
    title: 'Back-end development',
    intro: 'I build the logic behind accounts, appointments and orders, and test what happens when a request fails.',
    examples: [
      'Added appointment conflict checks to the hospital system so the same slot cannot be booked twice.',
      'Used MySQL transactions to roll back incomplete registrations.',
      'Tested whether a returning Ebook Shop customer could still access their own order history.',
    ],
  },
  {
    title: 'Full-stack development',
    intro: 'I connect browser interfaces, application logic and databases so that each user sees the right information.',
    examples: [
      'Built separate lesson, grading and progress views for teachers, students and parents in Smart Kids Learning.',
      'Connected a Flask form to a customer segmentation model and displayed the suggested offer.',
      'Built a rental catalog and an admin dashboard to review the booking requests it generates.',
    ],
  },
]

export const qualifications = {
  Education: [
    {
      date: 'Nov 2022 – Present',
      title: 'Polytechnic University Kyaing Tong',
      subtitle: 'Computer Science · Software Engineering',
      detail: 'Final-year computer science student in Myanmar. My coursework includes database systems, web development and machine learning.',
    },
  ],
  'Project experience': [
    {
      date: 'Aug 2026',
      title: 'Web applications',
      subtitle: 'University coursework',
      detail: 'Built student and staff workflows for Hostel Management, a bookstore with saved orders and a learning platform for children.',
    },
    {
      date: 'Jul 2026',
      title: 'Data and computer vision',
      subtitle: 'University coursework',
      detail: 'Explored customer clustering, color recognition and hands-free game controls using Python and C#.',
    },
    {
      date: 'May – Sep 2025',
      title: 'Hospital Management System',
      subtitle: 'University coursework',
      detail: 'Connected a Java web interface to a remote service and tested how appointments, records and billing behave across four roles.',
    },
  ],
}

export const projects = [
  {
    slug: 'hospital-management-system',
    title: 'Hospital Management System',
    category: 'Web apps',
    color: '#dfeaf4',
    tools: ['Java', 'Java RMI', 'Thymeleaf', 'MySQL'],
    summary: 'A hospital portal for scheduling appointments, recording visits and managing bills across four user roles.',
    detail: 'I separated the web interface from the Java RMI service and used transactions to keep partial registrations out of the database. Integration tests with fictional patients check double bookings, record ownership and billing totals.',
    screens: ['Appointment schedule and booking form', 'Administrator dashboard with sample activity', 'Billing management with fictional records'],
  },
  {
    slug: 'travel-around-tanintharyi',
    title: 'Travel Around Tanintharyi',
    category: 'Web apps',
    color: '#daefeb',
    tools: ['HTML', 'CSS', 'JavaScript', 'Swiper'],
    summary: 'A travel guide to five destinations in Myanmar’s Tanintharyi region, with package browsing and a trip preview.',
    detail: 'I built an image carousel and expandable destination guides so travelers can compare places before choosing a package. The booking form previews dates and trip details in the browser without making a reservation.',
    screens: ['The Tanintharyi destination slideshow', 'A comparison of travel packages', 'Photo gallery of regional destinations'],
  },
  {
    slug: 'customer-segmentation',
    title: 'Customer Segmentation',
    category: 'Data & AI',
    color: '#edf0d9',
    tools: ['Python', 'scikit-learn', 'Flask', 'Plotly'],
    summary: 'A dashboard that groups 200 sample customers into five segments and recommends an offer for a new customer.',
    detail: 'I used K-means to compare age, annual income and spending score. The dashboard plots the groups and lets a user enter a new profile to see the assigned segment and a suggested offer.',
    screens: ['Five customer segments plotted from 200 sample records', 'Sample customer profile and recommended offer', 'A second profile matched to a premium offer'],
  },
  {
    slug: 'smart-kids-learning',
    title: 'Smart Kids Learning',
    category: 'Web apps',
    color: '#e6e6fb',
    tools: ['Python', 'Flask', 'SQLite', 'JavaScript'],
    summary: 'A kindergarten learning site where teachers publish lessons, students take quizzes and parents follow progress.',
    detail: 'I gave each role a separate dashboard and linked parents to their own student’s results. A grading check prevents the same lesson from awarding points twice, even when a learner repeats a quiz.',
    screens: ['Subject cards on the learning homepage', 'Multiple-choice alphabet quiz', 'Parent view of a sample student’s progress'],
  },
  {
    slug: 'online-car-rental-system',
    title: 'Online Car Rental System',
    category: 'Web apps',
    color: '#e3e7ef',
    tools: ['PHP', 'MySQL', 'PDO', 'JavaScript'],
    summary: 'A vehicle catalog where customers can filter cars, request a booking and check its status.',
    detail: 'I built the search filters for brand and fuel type with parameterized database queries. The administration view lets staff review requests and manage the same vehicles customers browse.',
    screens: ['Car rental homepage', 'Vehicle search results with sample listings', 'Administration dashboard'],
  },
  {
    slug: 'ebook-shop',
    title: 'Ebook Shop',
    category: 'Web apps',
    color: '#f4e8dc',
    tools: ['Java', 'Servlets', 'JSP', 'MySQL'],
    summary: 'A bookstore with 48 titles across six subjects, account sign-in and a personal order history.',
    detail: 'I connected the catalog and checkout to Java servlets and saved sample orders in MySQL. I tested registration, sign-in and whether the correct orders reappeared in a separate session.',
    screens: ['Catalog organized by subject', 'Book details and pricing', 'Saved orders for a test customer'],
  },
  {
    slug: 'hostel-management',
    title: 'Hostel Management System',
    category: 'Web apps',
    color: '#dae3f8',
    tools: ['C#', 'ASP.NET Core MVC', 'Entity Framework Core', 'SQL Server'],
    summary: 'A student housing portal for registration, attendance and leave requests across two hostel sections.',
    detail: 'I built separate dashboards for residents and administrators, with a registration approval step before students can sign in. I tested this flow using two local SQLite databases for the demo shown here.',
    screens: ['Administrator view of both hostel sections', 'A sample registration awaiting approval', 'Daily check-in for an approved student'],
  },
  {
    slug: 'color-classifier',
    title: 'Color Classifier',
    category: 'Data & AI',
    color: '#f7e3e6',
    tools: ['Python', 'TensorFlow', 'MobileNetV2', 'Streamlit'],
    summary: 'An image classifier that predicts one of twelve colors and shows its confidence alongside the original input.',
    detail: 'I built a Streamlit interface around a fine-tuned MobileNetV2 model. Showing the input next to the result makes mistakes easy to spot. In one test the model labeled a blue sample as silver with 40.95% confidence.',
    screens: ['Red sample classified as red', 'Yellow sample classified as yellow', 'Blue sample incorrectly classified as silver'],
  },
  {
    slug: 'face-controlled-fruit-ninja',
    title: 'Face-Controlled Fruit Catcher',
    category: 'Desktop',
    color: '#ebefdd',
    tools: ['C#', 'Windows Forms', 'Computer vision'],
    summary: 'A hands-free arcade game that maps the player’s head position to a basket for catching falling fruit.',
    detail: 'I separated the game rules from the camera input so I could run seven automated checks for scoring, lives and restarts. These captures show simulated position input with the webcam disconnected.',
    screens: ['Simulated movement during a round', 'Successful catches with simulated input', 'End of a simulated round after four misses'],
  },
]
