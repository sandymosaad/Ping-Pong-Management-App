import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import BookingModal from '@/components/BookingModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { timeSlots } from '@/lib/mockData';
import { Calendar } from 'lucide-react';

export default function Booking() {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  const handleSlotClick = (time: string, isBooked: boolean) => {
    if (!isBooked) {
      setSelectedSlot(time);
      setIsModalOpen(true);
    }
  };

  const availableSlots = timeSlots.filter((slot) => !slot.isBooked);
  const bookedSlots = timeSlots.filter((slot) => slot.isBooked);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Calendar className="h-8 w-8" />
            {t('booking.title')}
          </h1>
          <p className="text-muted-foreground mt-2">
            Select an available time slot to book the table
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Time Slots */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{t('booking.availableSlots')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() =>
                        handleSlotClick(slot.time, slot.isBooked)
                      }
                      disabled={slot.isBooked}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        slot.isBooked
                          ? 'border-red-200 bg-red-50 cursor-not-allowed opacity-60'
                          : 'border-green-200 bg-green-50 hover:border-green-400 hover:shadow-md cursor-pointer'
                      }`}
                    >
                      <div className="font-semibold text-sm">{slot.time}</div>
                      {slot.isBooked ? (
                        <div className="text-xs text-red-600 mt-1">
                          Booked by {slot.bookedBy}
                        </div>
                      ) : (
                        <div className="text-xs text-green-600 mt-1">
                          Available
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Legend */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Legend</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded border-2 border-green-200 bg-green-50"></div>
                  <span className="text-sm">Available</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded border-2 border-red-200 bg-red-50"></div>
                  <span className="text-sm">Booked</span>
                </div>
              </CardContent>
            </Card>

            {/* Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Today's Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Total Slots
                  </span>
                  <Badge variant="outline">{timeSlots.length}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Available
                  </span>
                  <Badge className="bg-green-100 text-green-800">
                    {availableSlots.length}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Booked</span>
                  <Badge className="bg-red-100 text-red-800">
                    {bookedSlots.length}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Info</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Click on any available slot to book it. Each slot is 1 hour
                  long. You can book up to 3 slots per week.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        slotTime={selectedSlot}
      />
    </div>
  );
}
