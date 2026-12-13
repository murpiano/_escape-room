import quests from './demo-quests.json';
import { demoAdapter, readSaved, save } from './demo-storage';
import { ReservationType } from '../types/reservation';

const key = 'escape-room-demo-';
const location = { address: 'Санкт-Петербург, набережная реки Карповки, 5', coords: [59.9682, 30.3165] };
const user = { email: 'guest@example.com', token: 'demo' };
export const adapter = demoAdapter((url, method, body) => {
  const [, route, id, action] = url.split('/');
  if (route === 'login') {
    if (method === 'post') {
      save(`${key}session`, true); return user;
    }
    if (!readSaved(`${key}session`, false)) {
      throw new Error('Войдите в учебную демонстрацию');
    }
    return user;
  }
  if (route === 'logout') {
    save(`${key}session`, false); return {};
  }
  if (route === 'quest' && !id) {
    return quests;
  }
  const quest = quests.find((item) => item.id === id);
  if (route === 'quest' && !action) {
    if (!quest) {
      throw new Error('Квест не найден');
    }
    return quest;
  }
  if (!readSaved(`${key}session`, false)) {
    throw new Error('Войдите в учебную демонстрацию');
  }
  const reservations = readSaved<ReservationType[]>(`${key}reservations`, []);
  if (route === 'quest' && action === 'booking' && quest) {
    if (method === 'get') {
      const slots = (date: string) => ['10:00', '13:00', '16:00', '19:00'].map((time) => ({ time, isAvailable: !reservations.some((item) => item.quest.id === id && item.date === date && item.time === time) }));
      return [{ id: 'demo-place', location, slots: { today: slots('today'), tomorrow: slots('tomorrow') } }];
    }
    if (!['today', 'tomorrow'].includes(String(body.date)) || !['10:00', '13:00', '16:00', '19:00'].includes(String(body.time)) || Number(body.peopleCount) < 2 || Number(body.peopleCount) > 6) {
      throw new Error('Проверьте время и число участников');
    }
    if (reservations.some((item) => item.quest.id === id && item.date === body.date && item.time === body.time)) {
      throw new Error('Это время уже занято');
    }
    const reservation = { ...body, id: crypto.randomUUID(), location, quest };
    save(`${key}reservations`, [...reservations, reservation]);
    return reservation;
  }
  if (route === 'reservation') {
    if (method === 'delete') {
      save(`${key}reservations`, reservations.filter((item) => item.id !== id)); return {};
    }
    return reservations;
  }
  throw new Error('Неизвестный запрос демонстрации');
});
