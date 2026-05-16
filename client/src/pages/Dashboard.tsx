import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import StatsCard from '@/components/StatsCard';
import MatchCard from '@/components/MatchCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocation } from 'wouter';
import {
  Users,
  Trophy,
  Zap,
  Calendar,
  TrendingUp,
} from 'lucide-react';
import { dashboardStats, matches } from '@/lib/mockData';

export default function Dashboard() {
  const { t } = useLanguage();
  const [, navigate] = useLocation();

  const recentMatches = matches.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            {t('dashboard.welcome')}
          </h1>
          <p className="text-muted-foreground mt-2">
            Track your ping pong activities and compete with colleagues
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatsCard
            title="Total Matches"
            value={dashboardStats.totalMatches}
            icon={<Trophy className="h-4 w-4" />}
            description="All-time matches"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Total Players"
            value={dashboardStats.totalPlayers}
            icon={<Users className="h-4 w-4" />}
            description="Active participants"
            trend={{ value: 5, isPositive: true }}
          />
          <StatsCard
            title="Ongoing Competitions"
            value={dashboardStats.ongoingCompetitions}
            icon={<Zap className="h-4 w-4" />}
            description="Active tournaments"
            trend={{ value: 2, isPositive: true }}
          />
          <StatsCard
            title="Upcoming Events"
            value={dashboardStats.upcomingEvents}
            icon={<Calendar className="h-4 w-4" />}
            description="Scheduled events"
            trend={{ value: 1, isPositive: false }}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Recent Matches */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/match-history')}
                >
                  {t('dashboard.viewAll')}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentMatches.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => navigate('/booking')}
                >
                  Book a Slot
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => navigate('/competitions')}
                >
                  View Competitions
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => navigate('/employees')}
                >
                  Browse Players
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => navigate('/profile')}
                >
                  My Profile
                </Button>
              </CardContent>
            </Card>

            {/* Top Players */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  {t('dashboard.topPlayers')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: 'Ahmed Hassan', wins: 18 },
                  { name: 'Noor Khalid', wins: 16 },
                  { name: 'Karim Ibrahim', wins: 14 },
                  { name: 'Mohammed Saleh', wins: 14 },
                  { name: 'Fatima Ali', wins: 12 },
                ].map((player, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-muted-foreground">
                        #{idx + 1}
                      </span>
                      <span className="font-medium">{player.name}</span>
                    </div>
                    <span className="text-green-600 font-semibold">
                      {player.wins}W
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
