import axios from 'axios';
import { adapter } from './demo-api';

const api = axios.create({ adapter });
beforeEach(() => localStorage.clear());

describe('demoAdapter', () => {
  it('saves a booking, rejects duplicates, and cancels it', async () => {
    await api.post('/login');
    const booking = { date: 'tomorrow', time: '13:00', contactPerson: 'Guest', phone: '9001234567', withChildren: false, peopleCount: 3, placeId: 'demo-place' };
    await api.post('/quest/1/booking', booking);
    const { data: saved } = await api.get<{id: string}[]>('/reservation');
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject(booking);
    await expect(api.post('/quest/1/booking', booking)).rejects.toThrow();
    await api.delete(`/reservation/${String(saved[0].id)}`);
    expect((await api.get<{id: string}[]>('/reservation')).data).toHaveLength(0);
  });
  it('recovers from invalid stored JSON and rejects unknown quests', async () => {
    localStorage.setItem('escape-room-demo-reservations', '{broken');
    await api.post('/login');
    expect((await api.get<{id: string}[]>('/reservation')).data).toEqual([]);
    await expect(api.get('/quest/missing')).rejects.toThrow();
  });
});
