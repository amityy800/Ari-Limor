import React from 'react';
import { ariLimorImageUrl } from '../assets/images';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-base font-semibold leading-7 text-blue-600">הסיפור שלי</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">ארי לימור</h1>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            משחיין בנבחרת ישראל למוביל צוותי מכירות בחברות הייטק גלובליות. המסע שלי לימד אותי דבר אחד: הצלחה אמיתית, בספורט ובעסקים, מגיעה מאנרגיה פנימית, משמעת וחיבור אנושי אותנטי.
          </p>
        </div>
        
        <div className="mt-16 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">מהספורט לעסקים</h2>
                    <p className="text-lg text-gray-600 leading-relaxed space-y-4">
                        <span>
                            הרקע שלי כשחיין הישגי לימד אותי על חתירה בלתי מתפשרת למצוינות, עמידה בלחצים והצבת יעדים. את אותה התשוקה והמשמעת אני מביא לעולם המכירות כבר 20 שנה.
                        </span>
                        <span>
                            עם תואר ראשון בתקשורת מאוניברסיטת מרילנד ותואר שני בתקשורת המונים מאוניברסיטת חיפה, אני משלב את הפסיכולוגיה של השכנוע עם ניסיון מעשי בהובלת צוותים להישגים יוצאי דופן.
                        </span>
                    </p>
                </div>
                <div>
                     <img className="rounded-lg shadow-xl object-cover w-full h-full" src={ariLimorImageUrl} alt="Ari Limor lecturing" />
                </div>
            </div>
        </div>

        <div className="mt-20 max-w-5xl mx-auto bg-gray-50 p-10 rounded-lg">
             <h2 className="text-3xl font-bold tracking-tight text-gray-900 text-center mb-6">גישה ייחודית למכירות</h2>
             <p className="text-lg text-gray-600 leading-relaxed text-center">
                אני מאמין שצריך "למכור עם אנרגיה ולמכור אמיתי". במקום להתמקד בעסקה חד פעמית, אני מלמד איך לבנות מערכות יחסים ארוכות טווח עם לקוחות, המבוססות על הקשבה, אמינות וחיבור אותנטי. זו הדרך להפוך את אנשי המכירות שלכם ליועצים מהימנים שלקוחות רוצים לקנות מהם.
             </p>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;