import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

const DISASTER_DATA: Record<string, string[]> = {
  himachal: ['earthquake', 'landslide'],
  mumbai: ['flood', 'cyclone'],
  delhi: ['heatwave'],
  assam: ['flood'],
  gujarat: ['earthquake'],
  chennai: ['cyclone', 'flood'],
};

export default function Predict() {
  const [region, setRegion] = useState('');
  const [disasters, setDisasters] = useState<string[] | null>(null);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    const regionKey = region.toLowerCase().trim();
    const foundDisasters = DISASTER_DATA[regionKey];
    setDisasters(foundDisasters || []);
    setSearched(true);
  };

  const handleGenerateKit = () => {
    if (disasters && disasters.length > 0) {
      navigate('/kit', { state: { disasters } });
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
                <div className="p-2 bg-destructive/10 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <CardTitle>Disaster Prediction</CardTitle>
                  <CardDescription>Enter your region to predict potential disasters</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePredict} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="region">Region Name</Label>
                  <Input
                    id="region"
                    placeholder="e.g., Mumbai, Delhi, Chennai"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full gap-2">
                  <Search className="h-4 w-4" />
                  Predict Disasters
                </Button>
              </form>
            </CardContent>
          </Card>

          {searched && (
            <Card className="shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
              <CardHeader>
                <CardTitle>Prediction Results</CardTitle>
                <CardDescription>Based on region: {region}</CardDescription>
              </CardHeader>
              <CardContent>
                {disasters && disasters.length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {disasters.map((disaster) => (
                        <Badge key={disaster} variant="destructive" className="text-sm px-3 py-1">
                          {disaster.charAt(0).toUpperCase() + disaster.slice(1)}
                        </Badge>
                      ))}
                    </div>
                    <Button onClick={handleGenerateKit} className="w-full">
                      Generate Emergency Kit
                    </Button>
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    No major disasters found for this region.
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}