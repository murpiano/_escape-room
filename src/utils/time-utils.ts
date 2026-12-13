const correctTime = (time: string) => /^\d{2}:\d{2}$/.test(time) ? time : new Date(time).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
export { correctTime };
