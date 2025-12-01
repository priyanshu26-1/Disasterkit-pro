import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const KIT_DATA: Record<string, string[]> = {
  flood: ['Flashlight', 'Waterproof bag', 'Whistle', 'Water purification tablets'],
  earthquake: ['First-aid kit', 'Dust mask', 'Emergency blanket', 'Sturdy shoes'],
  heatwave: ['ORS packets', 'Water bottles', 'Sunscreen', 'Cooling towel'],
  cyclone: ['Radio', 'Batteries', 'Waterproof torch', 'Dry food'],
  landslide: ['Strong boots', 'Medical supplies', 'Rope', 'Raincoat'],
};

export default function Kit() {
  const location = useLocation();
  const [kitItems, setKitItems] = useState<string[]>([]);
  const [disasters, setDisasters] = useState<string[]>([]);

  useEffect(() => {
    const stateDisasters = location.state?.disasters as string[] | undefined;
    if (stateDisasters && stateDisasters.length > 0) {
      setDisasters(stateDisasters);
      
      // Merge kit items without duplicates
      const allItems = new Set<string>();
      stateDisasters.forEach((disaster) => {
        const items = KIT_DATA[disaster.toLowerCase()] || [];
        items.forEach((item) => allItems.add(item));
      });
      
      setKitItems(Array.from(allItems));
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Emergency Kit Generator</CardTitle>
                  <CardDescription>
                    {disasters.length > 0
                      ? `Personalized kit for your region's disasters`
                      : 'Predict disasters first to generate your kit'}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            {disasters.length > 0 && (
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Predicted Disasters:</h3>
                    <div className="flex flex-wrap gap-2">
                      {disasters.map((disaster) => (
                        <Badge key={disaster} variant="outline">
                          {disaster.charAt(0).toUpperCase() + disaster.slice(1)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-3">Required Items:</h3>
                    <div className="grid gap-2">
                      {kitItems.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg animate-in fade-in slide-in-from-left duration-300"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>

          {disasters.length === 0 && (
            <Card className="shadow-lg border-dashed">
              <CardContent className="py-8 text-center text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Go to the Predict page to generate your personalized emergency kit</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}