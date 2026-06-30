from django.db import migrations

def seed_destinations(apps, schema_editor):
    Destination = apps.get_model('heritage', 'Destination')
    Destination.objects.bulk_create([
        Destination(
            name="Brihadeeswarar Temple",
            description="Also known as the Big Temple, this is a monumental Chola Hindu temple dedicated to Lord Shiva in Thanjavur, Tamil Nadu. It is one of the largest South Indian temples and an exemplary masterpiece of fully realized Dravidian architecture.",
            history="Built by Rajaraja Chola I between 1003 and 1010 AD, the temple turned 1,000 years old in 2010. It stands as a testament to the Chola empire's wealth, artistic genius, and engineering prowess.",
            architecture="Constructed using over 130,000 tons of granite, this temple features a 216-foot high Vimana (temple tower). The Kumbam (apex dome) is carved from a single massive granite stone weighing about 80 tons, transported to the top via an engineered ramp system.",
            entry_fee=0.00,
            timings="6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM",
            best_season="October to March",
            latitude=10.7828,
            longitude=79.1318,
            image_url="https://images.unsplash.com/photo-1600100397608-f010e4fa0b87?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Thanjavur Royal Palace, Saraswathi Mahal Library, Gangaikonda Cholapuram Temple",
            photography_tips="Capture the entire monument from the main lawn during golden hour (5:30 PM). Shoot details of the giant Nandi monolith facing the entrance shrine. Use a wide-angle lens for the Vimana tower."
        ),
        Destination(
            name="Meenakshi Amman Temple",
            description="Located on the southern bank of the Vaigai River in Madurai, this historic Hindu temple is dedicated to Meenakshi (a form of Parvati) and Sundareswarar (Shiva). It forms the heart and lifeline of the 2,500-year-old city of Madurai.",
            history="Though the site has ancient origins dating back to the Sangam era, the current structure was largely rebuilt and expanded between the 14th and 17th centuries by the Madurai Nayaks, following pillages by Malik Kafur.",
            architecture="The temple features 14 majestic Gopurams (gateway towers), with the southern tower being the tallest at 170 feet. The complex is famous for its 'Hall of 1000 Pillars' (which actually has 985 finely sculpted pillars), the Golden Lotus Tank, and life-size stone carvings.",
            entry_fee=50.00,
            timings="5:00 AM - 12:30 PM, 4:00 PM - 10:00 PM",
            best_season="October to March",
            latitude=9.9195,
            longitude=78.1193,
            image_url="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Thirumalai Nayakkar Mahal, Gandhi Memorial Museum, Alagar Koyil",
            photography_tips="Camera equipment is not allowed inside the main sanctum. Capture the towering exterior Gopurams from the surrounding streets in the early morning light. Shoot reflection shots from the Golden Lotus Tank."
        ),
        Destination(
            name="Shore Temple",
            description="A structural temple overlooking the Bay of Bengal in Mamallapuram. It is one of the oldest structural stone temples in South India and part of the Group of Monuments at Mahabalipuram, a UNESCO World Heritage Site.",
            history="Built by the Pallava Dynasty King Narasimhavarman II (Rajasimha) in the early 8th century AD, it was an active port during the Pallava reign. Legend says it was one of Seven Pagodas that stood on the coast.",
            architecture="It consists of three shrines—two dedicated to Lord Shiva and one to Lord Vishnu. Constructed of carved granite blocks, its tiered pyramid-like shrines are designed to catch the first rays of the rising sun.",
            entry_fee=40.00,
            timings="6:00 AM - 6:00 PM",
            best_season="November to February",
            latitude=12.6160,
            longitude=80.1983,
            image_url="https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Five Rathas, Arjuna's Penance, Krishna's Butterball, Mahabalipuram Beach",
            photography_tips="Sunrise is the absolute best time for a glowing silhouette of the temple towers with the sea in the background. Frame the structures through the stone-sculpted bulls lining the boundary walls."
        ),
        Destination(
            name="Vivekananda Rock Memorial",
            description="A popular tourist monument in Vavathurai, Kanyakumari, located at the southernmost tip of peninsular India. It stands on one of two rocks situated about 500 meters off the mainland coast where three seas merge.",
            history="Built in 1970 in honor of Swami Vivekananda, who is said to have attained enlightenment on this rock after three days of deep meditation in December 1892.",
            architecture="The design blends various architectural styles of India, featuring the Vivekananda Mandapam (resembling Bengal temple style) and Shripada Mandapam (classic Dravidian style built over the sacred footprint of Goddess Kanya).",
            entry_fee=50.00,
            timings="8:00 AM - 4:00 PM (Ferry hours)",
            best_season="October to March",
            latitude=8.0779,
            longitude=77.5552,
            image_url="https://images.unsplash.com/photo-1596117565868-b7c196a66639?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Thiruvalluvar Statue, Kanyakumari Beach, Kanyakumari Temple, Sunset View Point",
            photography_tips="Take a long-exposure shot from the shore at sunset to capture the memorial standing alone in the soft ocean mist. During the ferry ride, keep your shutter speed high to avoid boat vibration blur."
        ),
        Destination(
            name="Ranganathaswamy Temple",
            description="Located in Srirangam, Tiruchirappalli, this is a premier temple dedicated to Ranganatha (a reclining form of Lord Vishnu). It is the largest functioning Hindu temple complex in the world.",
            history="Mentioned in Sangam literature, the temple has been patronized by Cholas, Pandyas, Hoysalas, and Vijayanagara monarchs. It stood at the center of defense during historical invasions.",
            architecture="Spanning 156 acres, the temple has 7 concentric enclosures (prakarams) and 21 grand gopurams. The main Rajagopuram stands at an impressive 237 feet, dominating the skyline.",
            entry_fee=50.00,
            timings="6:00 AM - 9:00 PM",
            best_season="November to February",
            latitude=10.8624,
            longitude=78.6897,
            image_url="https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Jambukeswarar Temple, Rockfort Temple, Kallanai Dam (Grand Anicut)",
            photography_tips="Use a wide lens at the outer boundary to fit the giant Rajagopuram. Photograph the Sesharayar Mandapam's pillars featuring detailed carving of soldiers fighting on rearing horses."
        ),
        Destination(
            name="Gangaikonda Cholapuram Temple",
            description="Built as the feminine counterpart to the Thanjavur Big Temple, this architectural wonder resides in Ariyalur district. It was established as the capital city of the Chola Empire by Rajendra Chola I.",
            history="Rajendra Chola I (son of Rajaraja I) founded the city and temple around 1035 AD to commemorate his victorious military expedition to the Ganges River.",
            architecture="The temple features a 180-foot high Vimana tower. Unlike Thanjavur's straight Vimana, this tower has a beautiful concave curve, giving it a softer silhouette. It contains exquisite sculptures of Saraswati, Shiva, and Durga.",
            entry_fee=0.00,
            timings="6:00 AM - 8:00 PM",
            best_season="October to March",
            latitude=11.2066,
            longitude=79.4479,
            image_url="https://images.unsplash.com/photo-1600100397608-f010e4fa0b87?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Darasuram Airavatesvara Temple, Thanjavur, Lower Anaicut",
            photography_tips="Photograph the massive monolithic Nandi bull in the front courtyard. The well-maintained surrounding green lawns offer a great foreground contrast against the stone architecture under clear skies."
        ),
        Destination(
            name="Airavatesvara Temple",
            description="Located in Darasuram near Kumbakonam, this is a Dravidian architecture Hindu temple dedicated to Lord Shiva. It is part of the Great Living Chola Temples UNESCO World Heritage site.",
            history="Built by Chola Emperor Rajaraja II in the 12th century AD, the temple's name references Airavata, the white elephant of Indra, who worshipped Shiva here to regain his clean white color.",
            architecture="The temple's design simulates a chariot drawn by elephants and horses, sculpted in granite. It has musical steps carved out of stone that produce different musical notes when stepped on.",
            entry_fee=0.00,
            timings="6:00 AM - 8:30 PM",
            best_season="November to February",
            latitude=10.9479,
            longitude=79.3563,
            image_url="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Kumbakonam Temples, Swamimalai Murugan Temple, Gangaikonda Cholapuram",
            photography_tips="Capture the chariot-like structure of the mandapam with its stone wheels. Close-up photos of the detailed wall carvings of dancers and mythological scenes look excellent in indirect morning light."
        ),
        Destination(
            name="Ramanathaswamy Temple",
            description="Located on Rameswaram Island, this famous Shiva temple is highly revered. It is one of the twelve Jyotirlinga shrines and holds a significant place in the Char Dham pilgrimage.",
            history="Deeply linked to the epic Ramayana, it is believed that Lord Rama built and prayed to the Shiva Lingam here to seek absolution for sins committed during the war against Ravana.",
            architecture="The temple has the longest corridor of all Hindu temples in the world. The outer corridor is lined with about 1,212 massive pillars carved with intricate designs, painted in vibrant traditional colors.",
            entry_fee=0.00,
            timings="5:00 AM - 1:00 PM, 3:00 PM - 9:00 PM",
            best_season="October to April",
            latitude=9.2881,
            longitude=79.3174,
            image_url="https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Dhanushkodi Ghost Town, Pamban Bridge, Agnitheertham, APJ Abdul Kalam Memorial",
            photography_tips="A central perspective shot down the endless pillared corridors is a must-have. Keep your camera level to emphasize the symmetry of the decorated ceiling and columns."
        ),
        Destination(
            name="Gingee Fort",
            description="One of the surviving forts in Tamil Nadu, located in Villupuram District. Famously dubbed by Shivaji as the 'most impregnable fortress in India' and called the 'Troy of the East' by the British.",
            history="Originally built by the Chola dynasty in the 9th century, it was significantly reinforced by the Vijayanagara Empire, Nayaks, Marathas, Mughals, and finally the French and British.",
            architecture="The fort complex spans three hills (Rajagiri, Krishnagiri, and Chandrayandurg), interconnected by massive walls. Rajagiri contains the main citadel, a 7-story Kalyan Mahal, granaries, and temples.",
            entry_fee=25.00,
            timings="9:00 AM - 5:30 PM",
            best_season="September to February",
            latitude=12.2501,
            longitude=79.4184,
            image_url="https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Tiruvannamalai Annamalaiyar Temple, Sathanur Dam",
            photography_tips="Requires a moderately challenging climb. Carry a lightweight setup. Capture the scenic view of the valley and watchtowers winding along the mountain ridge from Rajagiri summit."
        ),
        Destination(
            name="Thirumalai Nayakkar Mahal",
            description="A classic 17th-century palace built by King Thirumalai Nayak of the Madurai Nayak dynasty. It represents a beautiful synthesis of Italian, Rajput, and Dravidian architectural styles.",
            history="Constructed in 1636 as the royal residence of King Thirumalai Nayak. Only a quarter of the original palace complex remains today, as parts were demolished by his grandson.",
            architecture="The palace is famous for its giant circular white pillars, measuring over 80 feet tall and 15 feet in circumference. The central courtyard features massive arches decorated with detailed stucco artwork.",
            entry_fee=50.00,
            timings="9:00 AM - 5:00 PM (Light show at 6:45 PM)",
            best_season="October to March",
            latitude=9.9149,
            longitude=78.1235,
            image_url="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Madurai Meenakshi Temple, Vandiyur Mariamman Teppakulam",
            photography_tips="Wide-angle shots from the center of the courtyard highlight the scale of the surrounding arches and columns. Stay for the evening sound and light show to photograph the pillars lit in warm hues."
        ),
        Destination(
            name="Padmanabhapuram Palace",
            description="An extraordinary wooden palace located in Kanyakumari district, owned and maintained by the State of Kerala. It is constructed entirely of wood in the traditional Kerala architectural style.",
            history="Built around 1601 AD by Iravi Varma Kulasekhara Perumal of the Travancore Kingdom, it served as the kingdom's capital until it was relocated to Thiruvananthapuram in 1795.",
            architecture="Features detailed wood carvings on ceilings, columns, and windows. Notable structures include the King's Council Chamber (Mantrasala) with polished black floors made of charcoal and egg whites, and the four-story main palace.",
            entry_fee=40.00,
            timings="9:00 AM - 4:30 PM (Closed on Mondays)",
            best_season="November to February",
            latitude=8.2505,
            longitude=77.3276,
            image_url="https://images.unsplash.com/photo-1596117565868-b7c196a66639?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Vivekananda Rock Memorial, Thirparappu Waterfalls, Mathur Aqueduct",
            photography_tips="Tripods are not allowed inside. Use a fast lens (f/1.8 or f/2.8) to shoot in the dimly lit wooden corridors. Focus on details like carved ceilings, window screens, and royal furniture."
        ),
        Destination(
            name="Rockfort Temple",
            description="A historic fortress built on a massive 272-foot-tall ancient rock in Tiruchirappalli. The rock is estimated to be over one billion years old, making it older than the Himalayas.",
            history="The fort was fought over by the Pallavas, Cholas, Vijayanagara Empire, Nayaks of Madurai, Carnatic Nawabs, and the British. It played a major role in the Carnatic Wars.",
            architecture="The complex houses two famous rock-cut temples dedicated to Lord Shiva (Thayumanaswamy) and Lord Ganesha (Ucchi Pillayar). Accessing the peak requires climbing 437 stone steps carved into the rock.",
            entry_fee=10.00,
            timings="5:00 AM - 8:00 PM",
            best_season="October to March",
            latitude=10.8306,
            longitude=78.6967,
            image_url="https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Srirangam Ranganathaswamy Temple, Jambukeswarar Temple",
            photography_tips="Sunrise offers the best atmospheric shot of the fort temple rising above the Trichy city landscape. Capture the view of the Kaveri river and Srirangam temple towers from the peak."
        ),
        Destination(
            name="Vellore Fort",
            description="A grand 16th-century fortress in the heart of Vellore city. It is considered one of the finest military fortresses in South India and features a massive double moat.",
            history="Built by Chinna Bommi Nayaka and Thimma Reddy Nayaka of the Vijayanagara Empire in the mid-16th century. It witnessed the Vellore Mutiny of 1806, the first rebellion against British rule.",
            architecture="Constructed with massive granite blocks, the fort features solid ramparts, bastions, and a wide moat. Within the fort sits the Jalakanteswarar Temple, showcasing beautiful late-Vijayanagara carvings.",
            entry_fee=5.00,
            timings="8:00 AM - 6:00 PM",
            best_season="October to February",
            latitude=12.9238,
            longitude=79.1311,
            image_url="https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Sripuram Golden Temple, Yelagiri Hills, Science Park",
            photography_tips="Walk along the grassy banks of the outer moat to shoot reflections of the fort walls in the water. The carvings on the temple's mandapam ceiling inside the fort are excellent close-up subjects."
        ),
        Destination(
            name="Chidambaram Natarajar Temple",
            description="A historic Hindu temple complex dedicated to Lord Shiva in his cosmic dancer form, Nataraja. It is one of the Pancha Bhoota Stalam temples, representing Akasha (ether).",
            history="Dating back to the 10th century, it was patronized by Chola kings who considered Nataraja their family deity. The temple was the site of royal coronations.",
            architecture="The temple has nine gateways and four large gopurams. Its central shrine, the Chit Sabha, is a wooden structure with a gold-plated roof. The hall features stone carvings depicting the 108 bharatanatyam dance poses.",
            entry_fee=0.00,
            timings="6:00 AM - 12:00 PM, 5:00 PM - 10:00 PM",
            best_season="October to March",
            latitude=11.3994,
            longitude=79.6934,
            image_url="https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Pichavaram Mangrove Forests, Vaitheeswaran Koil",
            photography_tips="Photograph the grand temple gopurams reflecting in the Sivaganga water tank inside the temple. Early morning is best for quiet, atmospheric photography of pilgrims and priests in the courtyard."
        ),
        Destination(
            name="Kanchi Kailasanathar Temple",
            description="The oldest structural temple in Kanchipuram, dedicated to Lord Shiva. It is a sandstone structure showcasing Pallava art in its purest form.",
            history="Built by Rajasimha (Narasimhavarman II) of the Pallava dynasty between 685 and 705 AD. It is the temple that inspired Raja Raja Chola I to build the Brihadeeswarar Temple in Thanjavur.",
            architecture="Features a low-slung pyramid Vimana and a unique compound wall lined with 58 small shrines, decorated with beautiful relief sculptures of Shiva, Parvati, and half-lion mythological creatures (yalis).",
            entry_fee=0.00,
            timings="6:00 AM - 12:00 PM, 4:00 PM - 8:00 PM",
            best_season="October to March",
            latitude=12.8428,
            longitude=79.6900,
            image_url="https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=800&q=80",
            nearby_attractions="Ekambareswarar Temple, Varadharaja Perumal Temple, Kamakshi Amman Temple",
            photography_tips="Late afternoon sun gives a warm, golden glow to the yellow sandstone walls. Focus on capturing the yali pillars and the miniature shrines that surround the courtyard."
        )
    ])

def remove_destinations(apps, schema_editor):
    Destination = apps.get_model('heritage', 'Destination')
    Destination.objects.all().delete()

class Migration(migrations.Migration):

    dependencies = [
        ('heritage', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(seed_destinations, reverse_code=remove_destinations),
    ]
