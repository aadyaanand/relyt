'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Battery, BatteryType, HealthStatus, BatteryStatus } from '@/types/battery';
import { Recycle, ArrowLeft, MapPin } from 'lucide-react';

export default function RecycleBatteryPage() {
  const params = useParams();
  const router = useRouter();
  const batteryId = params.id as string;

  const [recycleLocation, setRecycleLocation] = useState('');
  const [recycleDate, setRecycleDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [confirmRecycle, setConfirmRecycle] = useState(false);
  const [isRecycling, setIsRecycling] = useState(false);

  // Mock battery data - in real app, this would be fetched based on batteryId
  const mockBattery: Battery = {
    id: batteryId,
    userId: 'user1',
    type: BatteryType.AA,
    brand: 'Duracell',
    model: 'AA Procell',
    voltage: 1.45,
    capacity: 2500,
    health: HealthStatus.POOR,
    status: BatteryStatus.ACTIVE,
    scannedAt: new Date('2024-01-14T10:00:00Z'),
    recycledAt: null,
    notes: 'Used in remote control',
    imageUrl: null,
    createdAt: new Date('2024-01-14T10:00:00Z'),
    updatedAt: new Date('2024-01-14T10:00:00Z'),
  };

  const handleRecycle = async () => {
    if (!confirmRecycle) return;
    
    setIsRecycling(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Redirect back to batteries page
    router.push('/batteries');
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              onClick={handleCancel}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
              <Recycle className="h-8 w-8 text-green-600" />
              Recycle Battery
            </h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          {/* Battery Info */}
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <span className="text-2xl">🔋</span>
                Battery to Recycle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-slate-600">Type</Label>
                  <p className="text-lg font-semibold text-slate-800">{mockBattery.type}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">Brand</Label>
                  <p className="text-lg font-semibold text-slate-800">{mockBattery.brand}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">Model</Label>
                  <p className="text-lg font-semibold text-slate-800">{mockBattery.model}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">Health Status</Label>
                  <Badge variant="destructive" className="mt-1">
                    {mockBattery.health}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recycle Details */}
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <MapPin className="h-6 w-6 text-blue-600" />
                Recycle Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="location" className="text-sm font-medium text-slate-600">
                  Drop-off Location
                </Label>
                <Input
                  id="location"
                  value={recycleLocation}
                  onChange={(e) => setRecycleLocation(e.target.value)}
                  placeholder="e.g., Best Buy, Home Depot, Local Recycling Center"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="date" className="text-sm font-medium text-slate-600">
                  Recycle Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={recycleDate}
                  onChange={(e) => setRecycleDate(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="notes" className="text-sm font-medium text-slate-600">
                  Notes (Optional)
                </Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional notes about the recycling process..."
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Confirmation */}
          <Card className="lyt-card border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="confirm"
                  checked={confirmRecycle}
                  onCheckedChange={(checked) => setConfirmRecycle(checked as boolean)}
                />
                <div className="flex-1">
                  <Label htmlFor="confirm" className="text-sm font-medium text-slate-800 cursor-pointer">
                    I confirm that I have responsibly recycled this battery at the specified location
                  </Label>
                  <p className="text-xs text-slate-600 mt-1">
                    By checking this box, you confirm that the battery has been properly disposed of at a certified recycling facility.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={handleCancel}
              className="flex-1"
              disabled={isRecycling}
            >
              Cancel
            </Button>
            <Button
              onClick={handleRecycle}
              disabled={!confirmRecycle || isRecycling}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
            >
              {isRecycling ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Recycling...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Recycle className="h-4 w-4" />
                  Mark as Recycled
                </div>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
