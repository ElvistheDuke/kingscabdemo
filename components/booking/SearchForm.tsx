'use client';

import { useState } from 'react';
import { MapPin, Calendar, Clock } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface SearchFormData {
  pickupLocation: string;
  dropoffLocation: string;
  date: string;
  time: string;
}

interface SearchFormProps {
  onSubmit: (data: SearchFormData) => void;
}

export default function SearchForm({ onSubmit }: SearchFormProps) {
  const [formData, setFormData] = useState<SearchFormData>({
    pickupLocation: '',
    dropoffLocation: '',
    date: '',
    time: '',
  });
  const [errors, setErrors] = useState<Partial<SearchFormData>>({});

  const todayString = new Date().toISOString().split('T')[0];

  function handleChange(field: keyof SearchFormData) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  function validate(): boolean {
    const newErrors: Partial<SearchFormData> = {};
    if (!formData.pickupLocation.trim()) newErrors.pickupLocation = 'Pickup location is required';
    if (!formData.dropoffLocation.trim()) newErrors.dropoffLocation = 'Drop-off location is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Pickup Location"
        placeholder="e.g. Ikeja, Lagos"
        value={formData.pickupLocation}
        onChange={handleChange('pickupLocation')}
        error={errors.pickupLocation}
        leftIcon={<MapPin className="w-4 h-4" />}
      />
      <Input
        label="Drop-off Location"
        placeholder="e.g. Victoria Island, Lagos"
        value={formData.dropoffLocation}
        onChange={handleChange('dropoffLocation')}
        error={errors.dropoffLocation}
        leftIcon={<MapPin className="w-4 h-4" />}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Date"
          type="date"
          min={todayString}
          value={formData.date}
          onChange={handleChange('date')}
          error={errors.date}
          leftIcon={<Calendar className="w-4 h-4" />}
        />
        <Input
          label="Time"
          type="time"
          value={formData.time}
          onChange={handleChange('time')}
          error={errors.time}
          leftIcon={<Clock className="w-4 h-4" />}
        />
      </div>
      <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
        Search Available Vehicles
      </Button>
      <p className="text-xs text-slate-500 text-center">
        Prices may vary based on traffic conditions and demand.
      </p>
    </form>
  );
}
