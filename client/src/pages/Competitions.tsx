import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import CompetitionCard from '@/components/CompetitionCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { competitions } from '@/lib/mockData';
import { Trophy, Filter } from 'lucide-react';

export default function Competitions() {
  const { t } = useLanguage();
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredCompetitions =
    filterStatus === 'all'
      ? competitions
      : competitions.filter((c) => c.status === filterStatus);

  const stats = {
    total: competitions.length,
    upcoming: competitions.filter((c) => c.status === 'Upcoming').length,
    ongoing: competitions.filter((c) => c.status === 'Ongoing').length,
    completed: competitions.filter((c) => c.status === 'Completed').length,
    joined: competitions.filter((c) => c.joined).length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Trophy className="h-8 w-8" />
            {t('competitions.title')}
          </h1>
          <p className="text-muted-foreground mt-2">
            Join competitions and compete with your colleagues
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Total Competitions
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">
                  {stats.upcoming}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Upcoming</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {stats.ongoing}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Ongoing</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-600">
                  {stats.completed}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Completed</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">
                  {stats.joined}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Joined</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter by Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filterStatus === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('all')}
              >
                All
              </Button>
              <Button
                variant={filterStatus === 'Upcoming' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('Upcoming')}
              >
                Upcoming
              </Button>
              <Button
                variant={filterStatus === 'Ongoing' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('Ongoing')}
              >
                Ongoing
              </Button>
              <Button
                variant={filterStatus === 'Completed' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('Completed')}
              >
                Completed
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Competitions List */}
        {filteredCompetitions.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCompetitions.map((competition) => (
              <CompetitionCard
                key={competition.id}
                competition={competition}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Trophy className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium">
                {t('competitions.noCompetitions')}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Check back later for more competitions
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
