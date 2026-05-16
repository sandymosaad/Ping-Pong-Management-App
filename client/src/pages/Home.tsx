import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import { ArrowRight, Zap, Users, Trophy, Calendar } from 'lucide-react';

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-6 inline-block">
            <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Table Tennis Manager</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Ping Pong Manager
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Manage table tennis activities, book slots, track matches, and compete with your colleagues
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate('/dashboard')}
              className="gap-2"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/booking')}
            >
              Book a Slot
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-16 border-t">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-sm font-bold text-blue-600 mb-4">BOOKING</div>
                  <h3 className="font-semibold mb-2">Easy Booking</h3>
                  <p className="text-sm text-muted-foreground">
                    Book table tennis slots with just a few clicks
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-sm font-bold text-blue-600 mb-4">TRACKING</div>
                  <h3 className="font-semibold mb-2">Track Matches</h3>
                  <p className="text-sm text-muted-foreground">
                    View detailed match history and statistics
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-sm font-bold text-blue-600 mb-4">PLAYERS</div>
                  <h3 className="font-semibold mb-2">Find Players</h3>
                  <p className="text-sm text-muted-foreground">
                    Browse employee profiles and statistics
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-sm font-bold text-blue-600 mb-4">COMPETITIONS</div>
                  <h3 className="font-semibold mb-2">Competitions</h3>
                  <p className="text-sm text-muted-foreground">
                    Join tournaments and compete with colleagues
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="container py-16 border-t">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Community Stats</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-6 rounded-lg bg-muted">
              <p className="text-3xl font-bold">156</p>
              <p className="text-sm text-muted-foreground mt-2">Total Matches</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-muted">
              <p className="text-3xl font-bold">32</p>
              <p className="text-sm text-muted-foreground mt-2">Active Players</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-muted">
              <p className="text-3xl font-bold">2</p>
              <p className="text-sm text-muted-foreground mt-2">
                Ongoing Competitions
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-muted">
              <p className="text-3xl font-bold">5</p>
              <p className="text-sm text-muted-foreground mt-2">Upcoming Events</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16 border-t">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Play?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join the ping pong community and start competing today
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/dashboard')}
            className="gap-2"
          >
            Go to Dashboard <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 mt-16">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2024 Ping Pong Manager. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
