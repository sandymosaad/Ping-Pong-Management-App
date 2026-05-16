// Mock data for the ping pong application

export interface TimeSlot {
  id: string;
  time: string;
  isBooked: boolean;
  bookedBy?: string;
}

export interface Match {
  id: string;
  player1: string;
  player2: string;
  winner: string;
  date: string;
  matchType: 'Friendly' | 'Tournament' | 'League';
  score: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  matchesPlayed: number;
  wins: number;
  losses: number;
  avatar?: string;
}

export interface Competition {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  participants: number;
  maxParticipants: number;
  joined: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  department: string;
  joinDate: string;
  matchesPlayed: number;
  wins: number;
  losses: number;
  winRate: string;
  avatar?: string;
}

// Time slots for booking
export const timeSlots: TimeSlot[] = [
  { id: '1', time: '08:00 - 09:00', isBooked: false },
  { id: '2', time: '09:00 - 10:00', isBooked: true, bookedBy: 'Ahmed Hassan' },
  { id: '3', time: '10:00 - 11:00', isBooked: false },
  { id: '4', time: '11:00 - 12:00', isBooked: true, bookedBy: 'Fatima Ali' },
  { id: '5', time: '12:00 - 13:00', isBooked: false },
  { id: '6', time: '13:00 - 14:00', isBooked: false },
  { id: '7', time: '14:00 - 15:00', isBooked: true, bookedBy: 'Mohammed Saleh' },
  { id: '8', time: '15:00 - 16:00', isBooked: false },
  { id: '9', time: '16:00 - 17:00', isBooked: false },
  { id: '10', time: '17:00 - 18:00', isBooked: true, bookedBy: 'Layla Omar' },
];

// Match history
export const matches: Match[] = [
  {
    id: '1',
    player1: 'Ahmed Hassan',
    player2: 'Fatima Ali',
    winner: 'Ahmed Hassan',
    date: '2024-05-15',
    matchType: 'Friendly',
    score: '11-8, 11-9',
  },
  {
    id: '2',
    player1: 'Mohammed Saleh',
    player2: 'Layla Omar',
    winner: 'Mohammed Saleh',
    date: '2024-05-14',
    matchType: 'League',
    score: '11-6, 11-7',
  },
  {
    id: '3',
    player1: 'Noor Khalid',
    player2: 'Sara Ahmed',
    winner: 'Noor Khalid',
    date: '2024-05-13',
    matchType: 'Tournament',
    score: '11-10, 12-10',
  },
  {
    id: '4',
    player1: 'Zainab Hassan',
    player2: 'Ahmed Hassan',
    winner: 'Ahmed Hassan',
    date: '2024-05-12',
    matchType: 'Friendly',
    score: '11-5, 11-8',
  },
  {
    id: '5',
    player1: 'Karim Ibrahim',
    player2: 'Hana Mahmoud',
    winner: 'Karim Ibrahim',
    date: '2024-05-11',
    matchType: 'League',
    score: '11-9, 11-8',
  },
];

// Employees
export const employees: Employee[] = [
  {
    id: '1',
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@company.com',
    department: 'Engineering',
    matchesPlayed: 24,
    wins: 18,
    losses: 6,
  },
  {
    id: '2',
    name: 'Fatima Ali',
    email: 'fatima.ali@company.com',
    department: 'Marketing',
    matchesPlayed: 18,
    wins: 12,
    losses: 6,
  },
  {
    id: '3',
    name: 'Mohammed Saleh',
    email: 'mohammed.saleh@company.com',
    department: 'Sales',
    matchesPlayed: 20,
    wins: 14,
    losses: 6,
  },
  {
    id: '4',
    name: 'Layla Omar',
    email: 'layla.omar@company.com',
    department: 'HR',
    matchesPlayed: 15,
    wins: 10,
    losses: 5,
  },
  {
    id: '5',
    name: 'Noor Khalid',
    email: 'noor.khalid@company.com',
    department: 'Engineering',
    matchesPlayed: 22,
    wins: 16,
    losses: 6,
  },
  {
    id: '6',
    name: 'Sara Ahmed',
    email: 'sara.ahmed@company.com',
    department: 'Design',
    matchesPlayed: 14,
    wins: 9,
    losses: 5,
  },
  {
    id: '7',
    name: 'Zainab Hassan',
    email: 'zainab.hassan@company.com',
    department: 'Finance',
    matchesPlayed: 12,
    wins: 7,
    losses: 5,
  },
  {
    id: '8',
    name: 'Karim Ibrahim',
    email: 'karim.ibrahim@company.com',
    department: 'Engineering',
    matchesPlayed: 19,
    wins: 14,
    losses: 5,
  },
];

// Competitions
export const competitions: Competition[] = [
  {
    id: '1',
    name: 'Spring Championship 2024',
    description: 'Annual spring ping pong championship for all employees',
    startDate: '2024-05-20',
    endDate: '2024-06-15',
    status: 'Upcoming',
    participants: 12,
    maxParticipants: 32,
    joined: false,
  },
  {
    id: '2',
    name: 'Departmental League',
    description: 'Inter-departmental competition',
    startDate: '2024-05-01',
    endDate: '2024-06-30',
    status: 'Ongoing',
    participants: 24,
    maxParticipants: 40,
    joined: true,
  },
  {
    id: '3',
    name: 'Friendly Tournament',
    description: 'Casual tournament for fun and networking',
    startDate: '2024-04-15',
    endDate: '2024-05-10',
    status: 'Completed',
    participants: 18,
    maxParticipants: 32,
    joined: true,
  },
  {
    id: '4',
    name: 'Summer Open',
    description: 'Open tournament with prizes',
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    status: 'Upcoming',
    participants: 8,
    maxParticipants: 64,
    joined: false,
  },
];

// User profile
export const userProfile: UserProfile = {
  id: '1',
  name: 'Ahmed Hassan',
  email: 'ahmed.hassan@company.com',
  department: 'Engineering',
  joinDate: '2023-01-15',
  matchesPlayed: 24,
  wins: 18,
  losses: 6,
  winRate: '75%',
};

// Dashboard stats
export const dashboardStats = {
  totalMatches: 156,
  totalPlayers: 32,
  ongoingCompetitions: 2,
  upcomingEvents: 5,
};
