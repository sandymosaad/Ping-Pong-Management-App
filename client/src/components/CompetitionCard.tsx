import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Competition } from '@/lib/mockData';
import { Users, Calendar } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';

interface CompetitionCardProps {
  competition: Competition;
}

export default function CompetitionCard({ competition }: CompetitionCardProps) {
  const { t } = useLanguage();
  const [isJoined, setIsJoined] = useState(competition.joined);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'Ongoing':
        return 'bg-green-100 text-green-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleJoin = () => {
    setIsJoined(!isJoined);
    toast.success(
      isJoined ? 'Left competition' : t('competitions.joinCompetition')
    );
  };

  const spotsLeft = competition.maxParticipants - competition.participants;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base">{competition.name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {competition.description}
            </p>
          </div>
          <Badge className={getStatusColor(competition.status)}>
            {competition.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Start</p>
              <p className="font-medium text-xs">{competition.startDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">End</p>
              <p className="font-medium text-xs">{competition.endDate}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t pt-3">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">
              <span className="font-medium">{competition.participants}</span>
              <span className="text-muted-foreground">
                /{competition.maxParticipants}
              </span>
            </span>
          </div>
          <Button
            size="sm"
            variant={isJoined ? 'outline' : 'default'}
            onClick={handleJoin}
          >
            {isJoined ? t('competitions.joined') : t('competitions.join')}
          </Button>
        </div>

        {spotsLeft > 0 && (
          <p className="text-xs text-muted-foreground">
            {spotsLeft} spots available
          </p>
        )}
      </CardContent>
    </Card>
  );
}
