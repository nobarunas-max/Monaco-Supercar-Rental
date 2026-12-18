import test from 'node:test';
import assert from 'node:assert/strict';
import { DELIVERY_ZONES, FLEET_VEHICLES } from '../data/fleet';
import {
  calculateBookingQuote,
  calculateRentalDays,
  filterFleetVehicles,
  getMultiDayDiscountPercent,
  validateBookingDraft,
} from './booking';

test('filterFleetVehicles filters by brand category and search query', () => {
  const ferraris = filterFleetVehicles(FLEET_VEHICLES, 'ferrari', '');
  assert.ok(ferraris.length >= 5);
  assert.ok(ferraris.every((c) => c.category === 'ferrari'));

  const svj = filterFleetVehicles(FLEET_VEHICLES, 'all', 'svj');
  assert.equal(svj.length, 2);
  assert.ok(svj.some((c) => c.id === 'lamborghini-aventador-svj'));
  assert.ok(svj.some((c) => c.id === 'lamborghini-svj-roadster'));
});

test('calculateRentalDays enforces minimum 1 day and rejects inverted dates', () => {
  assert.equal(calculateRentalDays('2026-05-24', '2026-05-24'), 1);
  assert.equal(calculateRentalDays('2026-05-24', '2026-05-27'), 3);
  assert.equal(calculateRentalDays('2026-05-28', '2026-05-24'), 0);
});

test('calculateBookingQuote applies multi-day discount, delivery fee, and chauffeur fee', () => {
  const sf90 = FLEET_VEHICLES.find((v) => v.id === 'ferrari-sf90-stradale')!;
  const cannes = DELIVERY_ZONES.find((z) => z.id === 'cannes-croisette')!;

  assert.equal(getMultiDayDiscountPercent(2), 0);
  assert.equal(getMultiDayDiscountPercent(3), 10);
  assert.equal(getMultiDayDiscountPercent(7), 18);

  const quote = calculateBookingQuote(sf90, cannes, 4, true);
  // 4 * 3200 = 12800; 10% discount = 1280; delivery = 250; chauffeur = 4 * 450 = 1800
  assert.equal(quote.baseTotalEur, 12800);
  assert.equal(quote.discountEur, 1280);
  assert.equal(quote.deliveryFeeEur, 250);
  assert.equal(quote.chauffeurFeeEur, 1800);
  assert.equal(quote.totalEur, 12800 - 1280 + 250 + 1800);
});

test('validateBookingDraft rejects missing fields and invalid dates', () => {
  const invalidErrors = validateBookingDraft({
    vehicleId: 'ferrari-sf90-stradale',
    paintName: 'Rosso Corsa',
    pickupDate: '2026-06-10',
    returnDate: '2026-06-08',
    deliveryZoneId: 'monaco-casino',
    chauffeurService: false,
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    notes: '',
  });

  assert.ok(invalidErrors.returnDate);
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);

  const validErrors = validateBookingDraft({
    vehicleId: 'ferrari-sf90-stradale',
    paintName: 'Rosso Corsa',
    pickupDate: '2026-06-10',
    returnDate: '2026-06-13',
    deliveryZoneId: 'monaco-casino',
    chauffeurService: false,
    fullName: 'Julian Vance',
    email: 'julian@riviera.mc',
    phone: '+33 6 12 34 56 78',
    notes: '',
  });

  assert.deepEqual(validErrors, {});
});
