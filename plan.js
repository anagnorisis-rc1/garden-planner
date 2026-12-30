const beds = [
  { name: 'North bed', crop: 'carrots', sow: 'April' },
  { name: 'South bed', crop: 'tomatoes', sow: 'May' },
];
for (const b of beds) console.log(`${b.name}: ${b.crop}, sow in ${b.sow}`);
