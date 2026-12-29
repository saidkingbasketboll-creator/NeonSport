// Чтобы добавить упражнение, положите объект в массив exercises нужной подвкладки:
// { id: 'dr-1', title: 'Название', description: 'Кратко', animationUrl: './anim/dr-1.gif',
//   steps: ['Шаг 1', 'Шаг 2'], duration: '30 сек', reps: '3 × 10', tips: ['Совет'] }
// Файлы анимаций (gif, mp4, webm) кладите в app/public/anim/
const sub = (id, title) => ({ id, title, exercises: [] });

export const sections = [
  { id: 'basketball', title: 'Баскетбол', color: '#ff8a1f',
    tabs: [sub('dribbling', 'Дриблинг'), sub('shooting', 'Бросок')] },
  { id: 'health', title: 'Здоровье', color: '#ff2d45',
    tabs: [sub('posture', 'Осанка'), sub('flatfoot', 'Плоскостопие'),
           sub('stretch', 'Растяжка'), sub('tendons', 'Сухожилия')] },
];
