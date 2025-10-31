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
import { BatteryCharging, ArrowLeft, Zap, CheckCircle } from 'lucide-react';

export default function RechargeBatteryPage() {
  const params = useParams();
  const router = useRouter();
  const batteryId = params.id as string;

  const [rechargeDate, setRechargeDate] = useState(new Date().toISOString().split('T')[0]);
  const [rechargeTime, setRechargeTime] = useState(new Date().toTimeString().slice(0, 5));
  const [notes, setNotes] = useState('');
  const [confirmRecharge, setConfirmRecharge] = useState(false);
  const [isRecharging, setIsRecharging] = useState(false);

  // Mock battery data - in real app, this would be fetched based on batteryId
  const mockBattery: Battery = {
    id: batteryId,
    userId: 'user1',
    type: BatteryType.LITHIUM_ION,
    brand: 'Samsung',
    model: '18650',
    voltage: 3.8,
    capacity: 3000,
    health: HealthStatus.GOOD,
    status: BatteryStatus.ACTIVE,
    scannedAt: new Date('2024-01-19T14:30:00Z'),
    recycledAt: null,
    notes: 'Laptop battery cell',
    imageUrl: null,
    createdAt: new Date('2024-01-19T14:30:00Z'),
    updatedAt: new Date('2024-01-19T14:30:00Z'),
  };

  const handleRecharge = async () => {
    if (!confirmRecharge) return;
    
    setIsRecharging(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Redirect back to batteries page
    router.push('/batteries');
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="min-h-screen min-h-screen relative p-4 sm:p-6 lg:p-8">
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
            <h1 className="text-3xl font-bold text-text-primary flex items-center gap-3">
              <BatteryCharging className="h-8 w-8 text-blue-600" />
              Recharge Battery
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
              <CardTitle className="text-xl font-semibold text-text-primary flex items-center gap-2">
                <span className="text-2xl">🔋</span>
                Battery to Recharge
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-slate-600">Type</Label>
                  <p className="text-lg font-semibold text-text-primary">{mockBattery.type}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">Brand</Label>
                  <p className="text-lg font-semibold text-text-primary">{mockBattery.brand}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">Model</Label>
                  <p className="text-lg font-semibold text-text-primary">{mockBattery.model}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">Current Health</Label>
                  <Badge variant="secondary" className="mt-1">
                    {mockBattery.health}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">Voltage</Label>
                  <p className="text-lg font-semibold text-text-primary">{mockBattery.voltage}V</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">Capacity</Label>
                  <p className="text-lg font-semibold text-text-primary">{mockBattery.capacity}mAh</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recharge Details */}
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-text-primary flex items-center gap-2">
                <Zap className="h-6 w-6 text-yellow-600" />
                Recharge Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date" className="text-sm font-medium text-slate-600">
                    Recharge Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={rechargeDate}
                    onChange={(e) => setRechargeDate(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="time" className="text-sm font-medium text-slate-600">
                    Recharge Time
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    value={rechargeTime}
                    onChange={(e) => setRechargeTime(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="notes" className="text-sm font-medium text-slate-600">
                  Notes (Optional)
                </Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any notes about the charging process, charger used, etc..."
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Recharge Benefits */}
          <Card className="lyt-card border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-text-primary flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                Recharge Benefits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Extends battery life and reduces waste
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Saves money by avoiding frequent replacements
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Improves battery health and performance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Earns eco points for sustainable behavior
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Confirmation */}
          <Card className="lyt-card border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="confirm"
                  checked={confirmRecharge}
                  onCheckedChange={(checked) => setConfirmRecharge(checked as boolean)}
                />
                <div className="flex-1">
                  <Label htmlFor="confirm" className="text-sm font-medium text-text-primary cursor-pointer">
                    I confirm that I have successfully recharged this battery
                  </Label>
                  <p className="text-xs text-slate-600 mt-1">
                    By checking this box, you confirm that the battery has been properly charged and is ready for use.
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
              disabled={isRecharging}
            >
              Cancel
            </Button>
            <Button
              onClick={handleRecharge}
              disabled={!confirmRecharge || isRecharging}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isRecharging ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Processing...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <BatteryCharging className="h-4 w-4" />
                  Mark as Recharged
                </div>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
