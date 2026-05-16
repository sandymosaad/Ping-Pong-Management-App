import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Match } from '@/lib/mockData';
import { Trophy } from 'lucide-react';

interface MatchCardProps {
  match: Match;
}

export default function MatchCard({ match }: MatchCardProps) {
  const getMatchTypeColor = (type: string) => {
    switch (type) {
      case 'Tournament':
        return 'bg-purple-100 text-purple-800';
      case 'League':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{match.matchType}</CardTitle>
          <Badge className={getMatchTypeColor(match.matchType)}>
            {match.matchType}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm">
            <p className="font-medium">{match.player1}</p>
            <p className="text-xs text-muted-foreground">{match.player1}</p>
          </div>
          <div className="text-center">
            <Trophy className="h-4 w-4 mx-auto text-yellow-500 mb-1" />
            <p className="text-xs font-semibold">{match.score}</p>
          </div>
          <div className="text-sm text-right">
            <p className="font-medium">{match.player2}</p>
            <p className="text-xs text-muted-foreground">{match.player2}</p>
          </div>
        </div>
        <div className="flex items-center justify-between border-t pt-3">
          <div className="text-xs text-muted-foreground">{match.date}</div>
          <div className="text-xs font-medium text-green-600">
            Winner: {match.winner}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
