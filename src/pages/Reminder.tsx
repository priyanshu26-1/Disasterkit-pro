import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Trash2, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface Reminder {
  id: string;
  reminder_text: string;
  reminder_date: string;
  created_at: string;
}

export default function Reminder() {
  const [reminderText, setReminderText] = useState('');
  const [reminderDate, setReminderDate] = useState('');
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('reminders')
      .select('*')
      .order('reminder_date', { ascending: true });

    if (error) {
      toast({
        variant: "destructive",
        title: "Error fetching reminders",
        description: error.message,
      });
    } else {
      setReminders(data || []);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!user) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "You must be logged in to create reminders",
      });
      setLoading(false);
      return;
    }

    const { error } = await supabase.from('reminders').insert({
      user_id: user.id,
      reminder_text: reminderText,
      reminder_date: new Date(reminderDate).toISOString(),
    });

    if (error) {
      toast({
        variant: "destructive",
        title: "Error creating reminder",
        description: error.message,
      });
    } else {
      toast({
        title: "Reminder created!",
        description: "Your reminder has been saved successfully.",
      });
      setReminderText('');
      setReminderDate('');
      fetchReminders();
    }

    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('reminders').delete().eq('id', id);

    if (error) {
      toast({
        variant: "destructive",
        title: "Error deleting reminder",
        description: error.message,
      });
    } else {
      toast({
        title: "Reminder deleted",
        description: "Your reminder has been removed.",
      });
      fetchReminders();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Bell className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Add Reminder</CardTitle>
                  <CardDescription>Set reminders for emergency preparedness tasks</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reminderText">Reminder Text</Label>
                  <Input
                    id="reminderText"
                    placeholder="Check emergency kit supplies"
                    value={reminderText}
                    onChange={(e) => setReminderText(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reminderDate">Date and Time</Label>
                  <Input
                    id="reminderDate"
                    type="datetime-local"
                    value={reminderDate}
                    onChange={(e) => setReminderDate(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full gap-2" disabled={loading}>
                  <Plus className="h-4 w-4" />
                  {loading ? 'Adding...' : 'Add Reminder'}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Your Reminders</CardTitle>
              <CardDescription>
                {reminders.length} reminder{reminders.length !== 1 ? 's' : ''} scheduled
              </CardDescription>
            </CardHeader>
            <CardContent>
              {reminders.length > 0 ? (
                <div className="space-y-3">
                  {reminders.map((reminder) => (
                    <div
                      key={reminder.id}
                      className="flex items-start justify-between p-4 bg-secondary/50 rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="font-medium">{reminder.reminder_text}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {format(new Date(reminder.reminder_date), 'PPp')}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(reminder.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No reminders yet. Add your first reminder above!
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}