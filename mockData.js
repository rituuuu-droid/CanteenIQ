// CanteenIQ Pre-Populated Mock Data — MOJO CAFETERIA (JAIN FET) Weekly Menu
import { FOOD_IMAGES } from './foodImages';

export const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const DAY_LABELS = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
  Sun: 'Sunday'
};

export const CANTEEN_DATA = {
  cafeteriaName: 'MOJO CAFETERIA (JAIN FET)',
  cutoffTimes: {
    breakfast: '07:30',
    lunch: '09:30',
    snacks: '15:30',
    dinner: '17:00'
  },
  mealTimings: {
    breakfast: { start: '08:00', end: '09:30', title: 'Breakfast Service' },
    lunch: { start: '12:30', end: '14:30', title: 'Lunch Service' },
    snacks: { start: '16:30', end: '17:45', title: 'Evening Snacks' },
    dinner: { start: '19:30', end: '21:30', title: 'Dinner Service' }
  },
  defaultStudentCount: 1000,
  baseRsvps: {
    breakfast: 640,
    lunch: 745,
    snacks: 580,
    dinner: 695
  },

  // Full 7-Day Weekly Menu from MOJO CAFETERIA (JAIN FET)
  weeklyMenu: {
    Mon: {
      breakfast: {
        id: 'mon_breakfast',
        mealType: 'breakfast',
        name: 'Bisibele Bath & Poha Platter',
        highlight: 'Hot Bisibele Bath + Crispy Poha Mixture + Toast & Beverage',
        items: ['Bisibele Bath', 'Poha Mixture', 'Sandwich Bread', 'Corn Flakes', 'Milk with Sugar', 'Mixed Fruit Jam', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.breakfastPongal,
        fallbackEmoji: '🍛',
        calories: 460,
        protein: '13g',
        portionGrams: { 'Rice & Lentils (Bisibele)': 180, 'Poha & Mixture': 80, 'Bread & Cornflakes': 60, 'Milk, Tea & Oil': 90 },
        costPerKg: { 'Rice & Lentils (Bisibele)': 82, 'Poha & Mixture': 95, 'Bread & Cornflakes': 110, 'Milk, Tea & Oil': 75 },
        dietaryOptions: ['Combo 1 & 2', 'Jain', 'No Milk']
      },
      lunch: {
        id: 'mon_lunch',
        mealType: 'lunch',
        name: 'Aloo Sabji, Dal & Ghee Rice Thali',
        highlight: 'Aloo Dry + Veg Sabji + Dal + Ghee Rice + Chapati + Curd',
        combo2Name: 'International Combo 2: Veg Pasta & Veg Sabji',
        combo2Items: ['Vegetable Sabji', 'Dal', 'Veg Pasta', 'Plain Rice', 'Salad', 'Chapati', 'Curd', 'Pickle'],
        items: ['Aloo Dry', 'Vegetable Sabji', 'Dal', 'Ghee Rice', 'Plain Rice', 'Salad', 'Chapati', 'Sambar', 'Curd', 'Fryums/Papad', 'Pickle'],
        imageUrl: FOOD_IMAGES.lunchThali,
        fallbackEmoji: '🍱',
        calories: 710,
        protein: '22g',
        portionGrams: { 'Rice & Ghee Rice': 160, 'Aloo & Veg Sabji': 140, 'Dal & Sambar': 110, 'Wheat Flour (Chapati)': 70, 'Curd, Salad & Papad': 80 },
        costPerKg: { 'Rice & Ghee Rice': 65, 'Aloo & Veg Sabji': 70, 'Dal & Sambar': 105, 'Wheat Flour (Chapati)': 42, 'Curd, Salad & Papad': 85 },
        dietaryOptions: ['Combo 1 (Regular)', 'Combo 2 (Intl)', 'Jain']
      },
      snacks: {
        id: 'mon_snacks',
        mealType: 'snacks',
        name: 'Crispy Bhel Poori & Chai',
        highlight: 'Tangy Bhel Poori + Fresh Sev + Plain Tea / Coffee',
        items: ['Bhel Poori', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.snacksImg,
        fallbackEmoji: '🥨',
        calories: 260,
        protein: '6g',
        portionGrams: { 'Puffed Rice & Sev': 75, 'Chutney, Onion & Tomato': 45, 'Tea / Coffee & Milk': 120 },
        costPerKg: { 'Puffed Rice & Sev': 120, 'Chutney, Onion & Tomato': 60, 'Tea / Coffee & Milk': 70 },
        dietaryOptions: ['Regular', 'Jain', 'Tea Only']
      },
      dinner: {
        id: 'mon_dinner',
        mealType: 'dinner',
        name: 'Chole Masala, Dal Makhni & Rice Kheer',
        highlight: 'Chole Masala + Dal Makhni + Peas Pulao + Chapati + Rice Kheer',
        items: ['Chole Masala', 'Dal Makhni', 'Peas Pulao', 'Plain Rice', 'Rasam', 'Chapati', 'Rice Kheer', 'Raita', 'Pickle'],
        imageUrl: FOOD_IMAGES.dinnerImg,
        fallbackEmoji: '🍲',
        calories: 740,
        protein: '24g',
        portionGrams: { 'Chickpeas (Chole)': 95, 'Black Urad (Dal Makhni)': 85, 'Basmati Rice & Pulao': 145, 'Wheat Flour (Chapati)': 65, 'Milk & Sugar (Kheer)': 75 },
        costPerKg: { 'Chickpeas (Chole)': 125, 'Black Urad (Dal Makhni)': 140, 'Basmati Rice & Pulao': 68, 'Wheat Flour (Chapati)': 42, 'Milk & Sugar (Kheer)': 85 },
        dietaryOptions: ['Regular', 'Jain', 'Low Spice']
      }
    },

    Tue: {
      breakfast: {
        id: 'tue_breakfast',
        mealType: 'breakfast',
        name: 'Idli, Medhu Vada & Sambar Platter',
        highlight: 'Plain Idly + Crispy Medhu Vada + Idli Sambar + Coconut Chutney',
        items: ['Plain Idly', 'Medhu Vada', 'Idli Sambar', 'Chutney', 'Sandwich Bread', 'Corn Flakes', 'Milk with Sugar', 'Mixed Fruit Jam', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.breakfastIdli,
        fallbackEmoji: '🍛',
        calories: 440,
        protein: '15g',
        portionGrams: { 'Idli & Vada Batter': 185, 'Sambar Vegetables & Dal': 130, 'Coconut & Chutney': 45, 'Bread, Milk & Oil': 70 },
        costPerKg: { 'Idli & Vada Batter': 75, 'Sambar Vegetables & Dal': 68, 'Coconut & Chutney': 135, 'Bread, Milk & Oil': 95 },
        dietaryOptions: ['Combo 1 & 2', 'Jain', 'Gluten-Free']
      },
      lunch: {
        id: 'tue_lunch',
        mealType: 'lunch',
        name: 'Pulses Masala & Tomato Rice Thali',
        highlight: 'Veg Dry + Pulses Masala + Dal + Tomato Rice + Chapati + Curd',
        combo2Name: 'International Combo 2: Veg Noodles & Pulses Masala',
        combo2Items: ['Pulses Masala', 'Dal', 'Veg Noodles', 'Plain Rice', 'Salad', 'Chapati', 'Curd', 'Pickle'],
        items: ['Vegetable Dry', 'Pulses Masala', 'Dal', 'Tomato Rice', 'Plain Rice', 'Salad', 'Chapati', 'Sambar', 'Curd', 'Fryums/Papad', 'Pickle'],
        imageUrl: FOOD_IMAGES.lunchThali,
        fallbackEmoji: '🍱',
        calories: 690,
        protein: '23g',
        portionGrams: { 'Rice & Tomato Rice': 160, 'Pulses & Dal': 120, 'Seasonal Vegetables': 110, 'Wheat Flour (Chapati)': 65, 'Curd, Papad & Oil': 75 },
        costPerKg: { 'Rice & Tomato Rice': 62, 'Pulses & Dal': 115, 'Seasonal Vegetables': 65, 'Wheat Flour (Chapati)': 42, 'Curd, Papad & Oil': 95 },
        dietaryOptions: ['Combo 1 (Regular)', 'Combo 2 (Intl)', 'Jain']
      },
      snacks: {
        id: 'tue_snacks',
        mealType: 'snacks',
        name: 'Spiced Masala Corn & Chai',
        highlight: 'Steamed Buttered Masala Corn + Plain Tea / Coffee',
        items: ['Masala Corn', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.snacksImg,
        fallbackEmoji: '🌽',
        calories: 230,
        protein: '7g',
        portionGrams: { 'Sweet Corn Kernels': 110, 'Butter & Chaat Spices': 20, 'Tea / Coffee & Milk': 120 },
        costPerKg: { 'Sweet Corn Kernels': 110, 'Butter & Chaat Spices': 260, 'Tea / Coffee & Milk': 70 },
        dietaryOptions: ['Regular', 'Jain', 'No Butter']
      },
      dinner: {
        id: 'tue_dinner',
        mealType: 'dinner',
        name: 'Methi Dal, Mix Veg Pulao & Cut Fruit',
        highlight: 'Potato Semy Gravy + Methi Dal + Mix Veg Pulao + Chapati + Cut Fruit',
        items: ['Potato Semy Gravy', 'Methi Dal', 'Mix Veg Pulao', 'Plain Rice', 'Rasam', 'Chapati', 'Cut Fruit', 'Raita', 'Pickle'],
        imageUrl: FOOD_IMAGES.dinnerImg,
        fallbackEmoji: '🍲',
        calories: 670,
        protein: '20g',
        portionGrams: { 'Potato & Gravy Veggies': 120, 'Methi & Toor Dal': 95, 'Rice & Veg Pulao': 145, 'Wheat Flour (Chapati)': 60, 'Fresh Cut Fruit & Curd': 90 },
        costPerKg: { 'Potato & Gravy Veggies': 58, 'Methi & Toor Dal': 112, 'Rice & Veg Pulao': 64, 'Wheat Flour (Chapati)': 42, 'Fresh Cut Fruit & Curd': 95 },
        dietaryOptions: ['Regular', 'Jain', 'Low Spice']
      }
    },

    Wed: {
      breakfast: {
        id: 'wed_breakfast',
        mealType: 'breakfast',
        name: 'Vegetable Upma / Semiya Bath',
        highlight: 'Fluffy Veg Upma + Coconut Chutney + Bread, Corn Flakes & Tea',
        items: ['Vegetable Upma', 'Chutney', 'Sandwich Bread', 'Corn Flakes', 'Milk with Sugar', 'Mixed Fruit Jam', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.breakfastPongal,
        fallbackEmoji: '🥣',
        calories: 410,
        protein: '12g',
        portionGrams: { 'Rava / Semiya & Veggies': 160, 'Coconut Chutney': 45, 'Bread & Cornflakes': 60, 'Milk, Tea & Oil': 80 },
        costPerKg: { 'Rava / Semiya & Veggies': 65, 'Coconut Chutney': 130, 'Bread & Cornflakes': 110, 'Milk, Tea & Oil': 75 },
        dietaryOptions: ['Combo 1 & 2', 'Jain', 'Light']
      },
      lunch: {
        id: 'wed_lunch',
        mealType: 'lunch',
        name: 'Aloo Mutter, Greenmoong & Kuska Thali',
        highlight: 'Greenmoong Dry + Aloo Mutter Masala + Dal + Kuska Rice + Rasam',
        combo2Name: 'International Combo 2: Veg Fried Rice & Aloo Mutter',
        combo2Items: ['Aloo Mutter Masala', 'Dal', 'Vegetable Fried Rice', 'Plain Rice', 'Salad', 'Chapati', 'Raita', 'Pickle'],
        items: ['Greenmoong Dry', 'Aloo Mutter Masala', 'Dal', 'Kuska Rice', 'Plain Rice', 'Salad', 'Chapati', 'Rasam', 'Raita', 'Fryums/Papad', 'Pickle'],
        imageUrl: FOOD_IMAGES.lunchThali,
        fallbackEmoji: '🍱',
        calories: 700,
        protein: '24g',
        portionGrams: { 'Kuska & Plain Rice': 160, 'Aloo Mutter & Greenmoong': 140, 'Dal & Rasam': 100, 'Wheat Flour (Chapati)': 65, 'Raita, Salad & Papad': 75 },
        costPerKg: { 'Kuska & Plain Rice': 62, 'Aloo Mutter & Greenmoong': 85, 'Dal & Rasam': 105, 'Wheat Flour (Chapati)': 42, 'Raita, Salad & Papad': 82 },
        dietaryOptions: ['Combo 1 (Regular)', 'Combo 2 (Intl)', 'Jain']
      },
      snacks: {
        id: 'wed_snacks',
        mealType: 'snacks',
        name: 'Fresh Bakery Puff & Chai',
        highlight: 'Warm Bakery Product (Veg Puff / Bun) + Plain Tea / Coffee',
        items: ['Bakery Product', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.snacksImg,
        fallbackEmoji: '🥐',
        calories: 290,
        protein: '6g',
        portionGrams: { 'Bakery Puff / Croissant': 85, 'Filling Veggies & Butter': 35, 'Tea / Coffee & Milk': 120 },
        costPerKg: { 'Bakery Puff / Croissant': 145, 'Filling Veggies & Butter': 110, 'Tea / Coffee & Milk': 70 },
        dietaryOptions: ['Regular', 'Tea Only', 'Coffee Only']
      },
      dinner: {
        id: 'wed_dinner',
        mealType: 'dinner',
        name: 'Paneer Sabji, Jeera Pulao & Ice Cream',
        highlight: 'Rich Paneer Sabji + Greenmoong Dal + Jeera Pulao + Ice Cream Cup',
        items: ['Paneer Sabji', 'Greenmoong Dal', 'Jeera Pulao', 'Plain Rice', 'Sambar', 'Chapati', 'Ice Cream Cup', 'Curd', 'Pickle'],
        imageUrl: FOOD_IMAGES.dinnerImg,
        fallbackEmoji: '🍨',
        calories: 760,
        protein: '27g',
        portionGrams: { 'Fresh Paneer': 85, 'Greenmoong Dal': 95, 'Rice & Jeera Pulao': 145, 'Wheat Flour (Chapati)': 60, 'Ice Cream Cup & Curd': 85 },
        costPerKg: { 'Fresh Paneer': 320, 'Greenmoong Dal': 118, 'Rice & Jeera Pulao': 64, 'Wheat Flour (Chapati)': 42, 'Ice Cream Cup & Curd': 140 },
        dietaryOptions: ['Regular', 'Jain', 'No Dessert']
      }
    },

    Thu: {
      breakfast: {
        id: 'thu_breakfast',
        mealType: 'breakfast',
        name: 'Rava Idli & Veg Sagu Platter',
        highlight: 'Steamed Rava Idli + Aromatic Veg Sagu + Chutney + Beverage',
        items: ['Rava Idli', 'Veg Sagu', 'Chutney', 'Sandwich Bread', 'Corn Flakes', 'Milk with Sugar', 'Mixed Fruit Jam', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.breakfastIdli,
        fallbackEmoji: '🍛',
        calories: 430,
        protein: '13g',
        portionGrams: { 'Rava & Curd Batter': 170, 'Veg Sagu Mix': 120, 'Coconut Chutney': 40, 'Bread, Milk & Oil': 70 },
        costPerKg: { 'Rava & Curd Batter': 72, 'Veg Sagu Mix': 68, 'Coconut Chutney': 135, 'Bread, Milk & Oil': 90 },
        dietaryOptions: ['Combo 1 & 2', 'Jain', 'Light']
      },
      lunch: {
        id: 'thu_lunch',
        mealType: 'lunch',
        name: 'Soya Masala & Lemon Rice Thali',
        highlight: 'Veg Dry + Soya Masala + Dal + Lemon Rice + Chapati + Curd',
        combo2Name: 'International Combo 2: Veg Pasta & Soya Masala',
        combo2Items: ['Soya Masala', 'Dal', 'Veg Pasta', 'Plain Rice', 'Salad', 'Chapati', 'Curd', 'Pickle'],
        items: ['Vegetable Dry', 'Soya Masala', 'Dal', 'Lemon Rice', 'Plain Rice', 'Salad', 'Chapati', 'Sambar', 'Curd', 'Fryums/Papad', 'Pickle'],
        imageUrl: FOOD_IMAGES.lunchThali,
        fallbackEmoji: '🍱',
        calories: 705,
        protein: '28g',
        portionGrams: { 'Lemon & Plain Rice': 160, 'Soya Chunks & Veg Dry': 125, 'Dal & Sambar': 110, 'Wheat Flour (Chapati)': 65, 'Curd, Salad & Papad': 75 },
        costPerKg: { 'Lemon & Plain Rice': 60, 'Soya Chunks & Veg Dry': 115, 'Dal & Sambar': 105, 'Wheat Flour (Chapati)': 42, 'Curd, Salad & Papad': 85 },
        dietaryOptions: ['Combo 1 (Regular)', 'Combo 2 (Intl)', 'High Protein']
      },
      snacks: {
        id: 'thu_snacks',
        mealType: 'snacks',
        name: 'Masala Poori / Pani Poori & Chai',
        highlight: 'Street-Style Masala Poori + Crispy Pani Poori + Tea / Coffee',
        items: ['Maala Poori', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.snacksImg,
        fallbackEmoji: '🥘',
        calories: 280,
        protein: '7g',
        portionGrams: { 'Crispy Poori & Ragda Peas': 110, 'Mint & Tamarind Water': 60, 'Tea / Coffee & Milk': 120 },
        costPerKg: { 'Crispy Poori & Ragda Peas': 105, 'Mint & Tamarind Water': 55, 'Tea / Coffee & Milk': 70 },
        dietaryOptions: ['Regular', 'Jain', 'Mild Spice']
      },
      dinner: {
        id: 'thu_dinner',
        mealType: 'dinner',
        name: 'Soppu Dal, Ghee Rice & Kesari Bhath',
        highlight: 'Pulses Masala + Soppu Dal + Ghee Rice + Chapati + Kesari Bhath',
        items: ['Pulses Masala', 'Soppu Dal', 'Ghee Rice', 'Plain Rice', 'Rasam', 'Chapati', 'Kesari Bhath', 'Raita', 'Pickle'],
        imageUrl: FOOD_IMAGES.dinnerImg,
        fallbackEmoji: '🍲',
        calories: 730,
        protein: '22g',
        portionGrams: { 'Pulses Masala': 100, 'Spinach (Soppu) & Dal': 105, 'Ghee & Plain Rice': 145, 'Wheat Flour (Chapati)': 60, 'Rava, Ghee & Saffron (Kesari)': 70 },
        costPerKg: { 'Pulses Masala': 115, 'Spinach (Soppu) & Dal': 95, 'Ghee & Plain Rice': 68, 'Wheat Flour (Chapati)': 42, 'Rava, Ghee & Saffron (Kesari)': 135 },
        dietaryOptions: ['Regular', 'Jain', 'No Sweet']
      }
    },

    Fri: {
      breakfast: {
        id: 'fri_breakfast',
        mealType: 'breakfast',
        name: 'Golden Kara Pongal & Chutney',
        highlight: 'Ghee-Tempered Kara Pongal + Coconut Chutney + Bread & Beverage',
        items: ['Kara Pongal', 'Chutney', 'Sandwich Bread', 'Corn Flakes', 'Milk with Sugar', 'Mixed Fruit Jam', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.breakfastPongal,
        fallbackEmoji: '🥣',
        calories: 470,
        protein: '14g',
        portionGrams: { 'Rice & Moong Dal (Pongal)': 185, 'Ghee, Pepper & Cashew': 25, 'Coconut Chutney': 45, 'Bread, Milk & Tea': 85 },
        costPerKg: { 'Rice & Moong Dal (Pongal)': 85, 'Ghee, Pepper & Cashew': 380, 'Coconut Chutney': 130, 'Bread, Milk & Tea': 80 },
        dietaryOptions: ['Combo 1 & 2', 'Jain', 'Low Ghee']
      },
      lunch: {
        id: 'fri_lunch',
        mealType: 'lunch',
        name: 'Cabbage Manchurian & Veg Fried Rice',
        highlight: 'Indo-Chinese Friday! Cabbage Manchurian + Veg Fried Rice + Majjige Huli',
        combo2Name: 'International Combo 2: Manchurian & Fried Rice Special',
        combo2Items: ['Chapati', 'Cabbage Manchurian', 'Veg Fried Rice', 'Dal', 'Plain Rice', 'Rasam (Majjige Huli)', 'Raita', 'Pickle'],
        items: ['Chapati', 'Cabbage Manchurian', 'Veg Fried Rice', 'Dal', 'Plain Rice', 'Rasam (Majjige Huli)', 'Raita', 'Pickle'],
        imageUrl: FOOD_IMAGES.lunchSpecial,
        fallbackEmoji: '🥡',
        calories: 745,
        protein: '19g',
        portionGrams: { 'Basmati Fried Rice': 165, 'Cabbage Manchurian Balls': 135, 'Dal & Majjige Huli': 110, 'Wheat Flour (Chapati)': 65, 'Sauces, Raita & Oil': 65 },
        costPerKg: { 'Basmati Fried Rice': 70, 'Cabbage Manchurian Balls': 92, 'Dal & Majjige Huli': 98, 'Wheat Flour (Chapati)': 42, 'Sauces, Raita & Oil': 115 },
        dietaryOptions: ['Combo 1 (Regular)', 'Combo 2 (Intl)', 'Jain']
      },
      snacks: {
        id: 'fri_snacks',
        mealType: 'snacks',
        name: 'Hot Masala Maggi & Chai',
        highlight: 'Campus Favorite Steaming Veg Maggi + Plain Tea / Coffee',
        items: ['Maggi', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.snacksImg,
        fallbackEmoji: '🍜',
        calories: 310,
        protein: '8g',
        portionGrams: { 'Instant Noodles & Tastemaker': 85, 'Peas, Carrot & Onion': 35, 'Tea / Coffee & Milk': 120 },
        costPerKg: { 'Instant Noodles & Tastemaker': 165, 'Peas, Carrot & Onion': 65, 'Tea / Coffee & Milk': 70 },
        dietaryOptions: ['Regular', 'No Onion/Garlic', 'Extra Spicy']
      },
      dinner: {
        id: 'fri_dinner',
        mealType: 'dinner',
        name: 'Aloo Chole, Methi Pulao & Banana',
        highlight: 'Aloo Chole Masala + Ajwani Dal + Methi Pulao + Chapati + Fresh Banana',
        items: ['Aloo Chole Masala', 'Ajwani Dal', 'Methi Pulao', 'Plain Rice', 'Sambar', 'Chapati', 'Banana', 'Curd', 'Pickle'],
        imageUrl: FOOD_IMAGES.dinnerImg,
        fallbackEmoji: '🍲',
        calories: 715,
        protein: '22g',
        portionGrams: { 'Kabuli Chole & Potato': 120, 'Ajwani Dal & Sambar': 100, 'Methi Pulao & Rice': 145, 'Wheat Flour (Chapati)': 60, 'Banana & Curd': 105 },
        costPerKg: { 'Kabuli Chole & Potato': 105, 'Ajwani Dal & Sambar': 108, 'Methi Pulao & Rice': 64, 'Wheat Flour (Chapati)': 42, 'Banana & Curd': 72 },
        dietaryOptions: ['Regular', 'Jain', 'Low Spice']
      }
    },

    Sat: {
      breakfast: {
        id: 'sat_breakfast',
        mealType: 'breakfast',
        name: 'Fluffy Poori & Bombay Sagu',
        highlight: 'Weekend Special Hot Poori + Bombay Potato Sagu + Chutney',
        items: ['Poori', 'Bombay Sagu', 'Chutney', 'Sandwich Bread', 'Corn Flakes', 'Milk with Sugar', 'Mixed Fruit Jam', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.breakfastPongal,
        fallbackEmoji: '🫓',
        calories: 510,
        protein: '12g',
        portionGrams: { 'Whole Wheat Flour (Poori)': 130, 'Potato & Gram Flour Sagu': 140, 'Cooking Oil': 35, 'Bread, Milk & Tea': 85 },
        costPerKg: { 'Whole Wheat Flour (Poori)': 45, 'Potato & Gram Flour Sagu': 62, 'Cooking Oil': 160, 'Bread, Milk & Tea': 80 },
        dietaryOptions: ['Combo 1 & 2', 'Jain', 'Light']
      },
      lunch: {
        id: 'sat_lunch',
        mealType: 'lunch',
        name: 'Aloo Methi, Black Channa & Soya Pulao',
        highlight: 'Black Channa Dry + Aloo Methi Masala + Dal + Soya Pulao + Curd',
        combo2Name: 'International Combo 2: Veg Fried Rice & Aloo Methi',
        combo2Items: ['Aloo Methi Masala', 'Dal', 'Vegetable Fried Rice', 'Plain Rice', 'Salad', 'Chapati', 'Curd', 'Pickle'],
        items: ['Black Channa Dry', 'Aloo Methi Masala', 'Dal', 'Soya Pulao', 'Plain Rice', 'Salad', 'Chapati', 'Sambar', 'Curd', 'Fryums/Papad', 'Pickle'],
        imageUrl: FOOD_IMAGES.lunchThali,
        fallbackEmoji: '🍱',
        calories: 720,
        protein: '26g',
        portionGrams: { 'Soya Pulao & Rice': 160, 'Black Channa & Aloo Methi': 135, 'Dal & Sambar': 110, 'Wheat Flour (Chapati)': 65, 'Curd, Salad & Papad': 75 },
        costPerKg: { 'Soya Pulao & Rice': 68, 'Black Channa & Aloo Methi': 98, 'Dal & Sambar': 105, 'Wheat Flour (Chapati)': 42, 'Curd, Salad & Papad': 85 },
        dietaryOptions: ['Combo 1 (Regular)', 'Combo 2 (Intl)', 'Jain']
      },
      snacks: {
        id: 'sat_snacks',
        mealType: 'snacks',
        name: 'Crispy Veg Samosa & Sweet Chutney',
        highlight: 'Golden Punjabi Samosa + Sweet Tamarind Chutney + Plain Tea / Coffee',
        items: ['Veg Samosa', 'Sweet Chutney', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.snacksImg,
        fallbackEmoji: '🥟',
        calories: 320,
        protein: '7g',
        portionGrams: { 'Maida Crust & Potato Filling': 115, 'Tamarind Sweet Chutney': 30, 'Tea / Coffee & Milk': 120 },
        costPerKg: { 'Maida Crust & Potato Filling': 115, 'Tamarind Sweet Chutney': 95, 'Tea / Coffee & Milk': 70 },
        dietaryOptions: ['Regular', 'Jain', 'No Chutney']
      },
      dinner: {
        id: 'sat_dinner',
        mealType: 'dinner',
        name: 'Channa Dal Tadka, Aloo Pulao & Cut Fruit',
        highlight: 'Vegetable Sabji + Channa Dal Tadka + Aloo Pulao + Chapati + Cut Fruit',
        items: ['Vegetable Sabji', 'Channa Dal Tadka', 'Aloo Pulao', 'Plain Rice', 'Sambar', 'Chapati', 'Cut Fruit', 'Raita', 'Pickle'],
        imageUrl: FOOD_IMAGES.dinnerImg,
        fallbackEmoji: '🍲',
        calories: 690,
        protein: '21g',
        portionGrams: { 'Mixed Vegetable Sabji': 115, 'Channa Dal Tadka': 95, 'Aloo Pulao & Rice': 145, 'Wheat Flour (Chapati)': 60, 'Cut Fruit & Raita': 90 },
        costPerKg: { 'Mixed Vegetable Sabji': 68, 'Channa Dal Tadka': 108, 'Aloo Pulao & Rice': 64, 'Wheat Flour (Chapati)': 42, 'Cut Fruit & Raita': 95 },
        dietaryOptions: ['Regular', 'Jain', 'Low Spice']
      }
    },

    Sun: {
      breakfast: {
        id: 'sun_breakfast',
        mealType: 'breakfast',
        name: 'Sunday Special Plain Dosa & Palya',
        highlight: 'Crispy Golden Dosa + Aloo Dosa Palya + Dosa Sambar + Chutney',
        items: ['Plain Dosa', 'Dosa Palya', 'Dosa Sambar', 'Chutney', 'Sandwich Bread', 'Corn Flakes', 'Milk with Sugar', 'Mixed Fruit Jam', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.breakfastIdli,
        fallbackEmoji: '🥞',
        calories: 465,
        protein: '13g',
        portionGrams: { 'Fermented Dosa Batter': 175, 'Potato Palya & Sambar': 135, 'Coconut Chutney': 45, 'Bread, Milk & Ghee': 70 },
        costPerKg: { 'Fermented Dosa Batter': 75, 'Potato Palya & Sambar': 65, 'Coconut Chutney': 135, 'Bread, Milk & Ghee': 105 },
        dietaryOptions: ['Combo 1 & 2', 'Jain', 'Crispy']
      },
      lunch: {
        id: 'sun_lunch',
        mealType: 'lunch',
        name: 'Sunday Feast: Veg Biryani & Paneer Sabji',
        highlight: 'Aromatic Veg Biriyani + Vegetable Paneer Sabji + Veg Salan + Chapati + Raita',
        combo2Name: 'International Combo 2: Veg Biryani & Paneer Feast',
        combo2Items: ['Chapati', 'Vegetable Paneer Sabji', 'Veg Biriyani', 'Veg Salan', 'Raita', 'Plain Rice', 'Pickle'],
        items: ['Vegetable Paneer Sabji', 'Veg Biriyani', 'Chapati', 'Veg Salan', 'Plain Rice', 'Raita', 'Pickle'],
        imageUrl: FOOD_IMAGES.lunchSpecial,
        fallbackEmoji: '🍛',
        calories: 780,
        protein: '26g',
        portionGrams: { 'Paneer': 80, 'Basmati Biryani Rice': 160, 'Veg Salan & Spices': 100, 'Wheat Flour (Chapati)': 60, 'Curd Raita & Ghee': 70 },
        costPerKg: { 'Paneer': 320, 'Basmati Biryani Rice': 78, 'Veg Salan & Spices': 85, 'Wheat Flour (Chapati)': 42, 'Curd Raita & Ghee': 115 },
        dietaryOptions: ['Combo 1 (Regular)', 'Combo 2 (Intl)', 'Jain']
      },
      snacks: {
        id: 'sun_snacks',
        mealType: 'snacks',
        name: 'Sunday Bakery Treat & Chai',
        highlight: 'Fresh Bakery Cake / Pastry + Plain Tea / Coffee',
        items: ['Bakery Product', 'Plain Tea', 'Plain Coffee'],
        imageUrl: FOOD_IMAGES.snacksImg,
        fallbackEmoji: '🧁',
        calories: 295,
        protein: '6g',
        portionGrams: { 'Bakery Cake / Bun': 90, 'Tea / Coffee & Milk': 125 },
        costPerKg: { 'Bakery Cake / Bun': 160, 'Tea / Coffee & Milk': 70 },
        dietaryOptions: ['Regular', 'Eggless', 'Coffee Only']
      },
      dinner: {
        id: 'sun_dinner',
        mealType: 'dinner',
        name: 'Soya Masala, Tomato Rice & Ice Cream',
        highlight: 'Soya Masala + Dal Jeera + Tomato Rice + Chapati + Ice Cream Cup',
        items: ['Soya Masala', 'Dal Jeera', 'Tomato Rice', 'Plain Rice', 'Sambar', 'Chapati', 'Ice Cream Cup', 'Curd', 'Pickle'],
        imageUrl: FOOD_IMAGES.dinnerImg,
        fallbackEmoji: '🍨',
        calories: 725,
        protein: '27g',
        portionGrams: { 'Soya Masala': 105, 'Dal Jeera & Sambar': 100, 'Tomato & Plain Rice': 145, 'Wheat Flour (Chapati)': 60, 'Ice Cream Cup & Curd': 85 },
        costPerKg: { 'Soya Masala': 118, 'Dal Jeera & Sambar': 105, 'Tomato & Plain Rice': 64, 'Wheat Flour (Chapati)': 42, 'Ice Cream Cup & Curd': 140 },
        dietaryOptions: ['Regular', 'Jain', 'No Dessert']
      }
    }
  },

  vendors: [
    {
      id: 'vendor_wholesale',
      name: 'City Wholesale Mandi',
      type: 'Tier-1 Bulk Distributor',
      reliability: '98%',
      minOrderKg: 100,
      costMultiplier: 0.90,
      deliveryCostPerOrder: 350,
      leadTimeHours: 12
    },
    {
      id: 'vendor_coop',
      name: 'Kisan Dairy & Agro Co-Op',
      type: 'Direct Farmer Producer Org',
      reliability: '95%',
      minOrderKg: 40,
      costMultiplier: 0.93,
      deliveryCostPerOrder: 200,
      leadTimeHours: 6
    },
    {
      id: 'vendor_local',
      name: 'Apex Express Food Services',
      type: 'Local Emergency Supplier',
      reliability: '99%',
      minOrderKg: 10,
      costMultiplier: 1.05,
      deliveryCostPerOrder: 50,
      leadTimeHours: 2
    }
  ],

  weeklyAnalytics: [
    { day: 'Mon', baselinePrep: 1000, actualRsvp: 720, wasteSavedKg: 145, costSavedInr: 13200 },
    { day: 'Tue', baselinePrep: 1000, actualRsvp: 745, wasteSavedKg: 136, costSavedInr: 12800 },
    { day: 'Wed', baselinePrep: 1000, actualRsvp: 755, wasteSavedKg: 130, costSavedInr: 11800 },
    { day: 'Thu', baselinePrep: 1000, actualRsvp: 710, wasteSavedKg: 151, costSavedInr: 13700 },
    { day: 'Fri', baselinePrep: 1000, actualRsvp: 780, wasteSavedKg: 118, costSavedInr: 10900 },
    { day: 'Sat', baselinePrep: 1000, actualRsvp: 610, wasteSavedKg: 204, costSavedInr: 18500 },
    { day: 'Sun', baselinePrep: 1000, actualRsvp: 685, wasteSavedKg: 168, costSavedInr: 15900 }
  ]
};
