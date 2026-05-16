// i18n configuration for EN/AR support
export type Language = 'en' | 'ar';

export const translations = {
  en: {
    // Navigation
    nav: {
      dashboard: 'Dashboard',
      booking: 'Booking',
      matchHistory: 'Match History',
      employees: 'Employees',
      competitions: 'Competitions',
      profile: 'Profile',
      logout: 'Logout',
    },
    // Dashboard
    dashboard: {
      title: 'Dashboard',
      welcome: 'Welcome to Ping Pong Manager',
      upcomingMatches: 'Upcoming Matches',
      recentActivity: 'Recent Activity',
      topPlayers: 'Top Players',
      noMatches: 'No upcoming matches',
      viewAll: 'View All',
    },
    // Booking
    booking: {
      title: 'Book a Slot',
      availableSlots: 'Available Slots',
      bookedSlots: 'Booked Slots',
      selectDate: 'Select Date',
      selectTime: 'Select Time',
      book: 'Book Now',
      cancel: 'Cancel',
      bookingConfirmed: 'Booking confirmed!',
      slotAlreadyBooked: 'This slot is already booked',
    },
    // Match History
    matchHistory: {
      title: 'Match History',
      player1: 'Player 1',
      player2: 'Player 2',
      winner: 'Winner',
      date: 'Date',
      matchType: 'Match Type',
      score: 'Score',
      noMatches: 'No match history available',
    },
    // Employees
    employees: {
      title: 'Employees',
      name: 'Name',
      email: 'Email',
      department: 'Department',
      matchesPlayed: 'Matches Played',
      winRate: 'Win Rate',
      noEmployees: 'No employees found',
    },
    // Competitions
    competitions: {
      title: 'Competitions',
      joinCompetition: 'Join Competition',
      participants: 'Participants',
      startDate: 'Start Date',
      endDate: 'End Date',
      status: 'Status',
      join: 'Join',
      joined: 'Joined',
      noCompetitions: 'No competitions available',
    },
    // Profile
    profile: {
      title: 'My Profile',
      personalInfo: 'Personal Information',
      statistics: 'Statistics',
      matchesPlayed: 'Matches Played',
      wins: 'Wins',
      losses: 'Losses',
      winRate: 'Win Rate',
      edit: 'Edit Profile',
      save: 'Save Changes',
    },
    // Common
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Success',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      save: 'Save',
      cancel: 'Cancel',
      confirm: 'Confirm',
      language: 'Language',
    },
  },
  ar: {
    // Navigation
    nav: {
      dashboard: 'لوحة التحكم',
      booking: 'الحجز',
      matchHistory: 'سجل المباريات',
      employees: 'الموظفون',
      competitions: 'المسابقات',
      profile: 'الملف الشخصي',
      logout: 'تسجيل الخروج',
    },
    // Dashboard
    dashboard: {
      title: 'لوحة التحكم',
      welcome: 'مرحبا بك في مدير تنس الطاولة',
      upcomingMatches: 'المباريات القادمة',
      recentActivity: 'النشاط الأخير',
      topPlayers: 'أفضل اللاعبين',
      noMatches: 'لا توجد مباريات قادمة',
      viewAll: 'عرض الكل',
    },
    // Booking
    booking: {
      title: 'احجز فترة زمنية',
      availableSlots: 'الفترات المتاحة',
      bookedSlots: 'الفترات المحجوزة',
      selectDate: 'اختر التاريخ',
      selectTime: 'اختر الوقت',
      book: 'احجز الآن',
      cancel: 'إلغاء',
      bookingConfirmed: 'تم تأكيد الحجز!',
      slotAlreadyBooked: 'هذه الفترة محجوزة بالفعل',
    },
    // Match History
    matchHistory: {
      title: 'سجل المباريات',
      player1: 'اللاعب 1',
      player2: 'اللاعب 2',
      winner: 'الفائز',
      date: 'التاريخ',
      matchType: 'نوع المباراة',
      score: 'النتيجة',
      noMatches: 'لا يوجد سجل مباريات',
    },
    // Employees
    employees: {
      title: 'الموظفون',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      department: 'القسم',
      matchesPlayed: 'المباريات المشاركة',
      winRate: 'معدل الفوز',
      noEmployees: 'لم يتم العثور على موظفين',
    },
    // Competitions
    competitions: {
      title: 'المسابقات',
      joinCompetition: 'انضم إلى المسابقة',
      participants: 'المشاركون',
      startDate: 'تاريخ البدء',
      endDate: 'تاريخ الانتهاء',
      status: 'الحالة',
      join: 'انضم',
      joined: 'منضم',
      noCompetitions: 'لا توجد مسابقات متاحة',
    },
    // Profile
    profile: {
      title: 'ملفي الشخصي',
      personalInfo: 'المعلومات الشخصية',
      statistics: 'الإحصائيات',
      matchesPlayed: 'المباريات المشاركة',
      wins: 'الانتصارات',
      losses: 'الخسائر',
      winRate: 'معدل الفوز',
      edit: 'تعديل الملف الشخصي',
      save: 'حفظ التغييرات',
    },
    // Common
    common: {
      loading: 'جاري التحميل...',
      error: 'حدث خطأ',
      success: 'نجح',
      close: 'إغلاق',
      back: 'رجوع',
      next: 'التالي',
      previous: 'السابق',
      search: 'بحث',
      filter: 'تصفية',
      sort: 'ترتيب',
      delete: 'حذف',
      edit: 'تعديل',
      add: 'إضافة',
      save: 'حفظ',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      language: 'اللغة',
    },
  },
};

export function getTranslation(lang: Language, key: string): string {
  const keys = key.split('.');
  let value: any = translations[lang];

  for (const k of keys) {
    value = value?.[k];
  }

  return value || key;
}
