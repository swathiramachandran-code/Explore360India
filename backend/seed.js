const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const State = require('./models/State');
const District = require('./models/District');
const Place = require('./models/Place');
const Category = require('./models/Category');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/explore360_db');
    console.log('[Seed Script] Connected to MongoDB database');
  } catch (err) {
    console.error('[Seed Error] Connection failed:', err.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  await connectDB();

  try {
    console.log('[Seed Script] Reading data.js from frontend...');
    const dataPath = path.join(__dirname, '../data.js');
    const fileContent = fs.readFileSync(dataPath, 'utf8');

    // Extract JSON object from "const indiaData = { ... };"
    const jsonString = fileContent
      .replace(/^const indiaData\s*=\s*/, '')
      .replace(/;\s*$/, '');

    // Safely evaluate or parse object
    const indiaData = eval(`(${jsonString})`);

    if (!indiaData || !indiaData.states) {
      throw new Error('Failed to parse indiaData from data.js');
    }

    console.log('[Seed Script] Clearing old database collections...');
    await Promise.all([
      State.deleteMany({}),
      District.deleteMany({}),
      Place.deleteMany({}),
      Category.deleteMany({}),
    ]);

    // Create default categories
    const categoriesData = [
      { categoryId: 'mountains', name: 'Mountains & Hills', icon: '⛰️', description: 'Mist-covered peaks, hill stations, and trekking trails' },
      { categoryId: 'islands', name: 'Islands & Beaches', icon: '🏖️', description: 'Sun-kissed beaches, coastal backwaters, and archipelagos' },
      { categoryId: 'deserts', name: 'Deserts & Forts', icon: '🏜️', description: 'Golden dunes, royal palaces, and desert safaris' },
      { categoryId: 'plains', name: 'Plains & Temples', icon: '🌾', description: 'Historic temples, fertile plains, and cultural heritage' },
      { categoryId: 'river banks', name: 'River Banks & Ghats', icon: '🏞️', description: 'Holy rivers, spiritual ghats, and riverside retreats' },
    ];
    await Category.insertMany(categoriesData);

    let totalStates = 0;
    let totalDistricts = 0;
    let totalPlaces = 0;

    for (const stateObj of indiaData.states) {
      const stateDoc = await State.create({
        stateId: stateObj.id.toLowerCase(),
        name: stateObj.name,
        image: stateObj.image,
        description: stateObj.description,
      });
      totalStates++;

      if (stateObj.districts && Array.isArray(stateObj.districts)) {
        for (const distObj of stateObj.districts) {
          const distDoc = await District.create({
            districtId: distObj.id.toLowerCase(),
            stateId: stateDoc.stateId,
            name: distObj.name,
            image: distObj.image || stateObj.image,
            description: distObj.description || `Explore ${distObj.name} in ${stateObj.name}`,
          });
          totalDistricts++;

          if (distObj.touristPlaces && Array.isArray(distObj.touristPlaces)) {
            for (const placeObj of distObj.touristPlaces) {
              // Deduce terrain category
              let placeCategory = 'general';
              const nameAndDesc = `${placeObj.name} ${placeObj.description}`.toLowerCase();
              if (nameAndDesc.includes('peak') || nameAndDesc.includes('mountain') || nameAndDesc.includes('hill') || nameAndDesc.includes('ooty') || nameAndDesc.includes('trek')) {
                placeCategory = 'mountains';
              } else if (nameAndDesc.includes('beach') || nameAndDesc.includes('backwater') || nameAndDesc.includes('island') || nameAndDesc.includes('marina')) {
                placeCategory = 'islands';
              } else if (nameAndDesc.includes('desert') || nameAndDesc.includes('dune') || nameAndDesc.includes('fort') || nameAndDesc.includes('jaisalmer')) {
                placeCategory = 'deserts';
              } else if (nameAndDesc.includes('temple') || nameAndDesc.includes('meenakshi') || nameAndDesc.includes('palace')) {
                placeCategory = 'plains';
              } else if (nameAndDesc.includes('river') || nameAndDesc.includes('falls') || nameAndDesc.includes('ghat')) {
                placeCategory = 'river banks';
              }

              await Place.create({
                placeId: placeObj.id.toLowerCase(),
                districtId: distDoc.districtId,
                stateId: stateDoc.stateId,
                name: placeObj.name,
                image: placeObj.image,
                description: placeObj.description,
                category: placeCategory,
                openingTime: placeObj.openingTime || '09:00 AM',
                closingTime: placeObj.closingTime || '06:00 PM',
                entryFee: placeObj.entryFee || 'Free',
                bestTimeToVisit: placeObj.bestTimeToVisit || 'October to March',
                location: placeObj.location || `${distObj.name}, ${stateObj.name}`,
                mapsUrl: placeObj.mapsUrl || `https://maps.google.com/?q=${encodeURIComponent(placeObj.name)}`,
                rating: placeObj.rating || 4.5,
                thingsToDo: placeObj.thingsToDo || [],
                travelTips: placeObj.travelTips || [],
                nearbyHotels: placeObj.nearbyHotels || [],
                nearbyRestaurants: placeObj.nearbyRestaurants || [],
              });
              totalPlaces++;
            }
          }
        }
      }
    }

    console.log(`=======================================================`);
    console.log(`✅ [Seed Success] Seeded ${totalStates} States, ${totalDistricts} Districts, and ${totalPlaces} Tourist Places into MongoDB!`);
    console.log(`=======================================================`);
    process.exit(0);
  } catch (error) {
    console.error('❌ [Seed Failure]', error);
    process.exit(1);
  }
};

seedDatabase();
