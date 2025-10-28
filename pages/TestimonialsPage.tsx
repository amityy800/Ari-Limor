import React from 'react';

const testimonials = [
  {
    quote: "ההרצאה של ארי הייתה נקודת המפנה עבור צוות המכירות שלנו. האנרגיה שלו מדבקת והכלים שקיבלנו יצרו שינוי מיידי בתוצאות.",
    name: "דנה כהן",
    company: "מנהלת מכירות, חברת הייטק",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
  },
  {
    quote: "הליווי האישי עם ארי עזר לי לשבור תקרת זכוכית. הוא ידע לאתגר אותי בדיוק בנקודות הנכונות ובנה לי את הביטחון לסגור עסקאות גדולות יותר.",
    name: "יוסי לוי",
    company: "איש מכירות בכיר",
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop"
  },
   {
    quote: "הסדנה של ארי גיבשה את הצוות ונתנה לנו שפה משותפת. הגישה האותנטית הפכה את תהליך המכירה למהנה יותר ואפקטיבי פי כמה.",
    name: "מיכל שוורץ",
    company: "סמנכ\"לית שיווק",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop"
  },
   {
    quote: "ארי הוא לא עוד יועץ. הוא מאמן אמיתי שחי ונושם את עולם המכירות. הגישה שלו מבוססת על ניסיון אמיתי מהשטח וזה מורגש בכל מילה.",
    name: "אביב גל",
    company: "מנכ\"ל, סטארטאפ",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
  }
];

const TestimonialsPage: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">סיפורי הצלחה</h1>
          <p className="mt-4 text-xl text-gray-600">
            מה לקוחות אומרים על העבודה עם ארי לימור.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-8 flex flex-col items-center text-center">
              <img className="h-20 w-20 rounded-full object-cover mx-auto" src={testimonial.imageUrl} alt={testimonial.name} />
              <blockquote className="mt-6 text-lg font-medium text-gray-700 leading-relaxed">
                <p>"{testimonial.quote}"</p>
              </blockquote>
              <footer className="mt-4">
                <div className="font-bold text-gray-900">{testimonial.name}</div>
                <div className="text-gray-500">{testimonial.company}</div>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;
