import os
import django

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from heritage.models import Destination

def seed():
    destinations = [
        {
            "name": "Brihadeeswarar Temple",
            "description": "Also known as the Big Temple, this is a monumental Chola Hindu temple dedicated to Lord Shiva in Thanjavur, Tamil Nadu. It is one of the largest South Indian temples and an exemplary masterpiece of fully realized Dravidian architecture.",
            "history": "Built by Rajaraja Chola I between 1003 and 1010 AD, the temple turned 1,000 years old in 2010. It stands as a testament to the Chola empire's wealth, artistic genius, and engineering prowess.",
            "architecture": "Constructed using over 130,000 tons of granite, this temple features a 216-foot high Vimana (temple tower). The Kumbam (apex dome) is carved from a single massive granite stone weighing about 80 tons, transported to the top via an engineered ramp system.",
            "entry_fee": 0.00,
            "timings": "6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM",
            "best_season": "October to March",
            "latitude": 10.7828,
            "longitude": 79.1318,
            "image_url": "https://images.unsplash.com/photo-1600100397608-f010e4fa0b87?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Thanjavur Royal Palace, Saraswathi Mahal Library, Gangaikonda Cholapuram Temple",
            "photography_tips": "Capture the entire monument from the main lawn during golden hour (5:30 PM). Shoot details of the giant Nandi monolith facing the entrance shrine. Use a wide-angle lens for the Vimana tower."
        },
        {
            "name": "Meenakshi Amman Temple",
            "description": "Located on the southern bank of the Vaigai River in Madurai, this historic Hindu temple is dedicated to Meenakshi (a form of Parvati) and Sundareswarar (Shiva). It forms the heart and lifeline of the 2,500-year-old city of Madurai.",
            "history": "Though the site has ancient origins dating back to the Sangam era, the current structure was largely rebuilt and expanded between the 14th and 17th centuries by the Madurai Nayaks, following pillages by Malik Kafur.",
            "architecture": "The temple features 14 majestic Gopurams (gateway towers), with the southern tower being the tallest at 170 feet. The complex is famous for its 'Hall of 1000 Pillars' (which actually has 985 finely sculpted pillars), the Golden Lotus Tank, and life-size stone carvings.",
            "entry_fee": 50.00,
            "timings": "5:00 AM - 12:30 PM, 4:00 PM - 10:00 PM",
            "best_season": "October to March",
            "latitude": 9.9195,
            "longitude": 78.1193,
            "image_url": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Thirumalai Nayakkar Mahal, Gandhi Memorial Museum, Alagar Koyil",
            "photography_tips": "Camera equipment is not allowed inside the main sanctum. Capture the towering exterior Gopurams from the surrounding streets in the early morning light. Shoot reflection shots from the Golden Lotus Tank."
        },
        {
            "name": "Shore Temple",
            "description": "A structural temple overlooking the Bay of Bengal in Mamallapuram. It is one of the oldest structural stone temples in South India and part of the Group of Monuments at Mahabalipuram, a UNESCO World Heritage Site.",
            "history": "Built by the Pallava Dynasty King Narasimhavarman II (Rajasimha) in the early 8th century AD, it was an active port during the Pallava reign. Legend says it was one of Seven Pagodas that stood on the coast.",
            "architecture": "It consists of three shrines—two dedicated to Lord Shiva and one to Lord Vishnu. Constructed of carved granite blocks, its tiered pyramid-like shrines are designed to catch the first rays of the rising sun.",
            "entry_fee": 40.00,
            "timings": "6:00 AM - 6:00 PM",
            "best_season": "November to February",
            "latitude": 12.6160,
            "longitude": 80.1983,
            "image_url": "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Five Rathas, Arjuna's Penance, Krishna's Butterball, Mahabalipuram Beach",
            "photography_tips": "Sunrise is the absolute best time for a glowing silhouette of the temple towers with the sea in the background. Frame the structures through the stone-sculpted bulls lining the boundary walls."
        },
        {
            "name": "Vivekananda Rock Memorial",
            "description": "A popular tourist monument in Vavathurai, Kanyakumari, located at the southernmost tip of peninsular India. It stands on one of two rocks situated about 500 meters off the mainland coast where three seas merge.",
            "history": "Built in 1970 in honor of Swami Vivekananda, who is said to have attained enlightenment on this rock after three days of deep meditation in December 1892.",
            "architecture": "The design blends various architectural styles of India, featuring the Vivekananda Mandapam (resembling Bengal temple style) and Shripada Mandapam (classic Dravidian style built over the sacred footprint of Goddess Kanya).",
            "entry_fee": 50.00,
            "timings": "8:00 AM - 4:00 PM (Ferry hours)",
            "best_season": "October to March",
            "latitude": 8.0779,
            "longitude": 77.5552,
            "image_url": "https://images.unsplash.com/photo-1596117565868-b7c196a66639?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Thiruvalluvar Statue, Kanyakumari Beach, Kanyakumari Temple, Sunset View Point",
            "photography_tips": "Take a long-exposure shot from the shore at sunset to capture the memorial standing alone in the soft ocean mist. During the ferry ride, keep your shutter speed high to avoid boat vibration blur."
        },
        {
            "name": "Ranganathaswamy Temple",
            "description": "Located in Srirangam, Tiruchirappalli, this is a premier temple dedicated to Ranganatha (a reclining form of Lord Vishnu). It is the largest functioning Hindu temple complex in the world.",
            "history": "Mentioned in Sangam literature, the temple has been patronized by Cholas, Pandyas, Hoysalas, and Vijayanagara monarchs. It stood at the center of defense during historical invasions.",
            "architecture": "Spanning 156 acres, the temple has 7 concentric enclosures (prakarams) and 21 grand gopurams. The main Rajagopuram stands at an impressive 237 feet, dominating the skyline.",
            "entry_fee": 50.00,
            "timings": "6:00 AM - 9:00 PM",
            "best_season": "November to February",
            "latitude": 10.8624,
            "longitude": 78.6897,
            "image_url": "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Jambukeswarar Temple, Rockfort Temple, Kallanai Dam (Grand Anicut)",
            "photography_tips": "Use a wide lens at the outer boundary to fit the giant Rajagopuram. Photograph the Sesharayar Mandapam's pillars featuring detailed carving of soldiers fighting on rearing horses."
        },
        {
            "name": "Gangaikonda Cholapuram Temple",
            "description": "Built as the feminine counterpart to the Thanjavur Big Temple, this architectural wonder resides in Ariyalur district. It was established as the capital city of the Chola Empire by Rajendra Chola I.",
            "history": "Rajendra Chola I (son of Rajaraja I) founded the city and temple around 1035 AD to commemorate his victorious military expedition to the Ganges River.",
            "architecture": "The temple features a 180-foot high Vimana tower. Unlike Thanjavur's straight Vimana, this tower has a beautiful concave curve, giving it a softer silhouette. It contains exquisite sculptures of Saraswati, Shiva, and Durga.",
            "entry_fee": 0.00,
            "timings": "6:00 AM - 8:00 PM",
            "best_season": "October to March",
            "latitude": 11.2066,
            "longitude": 79.4479,
            "image_url": "https://images.unsplash.com/photo-1600100397608-f010e4fa0b87?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Darasuram Airavatesvara Temple, Thanjavur, Lower Anaicut",
            "photography_tips": "Photograph the massive monolithic Nandi bull in the front courtyard. The well-maintained surrounding green lawns offer a great foreground contrast against the stone architecture under clear skies."
        },
        {
            "name": "Airavatesvara Temple",
            "description": "Located in Darasuram near Kumbakonam, this is a Dravidian architecture Hindu temple dedicated to Lord Shiva. It is part of the Great Living Chola Temples UNESCO World Heritage site.",
            "history": "Built by Chola Emperor Rajaraja II in the 12th century AD, the temple's name references Airavata, the white elephant of Indra, who worshipped Shiva here to regain his clean white color.",
            "architecture": "The temple's design simulates a chariot drawn by elephants and horses, sculpted in granite. It has musical steps carved out of stone that produce different musical notes when stepped on.",
            "entry_fee": 0.00,
            "timings": "6:00 AM - 8:30 PM",
            "best_season": "November to February",
            "latitude": 10.9479,
            "longitude": 79.3563,
            "image_url": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Kumbakonam Temples, Swamimalai Murugan Temple, Gangaikonda Cholapuram",
            "photography_tips": "Capture the chariot-like structure of the mandapam with its stone wheels. Close-up photos of the detailed wall carvings of dancers and mythological scenes look excellent in indirect morning light."
        },
        {
            "name": "Ramanathaswamy Temple",
            "description": "Located on Rameswaram Island, this famous Shiva temple is highly revered. It is one of the twelve Jyotirlinga shrines and holds a significant place in the Char Dham pilgrimage.",
            "history": "Deeply linked to the epic Ramayana, it is believed that Lord Rama built and prayed to the Shiva Lingam here to seek absolution for sins committed during the war against Ravana.",
            "architecture": "The temple has the longest corridor of all Hindu temples in the world. The outer corridor is lined with about 1,212 massive pillars carved with intricate designs, painted in vibrant traditional colors.",
            "entry_fee": 0.00,
            "timings": "5:00 AM - 1:00 PM, 3:00 PM - 9:00 PM",
            "best_season": "October to April",
            "latitude": 9.2881,
            "longitude": 79.3174,
            "image_url": "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Dhanushkodi Ghost Town, Pamban Bridge, Agnitheertham, APJ Abdul Kalam Memorial",
            "photography_tips": "A central perspective shot down the endless pillared corridors is a must-have. Keep your camera level to emphasize the symmetry of the decorated ceiling and columns."
        },
        {
            "name": "Gingee Fort",
            "description": "One of the surviving forts in Tamil Nadu, located in Villupuram District. Famously dubbed by Shivaji as the 'most impregnable fortress in India' and called the 'Troy of the East' by the British.",
            "history": "Originally built by the Chola dynasty in the 9th century, it was significantly reinforced by the Vijayanagara Empire, Nayaks, Marathas, Mughals, and finally the French and British.",
            "architecture": "The fort complex spans three hills (Rajagiri, Krishnagiri, and Chandrayandurg), interconnected by massive walls. Rajagiri contains the main citadel, a 7-story Kalyan Mahal, granaries, and temples.",
            "entry_fee": 25.00,
            "timings": "9:00 AM - 5:30 PM",
            "best_season": "September to February",
            "latitude": 12.2501,
            "longitude": 79.4184,
            "image_url": "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Tiruvannamalai Annamalaiyar Temple, Sathanur Dam",
            "photography_tips": "Requires a moderately challenging climb. Carry a lightweight setup. Capture the scenic view of the valley and watchtowers winding along the mountain ridge from Rajagiri summit."
        },
        {
            "name": "Thirumalai Nayakkar Mahal",
            "description": "A classic 17th-century palace built by King Thirumalai Nayak of the Madurai Nayak dynasty. It represents a beautiful synthesis of Italian, Rajput, and Dravidian architectural styles.",
            "history": "Constructed in 1636 as the royal residence of King Thirumalai Nayak. Only a quarter of the original palace complex remains today, as parts were demolished by his grandson.",
            "architecture": "The palace is famous for its giant circular white pillars, measuring over 80 feet tall and 15 feet in circumference. The central courtyard features massive arches decorated with detailed stucco artwork.",
            "entry_fee": 50.00,
            "timings": "9:00 AM - 5:00 PM (Light show at 6:45 PM)",
            "best_season": "October to March",
            "latitude": 9.9149,
            "longitude": 78.1235,
            "image_url": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Madurai Meenakshi Temple, Vandiyur Mariamman Teppakulam",
            "photography_tips": "Wide-angle shots from the center of the courtyard highlight the scale of the surrounding arches and columns. Stay for the evening sound and light show to photograph the pillars lit in warm hues."
        },
        {
            "name": "Padmanabhapuram Palace",
            "description": "An extraordinary wooden palace located in Kanyakumari district, owned and maintained by the State of Kerala. It is constructed entirely of wood in the traditional Kerala architectural style.",
            "history": "Built around 1601 AD by Iravi Varma Kulasekhara Perumal of the Travancore Kingdom, it served as the kingdom's capital until it was relocated to Thiruvananthapuram in 1795.",
            "architecture": "Features detailed wood carvings on ceilings, columns, and windows. Notable structures include the King's Council Chamber (Mantrasala) with polished black floors made of charcoal and egg whites, and the four-story main palace.",
            "entry_fee": 35.00,
            "timings": "9:00 AM - 1:00 PM, 2:00 PM - 4:30 PM (Closed on Mondays)",
            "best_season": "October to March",
            "latitude": 8.2504,
            "longitude": 77.3275,
            "image_url": "https://images.unsplash.com/photo-1596117565868-b7c196a66639?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Thiruparrapu Waterfalls, Mathur Aqueduct, Vivekananda Rock Memorial",
            "photography_tips": "Photograph the wooden window screens creating detailed shadow patterns on the ancient floors. Focus on details of the wooden ceilings in the Durbar Hall."
        },
        {
            "name": "Rockfort Temple",
            "description": "A historic fortress and temple complex built on a 272-foot high massive rock in Trichy. It dominates the landscape and contains two rock-cut shrines dedicated to Lord Ganesha and Lord Shiva.",
            "history": "The rock is estimated to be over a billion years old. The temples within were cut by the Pallavas in the late 6th century, and the fort fortifications were completed by the Vijayanagara Empire and Nayaks.",
            "architecture": "Accessible via a steep climb of 437 stone steps. The Ucchi Pillayar Temple stands at the peak, while the Thayumanaswamy Temple is carved halfway up. Fine stone-cut pillars and rock caves line the route.",
            "entry_fee": 20.00,
            "timings": "5:00 AM - 12:00 PM, 4:00 PM - 8:00 PM",
            "best_season": "November to February",
            "latitude": 10.8282,
            "longitude": 78.6968,
            "image_url": "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Srirangam Ranganathaswamy Temple, Jambukeswarar Temple, St. Joseph's Church",
            "photography_tips": "Capture the iconic view of the entire rock fort reflecting in the nearby Teppakulam tank. From the summit, use a zoom lens to capture Srirangam temple towers rising above the distant trees."
        },
        {
            "name": "Vellore Fort",
            "description": "A large 16th-century fort situated in the heart of Vellore city. It is constructed of granite stones and surrounded by a wide moat, famously holding the Jalakanteswarar Temple inside.",
            "history": "Built by Chinna Bommi Nayaka of the Vijayanagara Empire in 1566 AD. The fort was a major center for the Vellore Mutiny of 1806, the first significant rebellion against British rule in India.",
            "architecture": "The fort features massive double walls with solid bastions and a broad water moat. Its main entrance features detailed carvings. Inside stands the historic temple, a church, and a mosque.",
            "entry_fee": 15.00,
            "timings": "8:00 AM - 6:00 PM",
            "best_season": "October to March",
            "latitude": 12.9238,
            "longitude": 79.1301,
            "image_url": "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Golden Temple Sripuram, Jalakanteswarar Temple, Science Park",
            "photography_tips": "Shoot reflection shots of the main fort walls in the surrounding moat. Frame your shots using the wide green lawns inside the fort complex to add color depth."
        },
        {
            "name": "Chidambaram Natarajar Temple",
            "description": "An ancient temple dedicated to Lord Shiva in his form as Nataraja, the Cosmic Dancer. It is one of the five Pancha Bhoota Stalams, representing Akasha (Aether/Sky).",
            "history": "Dates back to the 10th century under Chola patronage. The temple's wall reliefs show the 108 Karana dance postures of Bharatanatyam, forming the foundation of Indian classical dance.",
            "architecture": "The temple has nine gateways and towers covered in multi-colored stone carvings. The Kanaka Sabha (golden hall) is roofed with gold tiles, supported by wooden pillars representing the human respiratory cycle.",
            "entry_fee": 0.00,
            "timings": "6:00 AM - 12:00 PM, 5:00 PM - 10:00 PM",
            "best_season": "October to March",
            "latitude": 11.3993,
            "longitude": 79.6933,
            "image_url": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Pichavaram Mangrove Forests, Vaitheeswaran Koil",
            "photography_tips": "Capture the towering Gopurams reflecting in the Sivaganga water tank inside the complex. Keep your camera stable during the evening rituals to capture the motion of lamps and crowds."
        },
        {
            "name": "Kanchi Kailasanathar Temple",
            "description": "The oldest structural temple in Kanchipuram, dedicated to Lord Shiva. It is built in the Pallava style and is famous for its intricate sand-stone carvings.",
            "history": "Constructed between 685 and 705 AD by the Pallava King Rajasimha. It served as the inspiration for the Kailash Temple at Ellora and the Virupaksha Temple at Pattadakal.",
            "architecture": "Made of sandstone rather than granite, which allowed the artists to sculpt highly detailed reliefs of Shiva in various dance forms. It is surrounded by 58 small sub-shrines lining the courtyard.",
            "entry_fee": 0.00,
            "timings": "6:00 AM - 12:00 PM, 4:00 PM - 8:00 PM",
            "best_season": "October to March",
            "latitude": 12.8422,
            "longitude": 79.6898,
            "image_url": "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Ekambareswarar Temple, Varadharaja Perumal Temple, Kanchi Kamakshi Temple",
            "photography_tips": "The soft sandstone carvings show beautiful details in warm morning sun. Use a prime lens to capture close-up details of the stone lions and miniature shrine facades lining the perimeter."
        },
        {
            "name": "Pancha Rathas",
            "description": "A monument complex at Mahabalipuram consisting of five monolithic rock-cut temples, carved out of single pieces of pink granite. It is a UNESCO World Heritage Site.",
            "history": "Dating from the late 7th century, they were carved during the reign of King Mahendravarman I and his son Narasimhavarman I of the Pallava dynasty.",
            "architecture": "Each of the five monuments resembles a chariot (ratha). They are named after the Pandavas (Dharmaraja, Bhima, Arjuna, Nakula-Sahadeva) and their wife Draupadi. A life-size stone elephant stands nearby.",
            "entry_fee": 40.00,
            "timings": "6:00 AM - 6:00 PM",
            "best_season": "November to February",
            "latitude": 12.6110,
            "longitude": 80.1925,
            "image_url": "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Shore Temple, Arjuna's Penance, Krishna's Butterball",
            "photography_tips": "Shoot from a low angle next to the giant monolithic stone elephant to frame the Arjuna and Draupadi Rathas behind it. Golden hour provides rich red tones on the granite rocks."
        },
        {
            "name": "Thiruvalluvar Statue",
            "description": "A 133-foot tall stone sculpture of the ancient Tamil poet and philosopher Thiruvalluvar, who authored the Tirukkural. It stands on a small island next to Vivekananda Rock in Kanyakumari.",
            "history": "Designed by Indian sculptor V. Ganapati Sthapati, the statue was inaugurated on January 1, 2000. Its height of 133 feet represents the 133 chapters of the Tirukkural.",
            "architecture": "Constructed using granite blocks, the statue weighs 7,000 tons. The pedestal is decorated with carvings of elephants and historic symbols. The statue is built to withstand high winds and earthquakes.",
            "entry_fee": 50.00,
            "timings": "8:00 AM - 4:00 PM (Ferry hours)",
            "best_season": "October to March",
            "latitude": 8.0781,
            "longitude": 77.5557,
            "image_url": "https://images.unsplash.com/photo-1596117565868-b7c196a66639?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Vivekananda Rock Memorial, Kanyakumari Beach, Gandhi Memorial Mandapam",
            "photography_tips": "Photograph the statue from Kanyakumari Beach during sunrise for a stunning silhouette. You can also get a close-up angle looking up from the base pedestal on the island."
        },
        {
            "name": "Adi Kumbeswarar Temple",
            "description": "A prominent Hindu temple dedicated to Lord Shiva, located in the temple town of Kumbakonam, Tamil Nadu. It is the oldest Shaivite temple in the region and host of the Mahamaham festival.",
            "history": "Built during the Vijayanagara era (16th century AD) by the Nayak rulers, though the inner shrines date back to Chola times. The temple holds mythological ties to the origin of the universe.",
            "architecture": "Features a 128-foot tall Rajagopuram with nine tiers, and a long pillared hall (Narthana Mandapam) carved with detailed sculptures of the zodiac signs and musical columns.",
            "entry_fee": 0.00,
            "timings": "6:00 AM - 12:30 PM, 4:00 PM - 9:30 PM",
            "best_season": "November to February",
            "latitude": 10.9592,
            "longitude": 79.3734,
            "image_url": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Mahamaham Tank, Sarangapani Temple, Airavatesvara Temple",
            "photography_tips": "Photograph the giant colorful Rajagopuram from the approach street. Inside the Narthana Mandapam, shoot the row of pillars highlighting the ancient granite carvings."
        },
        {
            "name": "Srivilliputhur Andal Temple",
            "description": "A historic temple dedicated to Lord Vishnu and Andal, located in Srivilliputhur. The temple tower is the official symbol of the Government of Tamil Nadu.",
            "history": "Believed to have been constructed by King Srivilli in the 8th century, with major expansions by the Pandyan kings and the Madurai Nayaks. It is the birthplace of Andal, one of the 12 Alvars.",
            "architecture": "The temple has an impressive 11-tiered tower (Rajagopuram) standing at 192 feet tall, built of brick and mortar. The complex houses Andal's flower garden and a giant temple chariot.",
            "entry_fee": 0.00,
            "timings": "6:00 AM - 1:00 PM, 4:00 PM - 9:00 PM",
            "best_season": "October to March",
            "latitude": 9.5085,
            "longitude": 77.6322,
            "image_url": "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Shenbaga Thoppu Grizzled Squirrel Sanctuary, Madurai",
            "photography_tips": "Photograph the main Rajagopuram tower in the morning light to highlight the colorful stucco figures. The temple chariot shed also provides an impressive architectural subject."
        },
        {
            "name": "Palani Murugan Temple",
            "description": "One of the most sacred shrines of Lord Murugan, located on the Palani Hills in Dindigul District. It is the most visited temple in Tamil Nadu.",
            "history": "The temple's idol is constructed of 'Navapashanam' (a unique amalgam of nine poisonous substances) formulated by the ancient siddha Bhogar.",
            "architecture": "Located on a hill accessed by climbing 689 steps, a winch system, or a rope car. The temple is built in the Chera style and offers panoramic views of the surrounding plains.",
            "entry_fee": 10.00,
            "timings": "6:00 AM - 9:00 PM",
            "best_season": "November to February",
            "latitude": 10.4468,
            "longitude": 77.5204,
            "image_url": "https://images.unsplash.com/photo-1596117565868-b7c196a66639?auto=format&fit=crop&w=800&q=80",
            "nearby_attractions": "Kodaikanal Hill Station, Varathamanathi Dam, Thirumoorthy Hills",
            "photography_tips": "Take scenic landscape photos of the hill temple from the foothills at sunrise. On the hill, capture the sweeping views of Dindigul plains during golden hour."
        }
    ]

    print(f"Checking existing destination records...")
    for dest in destinations:
        obj, created = Destination.objects.get_or_create(
            name=dest["name"],
            defaults={
                "description": dest["description"],
                "history": dest["history"],
                "architecture": dest["architecture"],
                "entry_fee": dest["entry_fee"],
                "timings": dest["timings"],
                "best_season": dest["best_season"],
                "latitude": dest["latitude"],
                "longitude": dest["longitude"],
                "image_url": dest["image_url"],
                "nearby_attractions": dest["nearby_attractions"],
                "photography_tips": dest["photography_tips"]
            }
        )
        if created:
            print(f"Created destination: {obj.name}")
        else:
            print(f"Destination already exists: {obj.name}")
            # Update fields to be comprehensive
            obj.description = dest["description"]
            obj.history = dest["history"]
            obj.architecture = dest["architecture"]
            obj.entry_fee = dest["entry_fee"]
            obj.timings = dest["timings"]
            obj.best_season = dest["best_season"]
            obj.latitude = dest["latitude"]
            obj.longitude = dest["longitude"]
            obj.image_url = dest["image_url"]
            obj.nearby_attractions = dest["nearby_attractions"]
            obj.photography_tips = dest["photography_tips"]
            obj.save()

    print(f"Seeding completed. Total destinations: {Destination.objects.count()}")

if __name__ == '__main__':
    seed()
