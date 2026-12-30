const beds = [
  { name: 'North bed', crop: 'carrots', sow: 'April', lastFrost: '15 May' },
  { name: 'South bed', crop: 'tomatoes', sow: 'May', lastFrost: '15 May' },
];
for (const b of beds) console.log(`${b.name}: ${b.crop}, sow in ${b.sow}, last frost ${b.lastFrost}`);
