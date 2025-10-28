import React from 'react';
import { Link } from 'react-router-dom';
import { ariLimorImageUrl } from '../assets/images';

const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative flex items-center justify-center h-screen text-white text-center" style={{ backgroundImage: `url(${ariLimorImageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative container mx-auto px-4 text-center z-10">
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4 animate-fade-in-down">
            מכירות אותנטיות. אנרגיה מנצחת.
          </h1>
          <p className="text-lg md:text-2xl font-light max-w-3xl mx-auto mb-8 animate-fade-in-up">
            הגישה הייחודית של ארי לימור שתהפוך את צוות המכירות שלכם לכוח בלתי ניתן לעצירה.
          </p>
          <div className="space-x-4 space-x-reverse animate-fade-in-up">
            <Link
              to="/services"
              className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-100 transition-transform duration-300 transform hover:scale-105"
            >
              השירותים שלנו
            </Link>
            <Link
              to="/contact"
              className="inline-block border-2 border-white text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              יצירת קשר
            </Link>
          </div>
        </div>
      </section>

      {/* About Ari Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">הכירו את ארי לימור</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                עם 20 שנות ניסיון בעולמות המכירות וההייטק ורקע כספורטאי נבחרת ישראל, ארי מביא גישה ייחודית המשלבת משמעת ברזל, חתירה למצוינות ואנרגיה מתפרצת. הוא מאמין שמכירה אמיתית נובעת מחיבור אותנטי, לא מטכניקות.
              </p>
              <Link to="/about" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105">
                עוד על הסיפור של ארי
              </Link>
            </div>
            <div>
              <img className="rounded-lg shadow-xl object-cover w-full h-auto" src={ariLimorImageUrl} alt="ארי לימור" />
            </div>
          </div>
        </div>
      </section>


      {/* Services Preview Section */}
      <section className="bg-gray-100 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">איך אני יכול לעזור?</h2>
            <p className="text-lg text-gray-600 mt-2">שלושה מסלולים להצלחה במכירות.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-3">הרצאה מעוררת השראה</h3>
              <p className="text-gray-600 mb-6">"אותנטיות במכירות – שאנרגיה מנצחת מכירות".</p>
              <Link to="/services" className="font-bold text-blue-600 hover:underline">לפרטים נוספים</Link>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-3">אימון אישי (OJT)</h3>
              <p className="text-gray-600 mb-6">ליווי צמוד בשטח להשגת מטרות אישיות ועסקיות.</p>

              <Link to="/services" className="font-bold text-blue-600 hover:underline">לפרטים נוספים</Link>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-3">סדנת מכירות לצוותים</h3>
              <p className="text-gray-600 mb-6">להפוך את הצוות לאנשי מכירות שסוגרים עסקאות.</p>
              <Link to="/services" className="font-bold text-blue-600 hover:underline">לפרטים נוספים</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;