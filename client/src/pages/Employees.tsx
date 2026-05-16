import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import EmployeeCard from '@/components/EmployeeCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { employees } from '@/lib/mockData';
import { Users, Search, Filter } from 'lucide-react';

export default function Employees() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('name');

  // Get unique departments
  const departments = Array.from(
    new Set(employees.map((e) => e.department))
  ).sort();

  // Filter and sort employees
  let filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = filterDept === 'all' || emp.department === filterDept;
    return matchesSearch && matchesDept;
  });

  // Sort
  if (sortBy === 'name') {
    filteredEmployees.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'wins') {
    filteredEmployees.sort((a, b) => b.wins - a.wins);
  } else if (sortBy === 'winRate') {
    const getWinRate = (emp: typeof employees[0]) =>
      emp.matchesPlayed > 0 ? emp.wins / emp.matchesPlayed : 0;
    filteredEmployees.sort((a, b) => getWinRate(b) - getWinRate(a));
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Users className="h-8 w-8" />
            {t('employees.title')}
          </h1>
          <p className="text-muted-foreground mt-2">
            Browse all employees and their ping pong statistics
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Department
                </label>
                <Select value={filterDept} onValueChange={setFilterDept}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Sort By
                </label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name (A-Z)</SelectItem>
                    <SelectItem value="wins">Most Wins</SelectItem>
                    <SelectItem value="winRate">Win Rate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employees Grid */}
        {filteredEmployees.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEmployees.map((employee) => (
              <EmployeeCard key={employee.id} employee={employee} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium">{t('employees.noEmployees')}</p>
              <p className="text-sm text-muted-foreground mt-2">
                Try adjusting your search or filters
              </p>
            </CardContent>
          </Card>
        )}

        {/* Summary */}
        {filteredEmployees.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-base">Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Players</p>
                  <p className="text-2xl font-bold">{filteredEmployees.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Total Matches
                  </p>
                  <p className="text-2xl font-bold">
                    {filteredEmployees.reduce((sum, e) => sum + e.matchesPlayed, 0)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Wins</p>
                  <p className="text-2xl font-bold text-green-600">
                    {filteredEmployees.reduce((sum, e) => sum + e.wins, 0)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg Win Rate</p>
                  <p className="text-2xl font-bold">
                    {(
                      (filteredEmployees.reduce((sum, e) => sum + e.wins, 0) /
                        filteredEmployees.reduce(
                          (sum, e) => sum + e.matchesPlayed,
                          0
                        )) *
                      100
                    ).toFixed(1)}
                    %
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
