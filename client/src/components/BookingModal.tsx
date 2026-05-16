import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  slotTime?: string;
  onConfirm?: (data: { date: string; time: string; playerName: string }) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  slotTime,
  onConfirm,
}: BookingModalProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: slotTime || '',
    playerName: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.playerName || !formData.date || !formData.time) {
      toast.error(t('common.error'));
      return;
    }
    toast.success(t('booking.bookingConfirmed'));
    onConfirm?.(formData);
    onClose();
    setFormData({
      date: new Date().toISOString().split('T')[0],
      time: slotTime || '',
      playerName: '',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('booking.title')}</DialogTitle>
          <DialogDescription>{t('booking.selectDate')}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="playerName">{t('common.search')}</Label>
            <Input
              id="playerName"
              placeholder="Your name"
              value={formData.playerName}
              onChange={(e) =>
                setFormData({ ...formData, playerName: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">{t('booking.selectDate')}</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time">{t('booking.selectTime')}</Label>
            <Input
              id="time"
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {t('common.cancel')}
            </Button>
            <Button type="submit">{t('booking.book')}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
