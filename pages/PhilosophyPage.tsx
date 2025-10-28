import React from 'react';

const PhilosophyPage: React.FC = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-base font-semibold leading-7 text-blue-600">הגישה שלי</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">למכור עם אנרגיה, למכור אמיתי</h1>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            אני מאמין שמכירות הן לא מניפולציה, אלא יצירת קשר. הגישה שלי שוברת מוסכמות ומעצימה את איש המכירות להביא את עצמו לידי ביטוי, לבנות אמון ולהשיג תוצאות יוצאות דופן.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
            <div className="bg-red-50 p-8 rounded-lg border border-red-200">
                <h2 className="text-2xl font-bold text-red-800 mb-4">הגישה המסורתית (השגויה)</h2>
                <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start"><span className="text-red-500 font-bold mr-2 text-xl">&times;</span><span>התמקדות בטכניקות וסקריפטים.</span></li>
                    <li className="flex items-start"><span className="text-red-500 font-bold mr-2 text-xl">&times;</span><span>לחץ לסגור עסקה בכל מחיר.</span></li>
                    <li className="flex items-start"><span className="text-red-500 font-bold mr-2 text-xl">&times;</span><span>ראיית הלקוח כיעד ולא כשותף.</span></li>
                    <li className="flex items-start"><span className="text-red-500 font-bold mr-2 text-xl">&times;</span><span>תחושת התנצלות ואי נוחות בתהליך.</span></li>
                </ul>
            </div>
             <div className="bg-green-50 p-8 rounded-lg border border-green-200">
                <h2 className="text-2xl font-bold text-green-800 mb-4">מכירה אותנטית (הגישה שלי)</h2>
                <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start"><span className="text-green-500 font-bold mr-2 text-xl">&check;</span><span>התמקדות בבניית אמון וחיבור אנושי.</span></li>
                    <li className="flex items-start"><span className="text-green-500 font-bold mr-2 text-xl">&check;</span><span>הקשבה עמוקה לצרכי הלקוח.</span></li>
                    <li className="flex items-start"><span className="text-green-500 font-bold mr-2 text-xl">&check;</span><span>רתימת האנרגיה הפנימית ליצירת שיחה משמעותית.</span></li>
                    <li className="flex items-start"><span className="text-green-500 font-bold mr-2 text-xl">&check;</span><span>סגירת עסקאות מתוך ביטחון וערך אמיתי.</span></li>
                </ul>
            </div>
        </div>

        <div className="mt-20 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">עקרונות הגישה</h2>
            <div className="space-y-8">
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">1. אנרגיה מנצחת מכירות</h3>
                    <p className="text-lg text-gray-600">האנרגיה שאתה מביא לשיחת מכירה חשובה יותר מכל סקריפט. אני מלמד איך לתעל את האנרגיה הפנימית שלך כדי ליצור שיחה סוחפת, בטוחה ומשכנעת.</p>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">2. אותנטיות בונה אמון</h3>
                    <p className="text-lg text-gray-600">לקוחות קונים מאנשים שהם סומכים עליהם. ככל שתהיה יותר אתה, כך תבנה מערכות יחסים חזקות יותר. הגישה שלי עוזרת לאנשי מכירות למצוא את הקול הייחודי שלהם ולהשתמש בו כדי להתחבר ללקוחות.</p>
                </div>
                 <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">3. מהקשבה להצלחה</h3>
                    <p className="text-lg text-gray-600">מכירה אמיתית היא 80% הקשבה ו-20% דיבור. אני מלמד טכניקות הקשבה אקטיבית שחושפות את הצרכים האמיתיים של הלקוח והופכות את תהליך המכירה לפתרון בעיות משותף.</p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default PhilosophyPage;
