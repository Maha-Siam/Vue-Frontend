
export const recipes = [
  {
    id: 1,
    name: 'مجدرة',
    country: 'فلسطين',
    category: 'main-dishes',
    categoryName: 'وجبات رئيسية',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    preparationTime: 40,
    servings: 4,
    ingredients: [
      { name: 'عدس', quantity: 'كوب' },
      { name: 'أرز', quantity: 'نصف كوب' },
      { name: 'بصل', quantity: 'حبتان' },
      { name: 'زيت زيتون', quantity: 'ملعقتان' }
    ],
    instructions: [
      'اغسل العدس جيدًا.',
      'اسلق العدس في الماء حتى ينضج جزئيًا.',
      'أضف الأرز واترك المكونات حتى تنضج.',
      'حمّر البصل بزيت الزيتون.',
      'قدّم المجدرة مع البصل المحمّر.'
    ]
  },

  {
    id: 2,
    name: 'شكشوكة',
    country: 'بلاد الشام',
    category: 'main-dishes',
    categoryName: 'وجبات رئيسية',
    image: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?w=600',
    preparationTime: 20,
    servings: 2,
    ingredients: [
      { name: 'بيض', quantity: 'حبتان' },
      { name: 'بندورة', quantity: 'حبتان' },
      { name: 'بصل', quantity: 'حبة' },
      { name: 'فلفل أخضر', quantity: 'حبة' }
    ],
    instructions: [
      'قطّع البصل والفلفل والبندورة.',
      'قلّب البصل والفلفل في الزيت.',
      'أضف البندورة واتركها حتى تنضج.',
      'أضف البيض واتركه حتى يستوي.'
    ]
  },

  {
    id: 3,
    name: 'سلطة خضار',
    country: 'بلاد الشام',
    category: 'salads',
    categoryName: 'سلطات',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    preparationTime: 15,
    servings: 3,
    ingredients: [
      { name: 'خيار', quantity: 'حبتان' },
      { name: 'بندورة', quantity: 'حبتان' },
      { name: 'خس', quantity: 'بعض الأوراق' },
      { name: 'ليمون', quantity: 'حبة' }
    ],
    instructions: [
      'اغسل الخضروات جيدًا.',
      'قطّع الخضروات إلى قطع صغيرة.',
      'أضف عصير الليمون.',
      'اخلط المكونات وقدّم السلطة.'
    ]
  },

  {
    id: 4,
    name: 'شوربة العدس',
    country: 'المطبخ العربي',
    category: 'soups',
    categoryName: 'شوربات',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600',
    preparationTime: 35,
    servings: 4,
    ingredients: [
      { name: 'عدس', quantity: 'كوب' },
      { name: 'جزر', quantity: 'حبة' },
      { name: 'بصل', quantity: 'حبة' },
      { name: 'كمون', quantity: 'ملعقة صغيرة' }
    ],
    instructions: [
      'اغسل العدس جيدًا.',
      'قطّع الجزر والبصل.',
      'ضع المكونات في قدر مع الماء.',
      'اتركها حتى تنضج.',
      'اخلط الشوربة وقدّمها ساخنة.'
    ]
  },

  {
    id: 5,
    name: 'كيكة الشوكولاتة',
    country: 'عالمي',
    category: 'desserts',
    categoryName: 'حلويات',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
    preparationTime: 50,
    servings: 8,
    ingredients: [
      { name: 'طحين', quantity: 'كوبان' },
      { name: 'بيض', quantity: 'حبتان' },
      { name: 'سكر', quantity: 'كوب' },
      { name: 'كاكاو', quantity: 'نصف كوب' }
    ],
    instructions: [
      'اخلط المكونات الجافة.',
      'أضف البيض وباقي المكونات السائلة.',
      'اخلط حتى يتجانس الخليط.',
      'اخبز الكيكة حتى تنضج.'
    ]
  },

  {
    id: 6,
    name: 'فطائر الجبن',
    country: 'بلاد الشام',
    category: 'pastries',
    categoryName: 'معجنات',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600',
    preparationTime: 45,
    servings: 6,
    ingredients: [
      { name: 'طحين', quantity: 'ثلاثة أكواب' },
      { name: 'جبنة', quantity: 'كوب' },
      { name: 'خميرة', quantity: 'ملعقة صغيرة' },
      { name: 'حليب', quantity: 'كوب' }
    ],
    instructions: [
      'اخلط الطحين والخميرة.',
      'أضف الحليب واعجن المكونات.',
      'اترك العجين حتى يتخمر.',
      'احشُ العجين بالجبنة.',
      'اخبز الفطائر حتى تتحمر.'
    ]
  }
]

export const featuredRecipes = recipes.slice(0, 4)
