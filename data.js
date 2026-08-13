// Explore360 India - Static Database

const indiaData = {
  states: [
    {
      id: "kerala",
      name: "Kerala",
      image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
      description: "Known as God's Own Country, Kerala is famous for its serene backwaters, lush hill stations, and rich cultural heritage.",
      districts: [
        {
          id: "alappuzha",
          name: "Alappuzha",
          image: "https://images.unsplash.com/photo-1543731068-7e0f5beff43a?auto=format&fit=crop&w=800&q=80",
          description: "Famous for its houseboat cruises along the rustic Kerala backwaters, canals, and beaches.",
          touristPlaces: [
            {
              id: "alappuzha-backwaters",
              name: "Alappuzha Backwaters",
              image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
              description: "A chain of brackish lagoons and lakes lying parallel to the Arabian Sea coast. Renting a traditional houseboat is the ultimate way to explore the winding waterways, coconut groves, and rural village life of Kerala.",
              openingTime: "06:00 AM",
              closingTime: "06:00 PM",
              entryFee: "Free (Houseboat packages vary from ₹5,000 - ₹15,000 per night)",
              bestTimeToVisit: "November to February",
              location: "Alappuzha, Kerala - 688001",
              mapsUrl: "https://maps.google.com/?q=Alappuzha+Backwaters+Kerala",
              rating: 4.8,
              thingsToDo: [
                "Book a premium overnight houseboat cruise",
                "Try traditional Keralite Toddy and spicy fish curry",
                "Observe local coir making and fishing activities",
                "Enjoy birdwatching at Vembanad Lake"
              ],
              travelTips: [
                "Book houseboats in advance during peak season (December-January).",
                "Carry mosquito repellent as backwaters have many insects in the evening.",
                "Stick to standard boarding points like Punnamada Jetty."
              ],
              nearbyHotels: [
                { name: "Lake Palace Resort", distance: "2.1 km", rating: 4.5 },
                { name: "Ramada by Wyndham Alleppey", distance: "1.5 km", rating: 4.6 },
                { name: "Lemon Tree Vembanad Lake Resort", distance: "12 km", rating: 4.3 }
              ],
              nearbyRestaurants: [
                { name: "Cassia Restaurant", cuisine: "Seafood & Keralite", rating: 4.4 },
                { name: "Thaff Restaurant", cuisine: "South Indian & Biryani", rating: 4.2 },
                { name: "Chakara Restaurant", cuisine: "Multi-cuisine", rating: 4.5 }
              ]
            },
            {
              id: "alappuzha-beach",
              name: "Alappuzha Beach",
              image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=1200&q=80",
              description: "A popular beach with a 150-year-old pier extending into the sea, offering beautiful sunset views, water sports, and a historic lighthouse.",
              openingTime: "24 Hours (Lighthouse open 3:00 PM - 5:00 PM)",
              closingTime: "24 Hours",
              entryFee: "Free (Lighthouse entry ₹20)",
              bestTimeToVisit: "October to March",
              location: "Beach Road, Alappuzha, Kerala - 688012",
              mapsUrl: "https://maps.google.com/?q=Alappuzha+Beach+Kerala",
              rating: 4.3,
              thingsToDo: [
                "Take a walk on the historic old sea pier",
                "Climb to the top of Alappuzha Lighthouse for a panoramic view",
                "Try local street food like salted mangoes and pickled fruits",
                "Enjoy speed boating and camel rides on the sand"
              ],
              travelTips: [
                "Avoid swimming near the pier due to strong undercurrents.",
                "The beach gets very crowded during the weekend evenings.",
                "Visit around 5:30 PM to catch the perfect sunset."
              ],
              nearbyHotels: [
                { name: "Alleppey Beach Garden", distance: "0.2 km", rating: 4.4 },
                { name: "Raheem Residency", distance: "0.4 km", rating: 4.7 }
              ],
              nearbyRestaurants: [
                { name: "Dreamers Cafe and Restaurant", cuisine: "Continental & Seafood", rating: 4.1 },
                { name: "Indian Coffee House", cuisine: "Traditional South Indian Snacks", rating: 4.0 }
              ]
            }
          ]
        },
        {
          id: "wayanad",
          name: "Wayanad",
          image: "https://images.unsplash.com/photo-1626244670068-d0adfe99f5ba?auto=format&fit=crop&w=800&q=80",
          description: "A forested region in the Western Ghats known for spice plantations, mist-covered mountains, and tribal heritage.",
          touristPlaces: [
            {
              id: "chembra-peak",
              name: "Chembra Peak",
              image: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=1200&q=80",
              description: "The highest peak in Wayanad, famous for its heart-shaped lake, 'Hridayasarasu', located halfway to the summit. The trek offers majestic views of the surrounding lush valleys.",
              openingTime: "07:00 AM",
              closingTime: "05:00 PM (Trekking permits stop at 02:00 PM)",
              entryFee: "₹40 per person (Trekking charges ₹750 for a group of up to 10)",
              bestTimeToVisit: "September to May",
              location: "Near Meppadi, Wayanad, Kerala - 673577",
              mapsUrl: "https://maps.google.com/?q=Chembra+Peak+Wayanad",
              rating: 4.7,
              thingsToDo: [
                "Trek through tea estates to reach the heart-shaped lake",
                "Capture panoramic photography from the mountain top",
                "Learn about local spices and flora from the forest guides"
              ],
              travelTips: [
                "Prior permission must be obtained from the Forest Office in Meppadi.",
                "Wear sturdy trekking shoes as the trail can be slippery.",
                "Carry enough water bottles to stay hydrated during the 3-hour trek."
              ],
              nearbyHotels: [
                { name: "Vythiri Resort", distance: "14 km", rating: 4.7 },
                { name: "Windflower Resorts and Spa", distance: "11 km", rating: 4.6 }
              ],
              nearbyRestaurants: [
                { name: "Meenmutty Heights Restaurant", cuisine: "Kerala Traditional", rating: 4.1 },
                { name: "1980's A Nostalgic Restaurant", cuisine: "Wayanadan Delicacies", rating: 4.5 }
              ]
            },
            {
              id: "banasura-sagar",
              name: "Banasura Sagar Dam",
              image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1200&q=80",
              description: "The largest earth dam in India and the second largest in Asia. It impounds the waters of the Karamanathodu tributary, surrounding small islands with beautiful mountain backdrops.",
              openingTime: "09:00 AM",
              closingTime: "05:00 PM",
              entryFee: "₹40 per person (Speed boating: ₹1,000 for 5 people)",
              bestTimeToVisit: "September to March",
              location: "Padinjarathara, Wayanad, Kerala - 673575",
              mapsUrl: "https://maps.google.com/?q=Banasura+Sagar+Dam+Wayanad",
              rating: 4.5,
              thingsToDo: [
                "Take a thrilling speed boat ride across the reservoir",
                "Ride the shuttle or walk up the reservoir bridge",
                "Enjoy ziplining and zorbing in the adventure park",
                "Trek to the Banasura Peak nearby"
              ],
              travelTips: [
                "Speed boat queues can be very long; arrive early in the morning.",
                "Sun hats and umbrellas are recommended as it gets quite sunny on the dam walk."
              ],
              nearbyHotels: [
                { name: "Banasura Hill Resort", distance: "4.5 km", rating: 4.4 },
                { name: "Silverip Houseboat & Resort", distance: "2.0 km", rating: 4.2 }
              ],
              nearbyRestaurants: [
                { name: "Wayanad Cliff Restaurant", cuisine: "Multi-cuisine", rating: 4.0 },
                { name: "Hotel Wayanad Gateway", cuisine: "Malabar Cuisine", rating: 4.1 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "rajasthan",
      name: "Rajasthan",
      image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=800&q=80",
      description: "The land of kings, Rajasthan boasts magnificent forts, opulent palaces, colorful festivals, and the golden Thar Desert.",
      districts: [
        {
          id: "jaipur",
          name: "Jaipur",
          image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
          description: "The 'Pink City', famous for its architectural wonders, regal history, and vibrant bazaars.",
          touristPlaces: [
            {
              id: "hawa-mahal",
              name: "Hawa Mahal",
              image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1200&q=80",
              description: "The 'Palace of Winds' is an iconic five-story pink sandstone structure with 953 small windows (jharokhas) designed to allow royal women to observe daily street life without being seen.",
              openingTime: "09:00 AM",
              closingTime: "05:00 PM",
              entryFee: "₹50 for Indians, ₹200 for Foreigners",
              bestTimeToVisit: "October to March",
              location: "Hawa Mahal Rd, Badi Choupad, Jaipur, Rajasthan - 302002",
              mapsUrl: "https://maps.google.com/?q=Hawa+Mahal+Jaipur",
              rating: 4.6,
              thingsToDo: [
                "Walk through the narrow corridors and inspect royal architecture",
                "Visit the small archaeological museum inside",
                "Cross the street to Wind View Cafe for a perfect picture of the facade",
                "Shop for traditional handicrafts in the surrounding bazaar"
              ],
              travelTips: [
                "Visit early in the morning when the sun's golden rays illuminate the structure.",
                "The staircases inside are narrow and steep; watch your step.",
                "Hire an official guide to hear interesting historical anecdotes."
              ],
              nearbyHotels: [
                { name: "The Lalit Jaipur", distance: "9.5 km", rating: 4.6 },
                { name: "Alsisar Haveli", distance: "2.8 km", rating: 4.4 },
                { name: "ITC Rajputana", distance: "4.8 km", rating: 4.7 }
              ],
              nearbyRestaurants: [
                { name: "Wind View Cafe", cuisine: "Snacks & Drinks", rating: 4.2 },
                { name: "LMB (Laxmi Mishthan Bhandar)", cuisine: "Rajasthani Thali & Sweets", rating: 4.3 },
                { name: "The Tattoo Cafe", cuisine: "Italian & Indian", rating: 4.1 }
              ]
            },
            {
              id: "amer-fort",
              name: "Amer Fort (Amber Fort)",
              image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
              description: "A massive hilltop fort constructed of red sandstone and marble, overlooking Maota Lake. Renowned for its artistic Hindu elements, massive courtyards, and the sparkling Sheesh Mahal (Mirror Palace).",
              openingTime: "08:00 AM",
              closingTime: "05:30 PM (Night entry: 07:00 PM - 10:00 PM)",
              entryFee: "₹100 for Indians, ₹500 for Foreigners (Night entry: ₹100)",
              bestTimeToVisit: "October to March",
              location: "Devisinghpura, Amer, Jaipur, Rajasthan - 302028",
              mapsUrl: "https://maps.google.com/?q=Amer+Fort+Jaipur",
              rating: 4.8,
              thingsToDo: [
                "Explore the Sheesh Mahal, completely adorned with concave mirrors",
                "Witness the Light and Sound Show in the evening",
                "Walk through the Diwan-i-Aam and Diwan-i-Khas halls",
                "Visit the Shila Devi Temple at the entrance"
              ],
              travelTips: [
                "Getting to the fort involves an uphill climb; comfortable walking shoes are critical.",
                "Keep a close eye on your belongings; monkeys are active in the courtyard.",
                "Buy a composite ticket if you plan to visit other Jaipur monuments."
              ],
              nearbyHotels: [
                { name: "Trident Jaipur", distance: "3.5 km", rating: 4.5 },
                { name: "The Fairmont Jaipur", distance: "6.0 km", rating: 4.8 }
              ],
              nearbyRestaurants: [
                { name: "1135 AD", cuisine: "Royal Mughlai & Rajasthani", rating: 4.6 },
                { name: "The Stag Rooftop Restro", cuisine: "Fast Food & Cafe", rating: 4.2 }
              ]
            }
          ]
        },
        {
          id: "udaipur",
          name: "Udaipur",
          image: "https://images.unsplash.com/photo-1598970420023-33fa064e537e?auto=format&fit=crop&w=800&q=80",
          description: "The 'City of Lakes' and 'Venice of the East', famous for its floating palaces and romantic setting.",
          touristPlaces: [
            {
              id: "lake-pichola",
              name: "Lake Pichola",
              image: "https://images.unsplash.com/photo-1598970420023-33fa064e537e?auto=format&fit=crop&w=1200&q=80",
              description: "An artificial fresh water lake created in 1362, home to the iconic Lake Palace hotel and Jag Mandir island. Surrounded by grand hills, temples, and ghats, it is the soul of Udaipur.",
              openingTime: "09:00 AM",
              closingTime: "06:00 PM",
              entryFee: "Free (Boat ride ₹400 for adults, ₹700 for sunset ride)",
              bestTimeToVisit: "October to March",
              location: "Pichola, Udaipur, Rajasthan - 313001",
              mapsUrl: "https://maps.google.com/?q=Lake+Pichola+Udaipur",
              rating: 4.7,
              thingsToDo: [
                "Take a romantic sunset boat ride around the lake",
                "Explore the historic Jag Mandir island palace",
                "Walk along Gangaur Ghat and take photos of the architecture",
                "Dine at a rooftop restaurant overlooking the lake"
              ],
              travelTips: [
                "Book the sunset boat tour well in advance, as seats are limited.",
                "Visit during the Mewar Festival to witness local cultural dances near the lake shores."
              ],
              nearbyHotels: [
                { name: "Taj Lake Palace", distance: "On the Lake", rating: 4.9 },
                { name: "The Oberoi Udaivilas", distance: "1.2 km", rating: 4.9 },
                { name: "The Leela Palace Udaipur", distance: "0.8 km", rating: 4.8 }
              ],
              nearbyRestaurants: [
                { name: "Ambrai Restaurant", cuisine: "North Indian & Mewari", rating: 4.6 },
                { name: "Upre by 1559 AD", cuisine: "Continental & Rajasthani", rating: 4.4 },
                { name: "Harigarh Restaurant", cuisine: "Traditional Indian", rating: 4.3 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "maharashtra",
      name: "Maharashtra",
      image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=800&q=80",
      description: "A diverse state showcasing rapid modern growth alongside rich Maratha history, scenic hill stations, and ancient caves.",
      districts: [
        {
          id: "mumbai",
          name: "Mumbai",
          image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=800&q=80",
          description: "India's financial capital, the city that never sleeps, famous for colonial architecture and coastal skylines.",
          touristPlaces: [
            {
              id: "gateway-of-india",
              name: "Gateway of India",
              image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=1200&q=80",
              description: "A monumental arch monument built during the British Raj in 1924, overlooking the Arabian Sea. It stands as Mumbai's most iconic landmark, located right next to the historic Taj Mahal Palace hotel.",
              openingTime: "24 Hours",
              closingTime: "24 Hours",
              entryFee: "Free",
              bestTimeToVisit: "October to March",
              location: "Apollo Bandar, Colaba, Mumbai, Maharashtra - 400001",
              mapsUrl: "https://maps.google.com/?q=Gateway+of+India+Mumbai",
              rating: 4.6,
              thingsToDo: [
                "Enjoy the cool sea breeze and view the Arabian Sea",
                "Take a ferry to the nearby Elephanta Caves",
                "Visit the iconic Taj Mahal Palace Hotel for a legendary high tea",
                "Hire local photographers for a classic souvenir photo"
              ],
              travelTips: [
                "Expect heavy security checks at the entry plaza; avoid carrying bulky bags.",
                "Visit early morning to avoid crowds and get clear photos.",
                "Beware of unauthorized touts offering cheap tours."
              ],
              nearbyHotels: [
                { name: "The Taj Mahal Palace", distance: "0.1 km", rating: 4.9 },
                { name: "Hotel Fariyas", distance: "0.8 km", rating: 4.2 }
              ],
              nearbyRestaurants: [
                { name: "Leopold Cafe", cuisine: "Multi-cuisine / Continental", rating: 4.2 },
                { name: "Cafe Mondegar", cuisine: "Burgers, Beer & Indian", rating: 4.3 },
                { name: "Bademiya", cuisine: "Mouth-watering Kebabs", rating: 4.0 }
              ]
            },
            {
              id: "marine-drive",
              name: "Marine Drive",
              image: "https://images.unsplash.com/photo-1496372412473-e8548ffd82bc?auto=format&fit=crop&w=1200&q=80",
              description: "A 3.6-kilometer-long concrete promenade along the Netaji Subhash Chandra Bose Road in South Mumbai. Shaped in a C-curve, it is also known as the Queen's Necklace because of the streetlights shining like jewels at night.",
              openingTime: "24 Hours",
              closingTime: "24 Hours",
              entryFee: "Free",
              bestTimeToVisit: "July to March (Monsoon sunset views are legendary)",
              location: "Netaji Subhash Chandra Bose Road, South Mumbai, Maharashtra - 400021",
              mapsUrl: "https://maps.google.com/?q=Marine+Drive+Mumbai",
              rating: 4.7,
              thingsToDo: [
                "Take a long walk along the promenade at sunset",
                "Sit on the concrete wall and watch the crashing sea waves",
                "Enjoy local street snacks like bhel puri and cutting chai",
                "Capture the twinkling skyline of the Queen's Necklace at night"
              ],
              travelTips: [
                "It is best visited late in the evening when the weather cools down.",
                "Finding parking can be extremely difficult; use local trains or taxis instead.",
                "During monsoon, high-tides can splash water over the wall; maintain a safe distance."
              ],
              nearbyHotels: [
                { name: "The Oberoi Mumbai", distance: "0.5 km", rating: 4.9 },
                { name: "InterContinental Marine Drive", distance: "0.2 km", rating: 4.6 }
              ],
              nearbyRestaurants: [
                { name: "Pizza By The Bay", cuisine: "Italian / Pizza", rating: 4.3 },
                { name: "Gaylord", cuisine: "Bakery & North Indian", rating: 4.2 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "goa",
      name: "Goa",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
      description: "Famous for its stunning beaches, Portuguese-era churches, vibrant nightlife, and delicious seafood.",
      districts: [
        {
          id: "north-goa",
          name: "North Goa",
          image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80",
          description: "The hub of adventure sports, bustling night markets, famous fort complexes, and party beaches.",
          touristPlaces: [
            {
              id: "calangute-beach",
              name: "Calangute Beach",
              image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
              description: "Known as the 'Queen of Beaches', it is the largest and most commercial beach in North Goa, offering a vast shoreline lined with shacks, water sports, and souvenir shops.",
              openingTime: "24 Hours",
              closingTime: "24 Hours",
              entryFee: "Free",
              bestTimeToVisit: "November to February",
              location: "Calangute, North Goa, Goa - 403516",
              mapsUrl: "https://maps.google.com/?q=Calangute+Beach+Goa",
              rating: 4.4,
              thingsToDo: [
                "Try water sports like parasailing, jet skiing, and banana boat rides",
                "Relax on sun loungers inside beach shacks with cold drinks",
                "Enjoy live music and fire dances at night",
                "Shop for beach clothing and shell jewelry"
              ],
              travelTips: [
                "Be careful of rip currents while swimming; look for lifeguard flags.",
                "Expect a very lively and crowded atmosphere.",
                "Negotiate the prices for water sports before booking."
              ],
              nearbyHotels: [
                { name: "Hard Rock Hotel Goa", distance: "1.2 km", rating: 4.4 },
                { name: "Chalston Beach Resort", distance: "0.1 km", rating: 4.3 }
              ],
              nearbyRestaurants: [
                { name: "Souza Lobo", cuisine: "Goan Seafood traditional", rating: 4.2 },
                { name: "Tio Tilly's Bar and Kitchen", cuisine: "Multi-cuisine", rating: 4.0 }
              ]
            },
            {
              id: "fort-aguada",
              name: "Fort Aguada",
              image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1200&q=80",
              description: "A well-preserved seventeenth-century Portuguese fort standing on Sinquerim Beach, featuring a prominent four-story lighthouse and panoramic ocean vistas.",
              openingTime: "09:30 AM",
              closingTime: "06:00 PM",
              entryFee: "Free",
              bestTimeToVisit: "September to March",
              location: "Fort Aguada Road, Candolim, Goa - 403515",
              mapsUrl: "https://maps.google.com/?q=Fort+Aguada+Goa",
              rating: 4.5,
              thingsToDo: [
                "Walk through the massive fortification walls and dry moat",
                "Take photos next to the ancient Portuguese lighthouse",
                "Enjoy ocean views from the citadel platform",
                "Explore the old freshwater storage springs"
              ],
              travelTips: [
                "There is little shade; wear sunglasses and sunscreen.",
                "Combined visit to Sinquerim Beach down the hill is recommended."
              ],
              nearbyHotels: [
                { name: "Taj Fort Aguada Resort & Spa", distance: "0.5 km", rating: 4.8 },
                { name: "Phoenix Park Inn", distance: "2.5 km", rating: 4.1 }
              ],
              nearbyRestaurants: [
                { name: "Kokum Kitchen", cuisine: "Goan & Portuguese", rating: 4.4 },
                { name: "Calamari Bath & Binge", cuisine: "Continental & Seafood", rating: 4.3 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "himachal-pradesh",
      name: "Himachal Pradesh",
      image: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=800&q=80",
      description: "Nestled in the Himalayas, Himachal Pradesh is a paradise for trekkers, nature lovers, and snow sports enthusiasts.",
      districts: [
        {
          id: "shimla",
          name: "Shimla",
          image: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=800&q=80",
          description: "The former summer capital of British India, known for its colonial architectures, pine forests, and toy train.",
          touristPlaces: [
            {
              id: "the-ridge",
              name: "The Ridge",
              image: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=1200&q=80",
              description: "A wide-open pedestrian platform in the heart of Shimla, offering stunning views of snow-clad Himalayan peaks. It is flanked by the neo-Gothic Christ Church and the bustling Mall Road.",
              openingTime: "24 Hours (Christ Church open 09:00 AM - 05:00 PM)",
              closingTime: "24 Hours",
              entryFee: "Free",
              bestTimeToVisit: "March to June & November to February (for snow)",
              location: "Near Mall Road, Shimla, Himachal Pradesh - 171001",
              mapsUrl: "https://maps.google.com/?q=The+Ridge+Shimla",
              rating: 4.6,
              thingsToDo: [
                "Visit the landmark Christ Church with its stained glass windows",
                "Take photos in traditional Himachali attire (rentals available)",
                "Walk along Mall Road and explore local wooden craft shops",
                "Enjoy horseback riding on the Ridge ground"
              ],
              travelTips: [
                "The Ridge and Mall Road are strictly no-vehicle zones; be prepared to walk.",
                "Watch out for monkeys; they can snatch food and glasses quickly.",
                "Visit in winter (January) if you wish to see snow."
              ],
              nearbyHotels: [
                { name: "The Cecil - Oberoi Resort", distance: "1.8 km", rating: 4.8 },
                { name: "Radisson Hotel Shimla", distance: "1.2 km", rating: 4.5 },
                { name: "Hotel Willow Banks", distance: "0.5 km", rating: 4.3 }
              ],
              nearbyRestaurants: [
                { name: "Wake & Bake Cafe", cuisine: "Crepes, Waffles & Coffee", rating: 4.4 },
                { name: "Cafe Sol", cuisine: "Mexican & Italian", rating: 4.3 },
                { name: "Ashiana & Goofa", cuisine: "Traditional Himachali & Indian", rating: 4.0 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "tamil-nadu",
          name: "Tamil Nadu",
          image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
          description: "A land of cultural heritage, ancient Dravidian temples, beautiful beaches, and serene hill stations like Ooty and Kodaikanal.",
          districts: [
            {
              id: "chennai",
              name: "Chennai",
              image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
              description: "The capital of Tamil Nadu, known for its rich history, cultural significance, and Marina Beach.",
              touristPlaces: [
                {
                  id: "marina-beach",
                  name: "Marina Beach",
                  image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
                  description: "Marina Beach is a natural urban beach in Chennai, along the Bay of Bengal. It is the longest natural urban beach in the country and one of the longest in the world.",
                  openingTime: "24 Hours",
                  closingTime: "24 Hours",
                  entryFee: "Free",
                  bestTimeToVisit: "November to February",
                  location: "Marina Beach Road, Triplicane, Chennai, Tamil Nadu - 600005",
                  mapsUrl: "https://maps.google.com/?q=Marina+Beach+Chennai",
                  rating: 4.4,
                  thingsToDo: [
                    "Walk along the shoreline",
                    "Enjoy local snacks like sundal and fish fry",
                    "Visit the Marina Lighthouse",
                    "Observe horse rides along the beach"
                  ],
                  travelTips: [
                    "Avoid swimming as undercurrents are very strong.",
                    "Visit in the evening for a cooler breeze and vibrant atmosphere.",
                    "Keep the beach clean and avoid littering."
                  ],
                  nearbyHotels: [
                    { name: "Taj Connemara", distance: "4.5 km", rating: 4.7 },
                    { name: "The Residency Towers", distance: "6.0 km", rating: 4.5 }
                  ],
                  nearbyRestaurants: [
                    { name: "Nair Mess", cuisine: "South Indian Seafood", rating: 4.3 },
                    { name: "Saravana Bhavan", cuisine: "Traditional South Indian Vegetarian", rating: 4.2 }
                  ]
                }
              ]
            },
            {
              id: "coimbatore",
              name: "Coimbatore",
              image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
              description: "The 'Manchester of South India', famous for textiles, manufacturing, and the nearby Marudhamalai Temple.",
              touristPlaces: [
                {
                  id: "adiyogi-shiva",
                  name: "Adiyogi Shiva Statue",
                  image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
                  description: "A 112-foot-tall steel statue of Shiva at the Isha Yoga Center, recognized by the Guinness World Records as the largest bust sculpture in the world.",
                  openingTime: "06:00 AM",
                  closingTime: "08:00 PM",
                  entryFee: "Free",
                  bestTimeToVisit: "September to March",
                  location: "Isha Yoga Center, Velliangiri Foothills, Coimbatore, Tamil Nadu - 641114",
                  mapsUrl: "https://maps.google.com/?q=Adiyogi+Shiva+Coimbatore",
                  rating: 4.8,
                  thingsToDo: [
                    "Meditate at the Dhyanalinga and Theerthakund",
                    "Attend the Adiyogi laser light show in the evening",
                    "Explore the beautiful Isha Yoga Center campus"
                  ],
                  travelTips: [
                    "Plan to stay until evening to witness the beautiful light show at 7:00 PM.",
                    "Dress modestly as it is a spiritual center.",
                    "Maintain silence within the meditation halls."
                  ],
                  nearbyHotels: [
                    { name: "Radisson Blu Coimbatore", distance: "28 km", rating: 4.6 },
                    { name: "Welcomhotel by ITC Hotels", distance: "29 km", rating: 4.5 }
                  ],
                  nearbyRestaurants: [
                    { name: "Moondram Pirai", cuisine: "South Indian Traditional", rating: 4.3 }
                  ]
                }
              ]
            },
            {
              id: "madurai",
              name: "Madurai",
              image: "https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=800&q=80",
              description: "One of the oldest continuously inhabited cities in the world, renowned for the Meenakshi Amman Temple.",
              touristPlaces: [
                {
                  id: "meenakshi-temple",
                  name: "Meenakshi Amman Temple",
                  image: "https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=1200&q=80",
                  description: "A historic Hindu temple located on the southern bank of the Vaigai River, famous for its magnificent gopurams (gateway towers) covered in thousands of colorful stone sculptures.",
                  openingTime: "05:00 AM",
                  closingTime: "10:00 PM (Closed 12:30 PM - 04:00 PM)",
                  entryFee: "Free",
                  bestTimeToVisit: "October to March",
                  location: "Madurai Main, Madurai, Tamil Nadu - 625001",
                  mapsUrl: "https://maps.google.com/?q=Meenakshi+Amman+Temple+Madurai",
                  rating: 4.9,
                  thingsToDo: [
                    "Admire the architecture of the Hall of Thousand Pillars",
                    "Observe daily temple rituals and elephant blessings",
                    "Shop for traditional Madurai Sungudi sarees nearby"
                  ],
                  travelTips: [
                    "Cameras and mobile phones are strictly prohibited inside the temple premises.",
                    "Strict dress code is enforced (no shorts or sleeveless tops).",
                    "Hire a temple-approved guide to understand the intricate carvings."
                  ],
                  nearbyHotels: [
                    { name: "Heritage Madurai", distance: "4.2 km", rating: 4.7 },
                    { name: "Courtyard by Marriott Madurai", distance: "3.5 km", rating: 4.6 }
                  ],
                  nearbyRestaurants: [
                    { name: "Murugan Mess", cuisine: "Famous South Indian Non-Veg", rating: 4.4 },
                    { name: "Sri Sabareesh", cuisine: "Pure Vegetarian South Indian", rating: 4.3 }
                  ]
                }
              ]
            },
            {
              id: "salem",
              name: "Salem",
              image: "https://images.unsplash.com/photo-1601919051950-bb9f3ffb3fee?auto=format&fit=crop&w=800&q=80",
              description: "Known for steel production, textile industries, and the scenic Yercaud hill station nearby.",
              touristPlaces: [
                {
                  id: "yercaud-hills",
                  name: "Yercaud Lake and Boat House",
                  image: "https://images.unsplash.com/photo-1601919051950-bb9f3ffb3fee?auto=format&fit=crop&w=1200&q=80",
                  description: "A beautiful hill station in the Shevaroy Hills of the Eastern Ghats. The central lake is surrounded by gardens and pine forests, offering boating and cool mountain weather.",
                  openingTime: "09:00 AM",
                  closingTime: "05:30 PM",
                  entryFee: "Free (Boating charges apply: ₹150 - ₹320)",
                  bestTimeToVisit: "October to June",
                  location: "Yercaud, Salem District, Tamil Nadu - 636601",
                  mapsUrl: "https://maps.google.com/?q=Yercaud+Lake+Salem",
                  rating: 4.5,
                  thingsToDo: [
                    "Go boating in the Yercaud Lake",
                    "Visit the Lady's Seat viewpoint",
                    "Explore the local coffee plantations and spice gardens"
                  ],
                  travelTips: [
                    "Drive carefully on the hairpin bends while ascending the hills.",
                    "Carry a light sweater even during summer evenings.",
                    "Buy local eucalyptus oil and fresh pepper from spices shops."
                  ],
                  nearbyHotels: [
                    { name: "The Grand Palace Hotel & Spa", distance: "1.5 km", rating: 4.4 },
                    { name: "Sterling Yercaud", distance: "2.1 km", rating: 4.3 }
                  ],
                  nearbyRestaurants: [
                    { name: "The Brookside Resort Restaurant", cuisine: "Multi-cuisine", rating: 4.2 }
                  ]
                }
              ]
            },
            {
              id: "tiruchirappalli",
              name: "Tiruchirappalli",
              image: "https://images.unsplash.com/photo-1613681498186-53c802213790?auto=format&fit=crop&w=800&q=80",
              description: "An ancient city home to the spectacular Rockfort Temple and the massive Srirangam Temple.",
              touristPlaces: [
                {
                  id: "rockfort-temple",
                  name: "Trichy Rockfort Temple",
                  image: "https://images.unsplash.com/photo-1613681498186-53c802213790?auto=format&fit=crop&w=1200&q=80",
                  description: "A historic fort and temple complex constructed on a massive 83-meter-high ancient rock, offering stunning panoramic views of Trichy city and the Cauvery River.",
                  openingTime: "06:00 AM",
                  closingTime: "08:00 PM",
                  entryFee: "₹10 (Camera fee ₹20)",
                  bestTimeToVisit: "November to February",
                  location: "Chatram Bus Stand Area, Tiruchirappalli, Tamil Nadu - 620002",
                  mapsUrl: "https://maps.google.com/?q=Rockfort+Temple+Trichy",
                  rating: 4.7,
                  thingsToDo: [
                    "Climb 417 stone steps to reach Ucchi Pillayar Temple",
                    "Enjoy a sunset view of the entire city from the summit",
                    "Explore the ancient cave temples cut into the rock face"
                  ],
                  travelTips: [
                    "The climb can be strenuous; take breaks and stay hydrated.",
                    "Best climbed during early morning or late evening to avoid hot stone steps.",
                    "Special support handles are provided for elderly climbers."
                  ],
                  nearbyHotels: [
                    { name: "SRM Hotel Trichy", distance: "4.8 km", rating: 4.4 },
                    { name: "Breeze Residency", distance: "3.2 km", rating: 4.1 }
                  ],
                  nearbyRestaurants: [
                    { name: "Diwans Restaurant", cuisine: "Mughlai & Biryani", rating: 4.2 },
                    { name: "Vasantha Bhavan", cuisine: "Vegetarian South Indian", rating: 4.3 }
                  ]
                }
              ]
            },
            {
              id: "tirunelveli",
              name: "Tirunelveli",
              image: "https://images.unsplash.com/photo-1543731068-7e0f5beff43a?auto=format&fit=crop&w=800&q=80",
              description: "Famous for the Nellaiappar Temple, its iconic Halwa, and the scenic Courtallam waterfalls nearby.",
              touristPlaces: [
                {
                  id: "nellaiappar-temple",
                  name: "Nellaiappar Temple",
                  image: "https://images.unsplash.com/photo-1543731068-7e0f5beff43a?auto=format&fit=crop&w=1200&q=80",
                  description: "A massive twin temple dedicated to Shiva and Parvati, representing magnificent Pandyan architecture. Known for its musical pillars and the exquisite golden lily tank.",
                  openingTime: "06:00 AM",
                  closingTime: "09:00 PM (Closed 12:30 PM - 04:30 PM)",
                  entryFee: "Free",
                  bestTimeToVisit: "October to March",
                  location: "Tirunelveli Town, Tirunelveli, Tamil Nadu - 627006",
                  mapsUrl: "https://maps.google.com/?q=Nellaiappar+Temple+Tirunelveli",
                  rating: 4.6,
                  thingsToDo: [
                    "Gently tap the musical pillars to hear musical notes",
                    "Observe the beautiful sculptures in the thousand-pillar hall",
                    "Buy famous Tirunelveli Halwa from traditional shops nearby"
                  ],
                  travelTips: [
                    "Maintain the sanctity of the temple; dress appropriately.",
                    "Visit during the annual Car Festival (Aani Car Festival) for a vibrant cultural experience."
                  ],
                  nearbyHotels: [
                    { name: "Hotel Apple Tree", distance: "3.0 km", rating: 4.3 },
                    { name: "Hotel Sree Annamalaiyar Park", distance: "2.5 km", rating: 4.2 }
                  ],
                  nearbyRestaurants: [
                    { name: "Iruttukadai Halwa", cuisine: "Sweets & Desserts", rating: 4.7 },
                    { name: "Hotel Jayaram", cuisine: "South Indian Vegetarian", rating: 4.1 }
                  ]
                }
              ]
            },
            {
              id: "kanyakumari",
              name: "Kanyakumari",
              image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
              description: "The southern tip of mainland India, famous for spectacular sunrises/sunsets and the Vivekananda Rock Memorial.",
              touristPlaces: [
                {
                  id: "vivekananda-memorial",
                  name: "Vivekananda Rock Memorial",
                  image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80",
                  description: "An iconic monument situated on a small rocky island off the coast of Kanyakumari, where Swami Vivekananda is believed to have attained enlightenment.",
                  openingTime: "08:00 AM",
                  closingTime: "04:00 PM",
                  entryFee: "₹20 (Ferry ticket: ₹50 - ₹150)",
                  bestTimeToVisit: "October to March",
                  location: "Kanyakumari Coast, Tamil Nadu - 629002",
                  mapsUrl: "https://maps.google.com/?q=Vivekananda+Rock+Memorial+Kanyakumari",
                  rating: 4.8,
                  thingsToDo: [
                    "Take a ferry ride to the rock memorial",
                    "Meditate in the quiet Dhyana Mandapam inside the monument",
                    "View the neighboring grand Thiruvalluvar Statue"
                  ],
                  travelTips: [
                    "Ferry queues can be very long; arrive early in the morning.",
                    "Wear socks as walking barefoot on the sunny rock can burn your feet.",
                    "Life jackets are mandatory and provided on the ferry."
                  ],
                  nearbyHotels: [
                    { name: "Hotel Singaar International", distance: "1.2 km", rating: 4.2 },
                    { name: "Sea View Hotel", distance: "0.5 km", rating: 4.4 }
                  ],
                  nearbyRestaurants: [
                    { name: "The Ocean Restaurant", cuisine: "Seafood & Multi-cuisine", rating: 4.3 }
                  ]
                }
              ]
            },
            {
              id: "erode",
              name: "Erode",
              image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
              description: "Famous for turmeric cultivation, textiles, and the historic Bhavani Sangameshwarar temple.",
              touristPlaces: [
                {
                  id: "kodiveri-dam",
                  name: "Kodiveri Dam and Waterfalls",
                  image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
                  description: "A historic check dam built across the Bhavani River, featuring a beautiful cascading waterfall that is highly popular for bathing and coracle boat rides.",
                  openingTime: "08:00 AM",
                  closingTime: "06:00 PM",
                  entryFee: "₹5",
                  bestTimeToVisit: "August to January",
                  location: "Gobichettipalayam Taluk, Erode District, Tamil Nadu - 638454",
                  mapsUrl: "https://maps.google.com/?q=Kodiveri+Dam+Erode",
                  rating: 4.3,
                  thingsToDo: [
                    "Bathe under the gentle cascading waterfalls",
                    "Take a traditional coracle ride in the river",
                    "Try fresh fried river fish sold by local vendors"
                  ],
                  travelTips: [
                    "Carry an extra set of clothes if you plan to bathe.",
                    "Use caution as rocks near the water can be highly slippery.",
                    "Visit during weekdays as weekends can get extremely crowded."
                  ],
                  nearbyHotels: [
                    { name: "Hotel Radhaa Prasad", distance: "12 km", rating: 4.1 }
                  ],
                  nearbyRestaurants: [
                    { name: "local fish stalls", cuisine: "Crispy Fried Fresh Fish", rating: 4.5 }
                  ]
                }
              ]
            },
            {
              id: "thanjavur",
              name: "Thanjavur",
              image: "https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=800&q=80",
              description: "The cultural capital of the Chola empire, home to the magnificent Brihadeeswara Temple (Big Temple).",
              touristPlaces: [
                {
                  id: "brihadeeswara-temple",
                  name: "Brihadeeswara Temple (Big Temple)",
                  image: "https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=1200&q=80",
                  description: "A UNESCO World Heritage Site, this 1000-year-old temple built by Raja Raja Chola I is an architectural marvel. Its massive vimana (temple tower) is built entirely of granite, and the shadow of the vimana never falls on the ground at noon.",
                  openingTime: "06:00 AM",
                  closingTime: "08:30 PM (Closed 12:30 PM - 04:00 PM)",
                  entryFee: "Free",
                  bestTimeToVisit: "October to March",
                  location: "Membalam, Thanjavur, Tamil Nadu - 613007",
                  mapsUrl: "https://maps.google.com/?q=Brihadeeswara+Temple+Thanjavur",
                  rating: 4.9,
                  thingsToDo: [
                    "Marvel at the massive monolithic Nandi statue",
                    "Explore the ancient frescoes and Tamil inscriptions on the walls",
                    "Buy traditional handmade Thanjavur dancing dolls nearby"
                  ],
                  travelTips: [
                    "Wear socks to walk on the stone pathways during sunny hours.",
                    "Guide services are recommended to understand Chola engineering details.",
                    "Visit during sunset when the temple granite turns a beautiful golden hue."
                  ],
                  nearbyHotels: [
                    { name: "Svatma Thanjavur", distance: "2.1 km", rating: 4.8 },
                    { name: "Sangam Hotel Thanjavur", distance: "1.8 km", rating: 4.4 }
                  ],
                  nearbyRestaurants: [
                    { name: "Thevar's Biryani", cuisine: "Local Specialty", rating: 4.3 },
                    { name: "Adyar Ananda Bhavan", cuisine: "Pure Veg South Indian", rating: 4.2 }
                  ]
                }
              ]
            },
            {
              id: "nilgiris",
              name: "Nilgiris (Ooty)",
              image: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=800&q=80",
              description: "The 'Queen of Hill Stations', famous for its tea estates, lakes, botanical gardens, and the Nilgiri Mountain Railway.",
              touristPlaces: [
                {
                  id: "ooty-botanical-gardens",
                  name: "Government Botanical Gardens",
                  image: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=1200&q=80",
                  description: "A beautifully manicured garden laid out in 1848, home to thousands of species of exotic plants, trees, and a fossilized tree trunk estimated to be 20 million years old.",
                  openingTime: "07:00 AM",
                  closingTime: "06:30 PM",
                  entryFee: "₹30 for Adults, ₹15 for Children",
                  bestTimeToVisit: "April to June & September to November",
                  location: "Vannarapettai, Ooty, Nilgiris District, Tamil Nadu - 643001",
                  mapsUrl: "https://maps.google.com/?q=Ooty+Botanical+Gardens",
                  rating: 4.7,
                  thingsToDo: [
                    "Walk along the terraced lawns and view exotic flowers",
                    "Take photos next to the fossil tree trunk",
                    "Visit the glasshouse to see rare ferns and orchids"
                  ],
                  travelTips: [
                    "Carry an umbrella or rain poncho as weather in the hills can change quickly.",
                    "Visit during May to experience the famous annual flower show.",
                    "Keep your tickets safe as they are checked at multiple exit points."
                  ],
                  nearbyHotels: [
                    { name: "Savoy - IHCL SeleQtions", distance: "2.5 km", rating: 4.7 },
                    { name: "Sherlock Hotel Ooty", distance: "3.2 km", rating: 4.4 }
                  ],
                  nearbyRestaurants: [
                    { name: "Place to Bee", cuisine: "Italian & Organic Cafe", rating: 4.4 },
                    { name: "Shinkows", cuisine: "Legendary Chinese", rating: 4.3 }
                  ]
                }
              ]
            },
            {
              id: "vellore",
              name: "Vellore",
              image: "https://images.unsplash.com/photo-1613681498186-53c802213790?auto=format&fit=crop&w=800&q=80",
              description: "Famous for the golden Sripuram Golden Temple and the historic 16th-century Vellore Fort.",
              touristPlaces: [
                {
                  id: "vellore-fort",
                  name: "Vellore Fort and Jalakandeswarar Temple",
                  image: "https://images.unsplash.com/photo-1613681498186-53c802213790?auto=format&fit=crop&w=1200&q=80",
                  description: "A magnificent 16th-century military fort surrounded by a wide wet moat. Inside the fort is the Jalakandeswarar Temple, renowned for its exquisitely carved stone pillars and rich history.",
                  openingTime: "08:00 AM",
                  closingTime: "06:00 PM (Temple open 06:30 AM - 08:30 PM)",
                  entryFee: "₹5 (Fort is free, archaeological museum fee applies)",
                  bestTimeToVisit: "October to March",
                  location: "Vellore Fort, Balaji Nagar, Vellore, Tamil Nadu - 632004",
                  mapsUrl: "https://maps.google.com/?q=Vellore+Fort+Vellore",
                  rating: 4.5,
                  thingsToDo: [
                    "Walk along the massive ramparts of the fort",
                    "Admire the stone carvings inside Jalakandeswarar Temple",
                    "Visit the Government Archaeological Museum inside the fort"
                  ],
                  travelTips: [
                    "Allow at least 2-3 hours to explore the temple, ramparts, and museum.",
                    "Wear sun hats as there is minimal tree shade along the ramparts.",
                    "Do not litter the historic site."
                  ],
                  nearbyHotels: [
                    { name: "Fortune Park Vellore", distance: "4.0 km", rating: 4.3 },
                    { name: "Regency Sameera by GRT Hotels", distance: "2.1 km", rating: 4.2 }
                  ],
                  nearbyRestaurants: [
                    { name: "Hundreds Heritage", cuisine: "Multi-cuisine", rating: 4.1 },
                    { name: "Saravana Bhavan", cuisine: "South Indian Vegetarian", rating: 4.0 }
                  ]
                }
              ]
            }
          ]
        }
  ]
};

// Expose data globally
window.indiaData = indiaData;
