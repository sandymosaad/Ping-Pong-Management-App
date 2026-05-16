import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Employee } from '@/lib/mockData';
import { Mail, Briefcase } from 'lucide-react';

interface EmployeeCardProps {
  employee: Employee;
}

export default function EmployeeCard({ employee }: EmployeeCardProps) {
  const winRate = employee.matchesPlayed > 0
    ? ((employee.wins / employee.matchesPlayed) * 100).toFixed(1)
    : '0';

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base">{employee.name}</CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <Briefcase className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {employee.department}
              </span>
            </div>
          </div>
          <Badge variant="outline">{winRate}%</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <p className="text-xs text-muted-foreground truncate">
            {employee.email}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 border-t pt-3">
          <div className="text-center">
            <p className="text-lg font-bold">{employee.matchesPlayed}</p>
            <p className="text-xs text-muted-foreground">Matches</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-green-600">{employee.wins}</p>
            <p className="text-xs text-muted-foreground">Wins</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-red-600">{employee.losses}</p>
            <p className="text-xs text-muted-foreground">Losses</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
