'use client';

import { useState } from 'react';
import { Car, Briefcase, Users, Clock, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useRateConfig } from '@/lib/rate-context';
import { formatCurrency } from '@/lib/utils';
import type { VehicleType } from '@/lib/types';

interface VehicleOption {
  type: VehicleType;
  label: string;
  description: string;
  exampleVehicles: string;
  maxPassengers: number;
  estimatedArrivalRange: string;
  icon: React.ReactNode;
}

const vehicleOptions: VehicleOption[] = [
  {
    type: 'standard',
    label: 'Standard',
    description: 'Comfortable everyday ride',
    exampleVehicles: 'Toyota Camry / Honda Accord',
    maxPassengers: 4,
    estimatedArrivalRange: '5 – 8 min',
    icon: <Car className="w-7 h-7 text-[#f59e0b]" />,
  },
  {
    type: 'executive',
    label: 'Executive',
    description: 'Premium experience for discerning guests',
    exampleVehicles: 'Mercedes E-Class / BMW 5 Series',
    maxPassengers: 4,
    estimatedArrivalRange: '8 – 12 min',
    icon: <Briefcase className="w-7 h-7 text-[#f59e0b]" />,
  },
  {
    type: 'kings-van',
    label: 'Kings Van',
    description: 'Spacious group and corporate travel',
    exampleVehicles: 'Toyota HiAce / Ford Transit',
    maxPassengers: 14,
    estimatedArrivalRange: '10 – 15 min',
    icon: <Users className="w-7 h-7 text-[#f59e0b]" />,
  },
];

interface PriceEstimateProps {
  estimatedDistanceInKm: number;
  onSelectVehicle: (vehicleType: VehicleType, fareInNaira: number) => void;
}

export default function PriceEstimate({ estimatedDistanceInKm, onSelectVehicle }: PriceEstimateProps) {
  const { rateConfig } = useRateConfig();
  const [selectedType, setSelectedType] = useState<VehicleType | null>(null);

  const rateMap: Record<VehicleType, number> = {
    standard: rateConfig.standardRatePerKm,
    executive: rateConfig.executiveRatePerKm,
    'kings-van': rateConfig.kingsVanRatePerKm,
  };

  function getFare(type: VehicleType): number {
    return rateMap[type] * estimatedDistanceInKm * rateConfig.surgeMultiplier;
  }

  function handleSelect(type: VehicleType) {
    setSelectedType(type);
    onSelectVehicle(type, getFare(type));
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="text-center mb-2">
        <h2 className="text-xl font-semibold text-white">Select Your Vehicle</h2>
        <p className="text-sm text-slate-400 mt-1">
          Estimated distance: <span className="text-[#f59e0b] font-medium">{estimatedDistanceInKm} km</span>
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:grid lg:grid-cols-3">
        {vehicleOptions.map((option) => (
          <Card
            key={option.type}
            onClick={() => handleSelect(option.type)}
            className={
              selectedType === option.type
                ? 'border-[#f59e0b] bg-[#f59e0b]/5'
                : ''
            }
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div className="p-2 bg-[#1e293b] rounded-xl">{option.icon}</div>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {option.estimatedArrivalRange}
                </span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{option.label}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{option.description}</p>
              </div>
              <p className="text-xs text-slate-500">{option.exampleVehicles}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-slate-400">Up to {option.maxPassengers} passengers</span>
                <span className="text-lg font-bold text-[#f59e0b]">{formatCurrency(getFare(option.type))}</span>
              </div>
              <Button
                variant={selectedType === option.type ? 'primary' : 'secondary'}
                size="sm"
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelect(option.type);
                }}
              >
                {selectedType === option.type ? 'Selected' : 'Select'}
                <ChevronRight className="w-3 h-3" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {rateConfig.surgeMultiplier > 1 && (
        <p className="text-xs text-yellow-400 text-center">
          Surge pricing is currently active ({rateConfig.surgeMultiplier}x multiplier).
        </p>
      )}
    </div>
  );
}
