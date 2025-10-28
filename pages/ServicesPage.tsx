import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'הרצאה: אותנטיות במכירות',
    subtitle: 'שאנרגיה מנצחת מכירות',
    description: 'הרצאה דינמית ומעוררת השראה החושפת את סודות המכירה האותנטית. המשתתפים מקבלים כלים פרקטיים לחיבור רגשי עם לקוחות, בניית ביטחון עצמי ופיתוח מיינדסט מנצח.',
    targetAudience: 'כנסים מקצועיים, אירועי חברה, ארגונים, מנהלים וצוותי מכירות.',
    benefits: [
      'כלים פרקטיים לחיבור רגשי עם לקוחות',
      'בניית ביטחון עצמי בלתי מעורער במכירה',
      'רתימת אנרגיה אישית והנעת תהליכי מכירה',
      'פיתוח מיינדסט של מנצחים',
    ],
  },
  {
    title: 'On the Job Training (OJT)',
    subtitle: 'אימון אישי וליווי בשטח להצלחה',
    description: 'תוכנית אימון מותאמת אישית (אחד על אחד או בקבוצות קטנות) הכוללת ליווי צמוד בשטח. האימון מתמקד בפיתוח מיומנויות ספציפיות, התמודדות עם אתגרים בזמן אמת ושיפור טכניקות משא ומתן.',
    targetAudience: 'אנשי מכירות, מנהלי מכירות ובעלי עסקים המעוניינים בליווי אישי.',
    benefits: [
      'שיפור ביצועים מדיד',
      'פיתוח חוסן מנטלי והגברת מוטיבציה',
      'ליווי צמוד בהתמודדות עם אתגרים',
      'מימוש פוטנציאל אישי ועסקי',
    ],
  },
  {
    title: 'סדנת מכירות לצוותים',
    subtitle: 'להפוך את הצוות שלך לאנשי מכירות שמביאים תוצאות',
    description: 'סדנה מעשית, חווייתית ואינטראקטיבית המקנה כלים מתקדמים למכירה אותנטית, טכניקות סגירה אפקטיביות, ואסטרטגיות יצירתיות להתמודדות עם התנגדויות.',
    targetAudience: 'צוותי מכירות בארגונים, חברות הייטק ומנהלי צוותים.',
    benefits: [
      'כלים מתקדמים למכירה אותנטית',
      'טכניקות סגירה אפקטיביות',
      'בניית מורל צוותי חזק',
      'הגדלה משמעותית של המכירות',
    ],
  },
];

const ServicesPage: React.FC = () => {
  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">השירותים שלנו</h1>
          <p className="mt-4 text-xl text-gray-600">
            תוכניות מותאמות אישית להעלאת האנרגיה והתוצאות של צוות המכירות שלכם.
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-800">{service.title}</h2>
              <p className="text-xl text-blue-600 font-semibold mt-1 mb-4">{service.subtitle}</p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">{service.description}</p>
              
              <div className="mb-6">
                 <h3 className="text-lg font-bold text-gray-800 mb-2">למי זה מתאים?</h3>
                 <p className="text-gray-600">{service.targetAudience}</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">תועלות מרכזיות:</h3>
                <ul className="space-y-2">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="flex-shrink-0 h-6 w-6 text-green-500 mt-1 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center bg-blue-50 p-10 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">מוכנים לקחת את המכירות שלכם לשלב הבא?</h2>
          <p className="text-lg text-gray-600 mb-6">בואו נדבר על איך אני יכול לעזור לצוות שלכם למצות את הפוטנציאל המלא שלו.</p>
          <Link to="/contact" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105">
            תיאום שיחת ייעוץ
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ServicesPage;
