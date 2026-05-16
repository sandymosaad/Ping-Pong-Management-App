import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { userProfile } from '@/lib/mockData';
import { User, Mail, Briefcase, Calendar, Trophy, TrendingUp } from 'lucide-react';

export default function Profile() {
  const { t } = useLanguage();

  const winRate = userProfile.matchesPlayed > 0
    ? ((userProfile.wins / userProfile.matchesPlayed) * 100).toFixed(1)
    : '0';

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <User className="h-8 w-8" />
            {t('profile.title')}
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Profile Card */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white text-2xl font-bold">
                      {userProfile.name.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-2xl">
                        {userProfile.name}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {userProfile.department}
                      </p>
                    </div>
                  </div>
                  <Button>{t('profile.edit')}</Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {t('profile.personalInfo')}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-sm text-muted-foreground">
                        Email
                      </label>
                      <div className="flex items-center gap-2 mt-1">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <p className="font-medium text-sm">
                          {userProfile.email}
                        </p>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">
                        Department
                      </label>
                      <div className="flex items-center gap-2 mt-1">
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                        <p className="font-medium text-sm">
                          {userProfile.department}
                        </p>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">
                        Member Since
                      </label>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <p className="font-medium text-sm">
                          {userProfile.joinDate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Statistics */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Trophy className="h-4 w-4" />
                    {t('profile.statistics')}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-4">
                    <div className="text-center p-4 rounded-lg bg-muted">
                      <p className="text-2xl font-bold">
                        {userProfile.matchesPlayed}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {t('profile.matchesPlayed')}
                      </p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-green-50">
                      <p className="text-2xl font-bold text-green-600">
                        {userProfile.wins}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {t('profile.wins')}
                      </p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-red-50">
                      <p className="text-2xl font-bold text-red-600">
                        {userProfile.losses}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {t('profile.losses')}
                      </p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-blue-50">
                      <p className="text-2xl font-bold text-blue-600">
                        {winRate}%
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {t('profile.winRate')}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Rank</span>
                  <Badge>Top 10%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Streak</span>
                  <Badge className="bg-green-100 text-green-800">3 Wins</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Level</span>
                  <Badge className="bg-purple-100 text-purple-800">
                    Expert
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">TROPHY</span>
                  <span className="text-sm">Tournament Winner</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">STREAK</span>
                  <span className="text-sm">5 Win Streak</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">ACCURACY</span>
                  <span className="text-sm">75% Win Rate</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">MILESTONE</span>
                  <span className="text-sm">50 Matches Played</span>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="outline">
                  View Statistics
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  View Achievements
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
