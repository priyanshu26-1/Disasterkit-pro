import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { Shield, AlertTriangle, Package, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DISASTER_DATA: Record<string, string[]> = {
  himachal: ['earthquake', 'landslide'],
  mumbai: ['flood', 'cyclone'],
  delhi: ['heatwave'],
  assam: ['flood'],
  gujarat: ['earthquake'],
  chennai: ['cyclone', 'flood'],
};

const Index = () => {
  const { user } = useAuth();
  const [region, setRegion] = useState('');
  const navigate = useNavigate();

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    const regionKey = region.toLowerCase().trim();
    const disasters = DISASTER_DATA[regionKey] || [];
    navigate('/predict', { state: { initialRegion: region, disasters } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom duration-700">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-primary/10 rounded-full">
                <Shield className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Welcome, {user?.user_metadata?.full_name || 'User'}!
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay prepared for emergencies with personalized disaster predictions and emergency kit recommendations
            </p>
          </div>

          <Card className="shadow-xl animate-in fade-in slide-in-from-bottom duration-700 delay-150">
            <CardHeader>
              <CardTitle className="text-2xl">Quick Disaster Check</CardTitle>
              <CardDescription>Enter your region to get started</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePredict} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="region">Enter Region</Label>
                  <Input
                    id="region"
                    placeholder="e.g., Mumbai, Delhi, Chennai, Himachal, Assam, Gujarat"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    required
                    className="text-lg"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Predict Disaster
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/predict')}>
              <CardHeader>
                <AlertTriangle className="h-8 w-8 text-destructive mb-2" />
                <CardTitle className="text-lg">Predict</CardTitle>
                <CardDescription>Find disasters in your region</CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/kit')}>
              <CardHeader>
                <Package className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Emergency Kit</CardTitle>
                <CardDescription>Get personalized kit items</CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/reminder')}>
              <CardHeader>
                <Bell className="h-8 w-8 text-accent mb-2" />
                <CardTitle className="text-lg">Reminders</CardTitle>
                <CardDescription>Set preparedness reminders</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
