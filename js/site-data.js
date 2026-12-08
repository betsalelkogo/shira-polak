/*
 * כל התוכן המשתנה של האתר נמצא בקובץ הזה.
 * כדי להוסיף פרויקט: יוצרים תיקייה ב-images/projects/<slug>/ עם cover.jpg ותמונות נוספות,
 * ומוסיפים אובייקט חדש למערך projects.
 */
window.SITE = {
  name: 'שירה פולק',
  role: 'תכנון ועיצוב פנים',
  tagline: 'ליווי שיפוצים, בנייה פרטית ודירות קבלן',

  phone: '054-585-4380',
  whatsapp: '972545854380',
  email: 'shiraharison@gmail.com',
  area: 'טלמון',
  instagram: 'https://www.instagram.com/shira.polak.interiordesign/',

  // כתובת Formspree (או שירות דומה). אם ריק – הטופס שולח את הפנייה לוואטסאפ.
  formEndpoint: '',

  projects: [
    {
      slug: 'modern-house',
      title: 'בית פרטי מודרני במודיעין',
      type: 'בית פרטי',
      location: 'מודיעין',
      size: '280 מ"ר',
      year: '2025',
      cover: 'images/projects/modern-house/cover.jpg',
      images: [
        'images/projects/modern-house/1.jpg',
        'images/projects/modern-house/2.jpg',
        'images/projects/modern-house/3.jpg'
      ],
      description: [
        'משפחה צעירה שחלמה על בית פתוח, מואר ונקי – עם מקום לכל אחד מבני המשפחה.',
        'שילבנו קווים נקיים, עץ אלון טבעי וגוונים חמים של חול ואבן, ויצרנו רצף אחד בין המטבח, פינת האוכל והסלון.'
      ]
    },
    {
      slug: 'penthouse',
      title: 'פנטהאוז בתל אביב',
      type: 'פנטהאוז',
      location: 'תל אביב',
      size: '190 מ"ר',
      year: '2025',
      cover: 'images/projects/penthouse/cover.jpg',
      images: [
        'images/projects/penthouse/1.jpg',
        'images/projects/penthouse/2.jpg',
        'images/projects/penthouse/3.jpg'
      ],
      description: [
        'פנטהאוז עם נוף פתוח לעיר, שעוצב כמקום מפלט שקט מהקצב העירוני.',
        'בחרנו חומרים רכים, טקסטילים טבעיים ותאורה שכבתית שמשנה את האווירה לאורך היום.'
      ]
    },
    {
      slug: 'pool-villa',
      title: 'וילה עם בריכה בהרצליה',
      type: 'וילה',
      location: 'הרצליה',
      size: '420 מ"ר',
      year: '2024',
      cover: 'images/projects/pool-villa/cover.jpg',
      images: [
        'images/projects/pool-villa/1.jpg',
        'images/projects/pool-villa/2.jpg',
        'images/projects/pool-villa/3.jpg'
      ],
      description: [
        'וילה רחבת ידיים שבה הפנים והחוץ נפגשים – חלונות ענק, פטיו ובריכה כחלק מהחוויה היומיומית.',
        'הקפדנו על פלטה מאופקת ויוקרתית, עם נגיעות של שיש, מתכת מוברשת ועץ כהה.'
      ]
    },
    {
      slug: 'young-apartment',
      title: 'דירה לזוג צעיר ברמת גן',
      type: 'דירה',
      location: 'רמת גן',
      size: '110 מ"ר',
      year: '2024',
      cover: 'images/projects/young-apartment/cover.jpg',
      images: [
        'images/projects/young-apartment/1.jpg',
        'images/projects/young-apartment/2.jpg',
        'images/projects/young-apartment/3.jpg'
      ],
      description: [
        'דירת קבלן שהפכה לבית עם אופי – צבע ירוק עמוק, פתרונות אחסון חכמים ופינת עבודה מהבית.',
        'כל סנטימטר תוכנן כדי שהדירה תרגיש מרווחת, אישית ונעימה.'
      ]
    },
    {
      slug: 'country-house',
      title: 'בית בסגנון כפרי מודרני',
      type: 'בית פרטי',
      location: 'עמק חפר',
      size: '240 מ"ר',
      year: '2024',
      cover: 'images/projects/country-house/cover.jpg',
      images: [
        'images/projects/country-house/1.jpg',
        'images/projects/country-house/2.jpg',
        'images/projects/country-house/3.jpg'
      ],
      description: [
        'בית משפחתי שמשלב חום כפרי עם ניקיון מודרני – עץ ממוחזר, פשתן וקרמיקה בעבודת יד.',
        'המטרה הייתה בית שמזמין להתכנס, לבשל ולארח.'
      ]
    },
    {
      slug: 'sharon-home',
      title: 'בית משפחה בשרון',
      type: 'בית פרטי',
      location: 'רעננה',
      size: '320 מ"ר',
      year: '2023',
      cover: 'images/projects/sharon-home/cover.jpg',
      images: [
        'images/projects/sharon-home/1.jpg',
        'images/projects/sharon-home/2.jpg',
        'images/projects/sharon-home/3.jpg'
      ],
      description: [
        'תכנון ועיצוב מלא של בית חדש, מהשלד ועד הפריט האחרון.',
        'יצרנו חללים פונקציונליים לחיי משפחה עמוסים, בלי לוותר על אסתטיקה מוקפדת.'
      ]
    }
  ],

  // מערך ריק מסתיר את אזור ההמלצות בעמוד הבית.
  testimonials: [
    {
      text: 'שירה הבינה בדיוק מה אנחנו רוצים עוד לפני שאנחנו ידענו. התוצאה מרגשת אותנו כל פעם מחדש.',
      name: 'משפחת לוי, מודיעין'
    },
    {
      text: 'ליווי מקצועי, סבלני ומדויק לאורך כל הדרך. כל פרט נבחר בקפידה, והבית פשוט מושלם.',
      name: 'דנה ואורי, תל אביב'
    },
    {
      text: 'הגענו עם הרבה רעיונות ומעט סדר. שירה הפכה אותם לבית שמרגיש בדיוק כמונו.',
      name: 'משפחת כהן, הרצליה'
    }
  ]
};
